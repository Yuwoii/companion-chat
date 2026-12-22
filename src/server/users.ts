import { and, eq, gt, lt, sql } from "drizzle-orm";
import { isTimeZone } from "@/engine/time";
import { newToken, newWrappedKey, sha256, UserCipher } from "./crypto";
import type { Db } from "./db";
import type { Deps } from "./deps";
import { AppError } from "./errors";
import { rateLimits, sessions, storyState, userKeys, users } from "./schema";

export type User = typeof users.$inferSelect;
export const CONSENT_VERSION = "2026-12-22";
export const SESSION_COOKIE = "cc_session";
export const SESSION_DAYS = 90;
const DAY_MS = 86_400_000;

export interface StartInput {
  adult: boolean;
  aiNotice: boolean;
  country: string;
  tz: string;
}

/** Fixed window counter. Keys are hashed, so no network address is stored. */
export async function hit(deps: Deps, key: string, max: number, windowMs: number) {
  const now = deps.now();
  const id = sha256(`${key}:${Math.floor(now.getTime() / windowMs)}:${deps.config.masterKey.toString("hex")}`);
  const [row] = await deps.db
    .insert(rateLimits)
    .values({ key: id, count: 1, expiresAt: new Date(now.getTime() + windowMs) })
    .onConflictDoUpdate({ target: rateLimits.key, set: { count: sql`${rateLimits.count} + 1` } })
    .returning({ count: rateLimits.count });
  if (row!.count > max) throw new AppError("too_fast");
}

/** `connectionCountry` comes from the host. In production a missing value counts as blocked. */
export function checkCountry(deps: Deps, connectionCountry: string | null, stated?: string) {
  const ok = (c: string) => deps.config.allowedCountries.includes(c.toUpperCase());
  if (stated !== undefined && !ok(stated)) throw new AppError("country");
  if (connectionCountry ? !ok(connectionCountry) : deps.config.env === "production") throw new AppError("country");
}

export async function startUser(deps: Deps, input: StartInput): Promise<{ token: string; userId: string }> {
  if (!input.adult) throw new AppError("adults_only");
  if (!input.aiNotice || !isTimeZone(input.tz)) throw new AppError("bad_request");
  const now = deps.now();
  const token = newToken();
  const userId = await deps.db.transaction(async (tx) => {
    const [u] = await tx
      .insert(users)
      .values({ createdAt: now, lastSeenAt: now, country: input.country.toUpperCase(), tz: input.tz, ageStatus: "declared", consentVersion: CONSENT_VERSION })
      .returning({ id: users.id });
    const id = u!.id;
    await tx.insert(userKeys).values({ userId: id, wrapped: newWrappedKey(deps.config.masterKey, id) });
    await tx.insert(storyState).values({ userId: id });
    await tx.insert(sessions).values({ tokenHash: sha256(token), userId: id, expiresAt: new Date(now.getTime() + SESSION_DAYS * DAY_MS) });
    return id;
  });
  return { token, userId };
}

export async function userFromToken(deps: Deps, token: string | undefined): Promise<User> {
  if (!token) throw new AppError("no_session");
  const [row] = await deps.db
    .select({ user: users })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.tokenHash, sha256(token)), gt(sessions.expiresAt, deps.now())));
  if (!row) throw new AppError("no_session");
  return row.user;
}

export async function cipherFor(deps: Deps, db: Db, userId: string): Promise<UserCipher> {
  const [k] = await db.select().from(userKeys).where(eq(userKeys.userId, userId));
  if (!k) throw new AppError("not_found");
  return new UserCipher(deps.config.masterKey, userId, k.wrapped);
}

/** Locks the user's row, so sending, answering and deleting cannot run into each other. */
export async function lockUser(tx: Db, userId: string): Promise<User> {
  const [u] = await tx.select().from(users).where(eq(users.id, userId)).for("update");
  if (!u) throw new AppError("not_found");
  return u;
}

export const purgeRateLimits = (deps: Deps) => deps.db.delete(rateLimits).where(lt(rateLimits.expiresAt, deps.now()));
