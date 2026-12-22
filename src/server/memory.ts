import { and, asc, desc, eq, gt, inArray, lte } from "drizzle-orm";
import { addSeconds } from "@/engine/time";
import { isSensitiveFact } from "@/safety/rules";
import type { Db } from "./db";
import type { Deps } from "./deps";
import { AppError } from "./errors";
import { errorName, log } from "./log";
import { jsonSchema, MEMORY_PROMPT, memorySchema, parseJson } from "./prompt";
import { jobs, memories, messages, summaries, users } from "./schema";
import { addUsage, overDailySpend } from "./usage";
import { cipherFor, lockUser, type User } from "./users";

export const MAX_FACTS = 40;
export const MAX_FACT_LENGTH = 140;
const EVERY_REPLIES = 20;
const QUIET_SECONDS = 600;

/** Runs after 20 replies, or once the chat has been quiet for 10 minutes. */
export async function scheduleMemory(tx: Db, user: User, now: Date) {
  if (!user.memoryOn) return;
  const count = user.repliesSinceMemory + 1;
  await tx.update(users).set({ repliesSinceMemory: count }).where(eq(users.id, user.id));
  const dueAt = count >= EVERY_REPLIES ? now : addSeconds(now, QUIET_SECONDS);
  await tx
    .insert(jobs)
    .values({ userId: user.id, type: "memory", key: `memory:${user.id}`, dueAt })
    .onConflictDoUpdate({ target: jobs.key, set: { dueAt, status: "pending", tries: 0, lockedUntil: null } });
}

const words = (s: string) => s.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? [];
const COMMON = new Set("the and has have had for with that this his her their they user likes like who was are from der die das und hat ist".split(" "));

/** A fact counts only if it is short, not sensitive, and mostly made of words the user wrote. */
export function acceptFact(fact: string, userTexts: string[]): boolean {
  const f = fact.trim();
  if (f.length < 4 || f.length > MAX_FACT_LENGTH || isSensitiveFact(f)) return false;
  const said = new Set(userTexts.flatMap(words));
  const content = words(f).filter((w) => !COMMON.has(w));
  return content.length > 0 && content.filter((w) => said.has(w)).length / content.length >= 0.6;
}

export const cleanSummary = (s: string) =>
  s.split(/(?<=[.!?])\s+/).filter((x) => !isSensitiveFact(x)).join(" ").split(/\s+/).slice(0, 150).join(" ");

const norm = (s: string) => words(s).join(" ");

export async function runMemoryJob(deps: Deps, userId: string) {
  const [user] = await deps.db.select().from(users).where(eq(users.id, userId));
  if (!user || !user.memoryOn || user.mode !== "normal" || (await overDailySpend(deps))) return;
  const now = deps.now();
  const c = await cipherFor(deps, deps.db, userId);
  const [old] = await deps.db.select().from(summaries).where(eq(summaries.userId, userId));
  const rows = await deps.db
    .select()
    .from(messages)
    .where(and(eq(messages.userId, userId), inArray(messages.role, ["user", "jonna"]), lte(messages.visibleAt, now), gt(messages.seq, old?.throughSeq ?? 0)))
    .orderBy(asc(messages.seq))
    .limit(80);
  const lines = rows.filter((m) => !m.mediaId).map((m) => ({ role: m.role, text: c.decrypt(m.body) }));
  const userTexts = lines.filter((l) => l.role === "user").map((l) => l.text);
  if (!userTexts.length) return;

  let parsed = null;
  try {
    const r = await deps.llm.complete({
      task: "memory",
      system: MEMORY_PROMPT,
      turns: [{ role: "user", content: `Old summary: ${old ? c.decrypt(old.body) : "none"}\n\nNew messages:\n${lines.map((l) => `${l.role === "user" ? "USER" : "CHARACTER"}: ${l.text}`).join("\n")}` }],
      schema: jsonSchema(memorySchema),
      maxTokens: 500,
      hints: { userTexts },
    });
    await addUsage(deps.db, now, userId, r, 0);
    parsed = parseJson(memorySchema, r.text);
  } catch (e) {
    log("memory_provider_failed", { provider: deps.llm.name, error: errorName(e) });
  }
  if (!parsed) throw new Error("memory update failed");
  const result = parsed;

  await deps.db.transaction(async (tx) => {
    const fresh = await lockUser(tx, userId);
    // The user may have turned memory off in the meantime.
    if (!fresh.memoryOn) return;
    const existing = await tx.select().from(memories).where(eq(memories.userId, userId)).orderBy(desc(memories.pinned), desc(memories.createdAt));
    const known = new Set(existing.map((m) => norm(c.decrypt(m.body))));
    const added = result.facts.map((f) => f.trim()).filter((f) => acceptFact(f, userTexts) && !known.has(norm(f)));
    for (const f of new Set(added)) await tx.insert(memories).values({ userId, body: c.encrypt(f), createdAt: now });
    const extra = existing.length + new Set(added).size - MAX_FACTS;
    if (extra > 0) {
      const oldest = existing.filter((m) => !m.pinned).slice(-extra).map((m) => m.id);
      if (oldest.length) await tx.delete(memories).where(inArray(memories.id, oldest));
    }
    const body = c.encrypt(cleanSummary(result.summary));
    const throughSeq = rows.at(-1)!.seq;
    await tx.insert(summaries).values({ userId, body, throughSeq }).onConflictDoUpdate({ target: summaries.userId, set: { body, throughSeq } });
    await tx.update(users).set({ repliesSinceMemory: 0 }).where(eq(users.id, userId));
  });
}

export async function listMemories(deps: Deps, userId: string) {
  const c = await cipherFor(deps, deps.db, userId);
  const rows = await deps.db.select().from(memories).where(eq(memories.userId, userId)).orderBy(desc(memories.pinned), desc(memories.createdAt));
  const [s] = await deps.db.select().from(summaries).where(eq(summaries.userId, userId));
  return {
    facts: rows.map((m) => ({ id: m.id, text: c.decrypt(m.body), pinned: m.pinned, at: m.createdAt.toISOString() })),
    summary: s ? c.decrypt(s.body) : null,
  };
}

/** The user may store anything about themselves here, also things the app would not store on its own. */
export async function editMemory(deps: Deps, userId: string, id: string, patch: { text?: string; pinned?: boolean }) {
  const c = await cipherFor(deps, deps.db, userId);
  const set = {
    ...(patch.text !== undefined ? { body: c.encrypt(patch.text.trim()) } : {}),
    ...(patch.pinned !== undefined ? { pinned: patch.pinned } : {}),
  };
  if (!Object.keys(set).length) throw new AppError("bad_request");
  const done = await deps.db.update(memories).set(set).where(and(eq(memories.id, id), eq(memories.userId, userId))).returning({ id: memories.id });
  if (!done.length) throw new AppError("not_found");
}

/** The summary can repeat a deleted fact, so it goes too and is written again from newer messages. */
export async function deleteMemory(deps: Deps, userId: string, id: string) {
  await deps.db.transaction(async (tx) => {
    const done = await tx.delete(memories).where(and(eq(memories.id, id), eq(memories.userId, userId))).returning({ id: memories.id });
    if (!done.length) throw new AppError("not_found");
    await clearSummary(deps, tx, userId);
  });
}

async function clearSummary(deps: Deps, tx: Db, userId: string) {
  const [s] = await tx.select().from(summaries).where(eq(summaries.userId, userId));
  if (!s) return;
  const c = await cipherFor(deps, tx, userId);
  await tx.update(summaries).set({ body: c.encrypt("") }).where(eq(summaries.userId, userId));
}

export async function turnMemoryOff(tx: Db, userId: string) {
  await tx.delete(memories).where(eq(memories.userId, userId));
  await tx.delete(summaries).where(eq(summaries.userId, userId));
  await tx.delete(jobs).where(and(eq(jobs.userId, userId), eq(jobs.type, "memory")));
}
