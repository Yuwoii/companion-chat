import { and, eq, isNotNull, lt, lte, or, sql } from "drizzle-orm";
import { LINES } from "@/content/persona";
import { runReplyJob } from "./chat";
import type { Deps } from "./deps";
import { errorName, log } from "./log";
import { runMemoryJob } from "./memory";
import { jobs, messages, safetyEvents, sessions, usage, users } from "./schema";
import { cipherFor, purgeRateLimits } from "./users";

const LEASE_MS = 90_000;
const MAX_TRIES = 3;

/** Takes due jobs so that no two callers get the same one. A crashed job is free again after its lease. */
async function claim(deps: Deps, limit: number, userId?: string) {
  const now = deps.now();
  const due = deps.db
    .select({ id: jobs.id })
    .from(jobs)
    .where(
      and(
        lte(jobs.dueAt, now),
        or(eq(jobs.status, "pending"), and(eq(jobs.status, "running"), isNotNull(jobs.lockedUntil), lt(jobs.lockedUntil, now))),
        userId ? eq(jobs.userId, userId) : undefined,
      ),
    )
    .orderBy(jobs.dueAt)
    .limit(limit)
    .for("update", { skipLocked: true });
  return deps.db
    .update(jobs)
    .set({ status: "running", lockedUntil: new Date(now.getTime() + LEASE_MS), tries: sql`${jobs.tries} + 1` })
    .where(sql`${jobs.id} in ${due}`)
    .returning();
}

export async function runDueJobs(deps: Deps, opts: { userId?: string; limit?: number } = {}): Promise<number> {
  const list = await claim(deps, opts.limit ?? 5, opts.userId);
  for (const job of list) {
    try {
      if (job.type === "reply") await runReplyJob(deps, job.userId, job.payload);
      else await runMemoryJob(deps, job.userId);
      // "running" in the condition: a memory job that was scheduled again meanwhile must stay pending.
      await deps.db.update(jobs).set({ status: "done", lockedUntil: null }).where(and(eq(jobs.id, job.id), eq(jobs.status, "running")));
    } catch (e) {
      const failed = job.tries >= MAX_TRIES;
      log("job_failed", { jobType: job.type, tries: job.tries, error: errorName(e) });
      const dueAt = new Date(deps.now().getTime() + 10_000 * job.tries);
      await deps.db
        .update(jobs)
        .set({ status: failed ? "failed" : "pending", lockedUntil: null, dueAt })
        .where(and(eq(jobs.id, job.id), eq(jobs.status, "running")));
      if (failed && job.type === "reply") await apologise(deps, job.userId).catch(() => log("apology_failed"));
    }
  }
  return list.length;
}

async function apologise(deps: Deps, userId: string) {
  const c = await cipherFor(deps, deps.db, userId);
  const now = deps.now();
  await deps.db.insert(messages).values({ userId, role: "jonna", body: c.encrypt(LINES.fallback[0]![0]!), createdAt: now, visibleAt: now });
}

/** Applies the retention rules in docs/DESIGN.md, section 3. */
export async function purge(deps: Deps) {
  const now = deps.now();
  const ago = (days: number) => new Date(now.getTime() - days * 86_400_000);
  const day = (d: Date) => d.toISOString().slice(0, 10);
  await deps.db.execute(sql`
    delete from ${messages} using ${users}
    where ${messages.userId} = ${users.id}
      and ${messages.createdAt} < ${now.toISOString()}::timestamptz - make_interval(days => ${users.retentionDays})`);
  await deps.db.delete(jobs).where(and(or(eq(jobs.status, "done"), eq(jobs.status, "failed")), lt(jobs.dueAt, ago(7))));
  await deps.db.delete(users).where(lt(users.lastSeenAt, ago(180)));
  await deps.db.delete(sessions).where(lt(sessions.expiresAt, now));
  await deps.db.delete(usage).where(lt(usage.day, day(ago(395))));
  await deps.db.delete(safetyEvents).where(lt(safetyEvents.day, day(ago(395))));
  await purgeRateLimits(deps);
}
