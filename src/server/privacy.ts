import { asc, eq } from "drizzle-orm";
import { mediaById } from "@/content/media";
import { stageFor } from "@/engine/stage";
import type { Deps } from "./deps";
import { listMemories, turnMemoryOff } from "./memory";
import { messages, storyState, usage, userKeys, users } from "./schema";
import { cipherFor, lockUser, type User } from "./users";

export interface SettingsPatch {
  instant?: boolean;
  memoryOn?: boolean;
  retentionDays?: 7 | 30 | 90;
}

export async function updateSettings(deps: Deps, userId: string, patch: SettingsPatch) {
  await deps.db.transaction(async (tx) => {
    await lockUser(tx, userId);
    if (Object.keys(patch).length) await tx.update(users).set(patch).where(eq(users.id, userId));
    if (patch.memoryOn === false) await turnMemoryOff(tx, userId);
  });
}

/** Everything we hold about one person, readable. */
export async function exportData(deps: Deps, user: User) {
  const c = await cipherFor(deps, deps.db, user.id);
  const [msgs, memory, [story], days] = await Promise.all([
    deps.db.select().from(messages).where(eq(messages.userId, user.id)).orderBy(asc(messages.seq)),
    listMemories(deps, user.id),
    deps.db.select().from(storyState).where(eq(storyState.userId, user.id)),
    deps.db.select().from(usage).where(eq(usage.userId, user.id)).orderBy(asc(usage.day)),
  ]);
  return {
    exportedAt: deps.now().toISOString(),
    about: "Jonna is a fictional character played by an AI.",
    account: {
      createdAt: user.createdAt, lastSeenAt: user.lastSeenAt, country: user.country, timeZone: user.tz, ageStatus: user.ageStatus,
      consentVersion: user.consentVersion, activeDays: user.activeDays, stage: stageFor(user.activeDays), storyBeat: story?.index ?? 0,
      settings: { instant: user.instant, memoryOn: user.memoryOn, retentionDays: user.retentionDays },
    },
    messages: msgs.filter((m) => m.visibleAt <= deps.now()).map((m) => ({
      from: m.role, at: m.visibleAt, readAt: m.readAt, text: c.decrypt(m.body), media: m.mediaId ? (mediaById.get(m.mediaId)?.alt ?? m.mediaId) : undefined,
    })),
    memory,
    usage: days.map((d) => ({ day: d.day, replies: d.replies, tokensIn: d.tokensIn, tokensOut: d.tokensOut })),
  };
}

/** The key goes first. Everything else follows through foreign keys, and usage counts lose their link. */
export async function deleteAccount(deps: Deps, userId: string) {
  await deps.db.transaction(async (tx) => {
    await lockUser(tx, userId);
    await tx.delete(userKeys).where(eq(userKeys.userId, userId));
    await tx.delete(users).where(eq(users.id, userId));
  });
}
