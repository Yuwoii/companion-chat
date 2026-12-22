import { and, eq, sql } from "drizzle-orm";
import type { LlmResult } from "@/providers/llm";
import type { Db } from "./db";
import type { Deps } from "./deps";
import { safetyEvents, usage } from "./schema";

const utcDay = (d: Date) => d.toISOString().slice(0, 10);

export async function addUsage(db: Db, now: Date, userId: string, r: LlmResult, replies: number) {
  const v = { replies, tokensIn: r.tokensIn, tokensOut: r.tokensOut, costMicros: r.costMicros };
  await db
    .insert(usage)
    .values({ userId, day: utcDay(now), ...v })
    .onConflictDoUpdate({
      target: [usage.userId, usage.day],
      set: {
        replies: sql`${usage.replies} + ${v.replies}`,
        tokensIn: sql`${usage.tokensIn} + ${v.tokensIn}`,
        tokensOut: sql`${usage.tokensOut} + ${v.tokensOut}`,
        costMicros: sql`${usage.costMicros} + ${v.costMicros}`,
      },
    });
}

export async function repliesToday(db: Db, now: Date, userId: string): Promise<number> {
  const [r] = await db.select({ n: usage.replies }).from(usage).where(and(eq(usage.userId, userId), eq(usage.day, utcDay(now))));
  return r?.n ?? 0;
}

export async function overDailySpend(deps: Deps): Promise<boolean> {
  const [r] = await deps.db.select({ sum: sql<string>`coalesce(sum(${usage.costMicros}), 0)` }).from(usage).where(eq(usage.day, utcDay(deps.now())));
  return Number(r!.sum) >= deps.config.dailySpendLimitMicros;
}

/** Type and day only. There is deliberately no way to pass a user or a text. */
export const countSafetyEvent = (db: Db, now: Date, type: string) => db.insert(safetyEvents).values({ type, day: utcDay(now) });
