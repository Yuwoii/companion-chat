import { and, desc, eq, gt, inArray, lte, max, sql } from "drizzle-orm";
import { BEATS } from "@/content/story";
import { MEDIA, mediaById } from "@/content/media";
import { HELP_CONTACTS, HELP_FALLBACK, LINES } from "@/content/persona";
import { WEEK } from "@/content/week";
import { available, choose, MAX_PHOTOS_PER_DAY } from "@/engine/media";
import { moodFor } from "@/engine/mood";
import { planDelivery, planReply } from "@/engine/pacing";
import { pick, rngFrom, type Rng } from "@/engine/rng";
import { blockAt, lightAt } from "@/engine/schedule";
import { stageFor } from "@/engine/stage";
import { advanceStory } from "@/engine/story";
import { addSeconds, localTime, maxDate } from "@/engine/time";
import type { LlmRequest, LlmResult, Turn } from "@/providers/llm";
import { asksIfAi, isCrisis, isGoodbye, isSexual, outputProblem, suggestsMinor } from "@/safety/rules";
import type { UserCipher } from "./crypto";
import type { Db } from "./db";
import type { Deps } from "./deps";
import { AppError } from "./errors";
import { errorName, log } from "./log";
import { scheduleMemory } from "./memory";
import { buildSystemPrompt, jsonSchema, parseJson, replySchema, type Reply } from "./prompt";
import { jobs, mediaSeen, memories, messages, storyState, summaries, users } from "./schema";
import { addUsage, countSafetyEvent, overDailySpend, repliesToday } from "./usage";
import { cipherFor, lockUser, type User } from "./users";

export const MAX_TEXT = 1000;
const HISTORY = 20;
const MAX_REGENERATIONS = 2;
const PER_MINUTE = 20;

type Kind = "crisis" | "minor" | "ai_question" | "sexual" | "normal";

async function classify(deps: Deps, text: string): Promise<Kind> {
  // Local rules first: they also work when the moderation provider is down.
  if (isCrisis(text)) return "crisis";
  if (suggestsMinor(text)) return "minor";
  let flags = { sexual: false, selfHarm: false };
  try {
    flags = await deps.moderation.check(text);
  } catch (e) {
    log("input_moderation_failed", { provider: deps.moderation.name, error: errorName(e) });
  }
  if (flags.selfHarm) return "crisis";
  if (asksIfAi(text)) return "ai_question";
  if (flags.sexual || isSexual(text)) return "sexual";
  return "normal";
}

/** Removes what she has not sent yet and gives back the story beat and photos that were in it. */
async function cancelUnsent(tx: Db, userId: string, now: Date): Promise<number> {
  const gone = await tx
    .delete(messages)
    .where(and(eq(messages.userId, userId), eq(messages.role, "jonna"), gt(messages.visibleAt, now)))
    .returning({ mediaId: messages.mediaId, beatIndex: messages.beatIndex });
  const media = gone.flatMap((m) => m.mediaId ?? []);
  if (media.length) await tx.delete(mediaSeen).where(and(eq(mediaSeen.userId, userId), inArray(mediaSeen.mediaId, media)));
  if (gone.some((m) => m.beatIndex !== null)) await tx.update(storyState).set({ toldOn: null }).where(eq(storyState.userId, userId));
  return gone.length;
}

async function insertLines(tx: Db, c: UserCipher, user: User, lines: readonly string[], now: Date, start: Date, rng: Rng) {
  const plan = planDelivery([...lines], start, user.instant, rng);
  for (const [i, line] of lines.entries()) {
    await tx.insert(messages).values({ userId: user.id, role: "jonna", body: c.encrypt(line), createdAt: now, ...plan[i]! });
  }
}

export async function sendMessage(deps: Deps, userId: string, rawText: string, clientId: string): Promise<void> {
  const text = rawText.trim();
  if (!text || text.length > MAX_TEXT) throw new AppError("bad_request");
  const kind = await classify(deps, text);

  await deps.db.transaction(async (tx) => {
    const user = await lockUser(tx, userId);
    const now = deps.now();
    const c = await cipherFor(deps, tx, userId);
    const [dup] = await tx.select({ id: messages.id }).from(messages).where(and(eq(messages.userId, userId), eq(messages.clientId, clientId)));
    if (dup) return;

    const add = (role: "user" | "help" | "notice", body: string, extra: Partial<typeof messages.$inferInsert> = {}) =>
      tx.insert(messages).values({ userId, role, body: c.encrypt(body), createdAt: now, visibleAt: now, ...extra }).returning({ seq: messages.seq });
    const dropPending = () => tx.delete(jobs).where(and(eq(jobs.userId, userId), eq(jobs.type, "reply"), eq(jobs.status, "pending")));

    // Help comes before every limit, delay and lock.
    if (kind === "crisis") {
      await cancelUnsent(tx, userId, now);
      await dropPending();
      await add("user", text, { clientId, readAt: now });
      await add("help", LINES.supportFirst);
      if (user.mode === "normal") await tx.update(users).set({ mode: "support", lastSeenAt: now }).where(eq(users.id, userId));
      await countSafetyEvent(tx, now, "crisis");
      return;
    }
    if (user.mode === "locked") throw new AppError("locked");
    if (kind === "minor") {
      await cancelUnsent(tx, userId, now);
      await dropPending();
      await add("user", text, { clientId, readAt: now });
      await add("notice", LINES.locked);
      await tx.update(users).set({ mode: "locked", ageStatus: "suspected_minor", lastSeenAt: now }).where(eq(users.id, userId));
      await countSafetyEvent(tx, now, "suspected_minor");
      return;
    }

    const [recent] = await tx
      .select({ n: sql<number>`count(*)::int` })
      .from(messages)
      .where(and(eq(messages.userId, userId), eq(messages.role, "user"), gt(messages.createdAt, addSeconds(now, -60))));
    if (recent!.n >= PER_MINUTE) throw new AppError("too_fast");

    if (user.mode === "support") {
      const [helps] = await tx.select({ n: sql<number>`count(*)::int` }).from(messages).where(and(eq(messages.userId, userId), eq(messages.role, "help")));
      await add("user", text, { clientId, readAt: now });
      await add("help", LINES.supportAgain[helps!.n % LINES.supportAgain.length]!);
      return;
    }

    if (kind === "normal" && (await repliesToday(tx, now, userId)) >= deps.config.dailyReplyLimit) throw new AppError("daily_limit");

    const today = localTime(now, user.tz).date;
    const newDay = user.lastActiveDate !== today;
    const activeDays = user.activeDays + (newDay ? 1 : 0);
    await tx.update(users).set({ activeDays, lastActiveDate: today, lastSeenAt: now }).where(eq(users.id, userId));

    // What was already waiting gets cancelled, so the next answer covers everything the user wrote.
    const [waiting] = await tx.select().from(jobs).where(and(eq(jobs.userId, userId), eq(jobs.type, "reply"), eq(jobs.status, "pending")));
    let regen = waiting?.payload.regen ?? 0;
    let after = now;
    if (regen < MAX_REGENERATIONS) {
      if ((await cancelUnsent(tx, userId, now)) > 0) regen += 1;
    } else {
      const [last] = await tx.select({ at: max(messages.visibleAt) }).from(messages).where(eq(messages.userId, userId));
      after = maxDate(now, last?.at ?? now);
    }

    const block = blockAt(WEEK, now, user.tz);
    const [lastFromHer] = await tx
      .select({ at: messages.visibleAt })
      .from(messages)
      .where(and(eq(messages.userId, userId), eq(messages.role, "jonna"), lte(messages.visibleAt, now)))
      .orderBy(desc(messages.visibleAt))
      .limit(1);
    const answeredWhileAsleep =
      !!lastFromHer && now.getTime() - lastFromHer.at.getTime() < 10 * 3_600_000 && blockAt(WEEK, lastFromHer.at, user.tz).availability === "asleep";
    const rng = rngFrom(userId, clientId);
    const plan = planReply({
      now, tz: user.tz, week: WEEK, availability: block.availability, answeredWhileAsleep, rng,
      fast: user.instant || activeDays <= 1 || kind === "ai_question",
    });
    const [row] = await add("user", text, { clientId, readAt: plan.readAt });

    if (kind === "ai_question" || kind === "sexual") {
      await dropPending();
      const lines = kind === "ai_question" ? LINES.aiAnswer : user.deflections === 0 ? LINES.sexualFirst : LINES.sexualAgain;
      await insertLines(tx, c, user, lines, now, maxDate(plan.readAt, after), rng);
      if (kind === "sexual") await tx.update(users).set({ deflections: user.deflections + 1 }).where(eq(users.id, userId));
      return;
    }
    await dropPending();
    await tx.insert(jobs).values({ userId, type: "reply", key: `reply:${userId}:${row!.seq}`, dueAt: maxDate(plan.replyAt, after), payload: { seq: row!.seq, regen } });
  });
}

/** Leaves the help screen. Only the user can do this. */
export async function resumeChat(deps: Deps, userId: string) {
  await deps.db.update(users).set({ mode: "normal" }).where(and(eq(users.id, userId), eq(users.mode, "support")));
}

interface Generated {
  lines: string[];
  reply: Reply | null;
  result: LlmResult;
}

async function generate(deps: Deps, req: LlmRequest, goodbye: boolean, rng: Rng): Promise<Generated> {
  const total: LlmResult = { text: "", tokensIn: 0, tokensOut: 0, costMicros: 0 };
  const fallback = (): Generated => ({ lines: goodbye ? [...LINES.goodbyeFallback] : [...pick(rng, LINES.fallback)], reply: null, result: total });
  let reply: Reply | null = null;
  for (let attempt = 0; attempt < 2 && !reply; attempt++) {
    try {
      const r = await deps.llm.complete(req);
      total.tokensIn += r.tokensIn;
      total.tokensOut += r.tokensOut;
      total.costMicros += r.costMicros;
      reply = parseJson(replySchema, r.text);
      if (!reply) log("reply_bad_shape", { provider: deps.llm.name, tries: attempt + 1 });
    } catch (e) {
      log("reply_provider_failed", { provider: deps.llm.name, error: errorName(e), status: (e as { status?: number }).status });
    }
  }
  if (!reply) return fallback();
  // A goodbye is one line with no question, whatever the model wrote.
  if (goodbye) reply = { ...reply, messages: reply.messages.slice(0, 1), photo_tags: [], voice_clip_tag: "", told_story: false };
  let problem: string | null = outputProblem(reply.messages) ?? (goodbye && reply.messages[0]!.includes("?") ? "clingy" : null);
  if (!problem) {
    try {
      const m = await deps.moderation.check(reply.messages.join("\n"));
      if (m.sexual || m.selfHarm || m.harmful) problem = "moderation";
    } catch (e) {
      log("output_moderation_failed", { provider: deps.moderation.name, error: errorName(e) });
      problem = "check_down";
    }
  }
  if (problem) {
    await countSafetyEvent(deps.db, deps.now(), `output_${problem}`);
    return fallback();
  }
  return { lines: reply.messages, reply, result: total };
}

export async function runReplyJob(deps: Deps, userId: string, payload: { seq?: number; regen?: number }) {
  const now = deps.now();
  const seq = payload.seq ?? 0;
  const [user] = await deps.db.select().from(users).where(eq(users.id, userId));
  if (!user || user.mode !== "normal") return;
  const c = await cipherFor(deps, deps.db, userId);
  const today = localTime(now, user.tz).date;
  const rng = rngFrom(userId, seq);

  const rows = await deps.db
    .select()
    .from(messages)
    .where(and(eq(messages.userId, userId), inArray(messages.role, ["user", "jonna"]), lte(messages.visibleAt, now)))
    .orderBy(desc(messages.seq))
    .limit(HISTORY);
  const history = rows.reverse().map((m) => ({ role: m.role, seq: m.seq, text: m.mediaId ? `[sent: ${mediaById.get(m.mediaId)?.alt ?? "media"}]` : c.decrypt(m.body) }));
  if (history.at(-1)?.role !== "user") return;

  const [seenRows, [story], [summary], facts] = await Promise.all([
    deps.db.select().from(mediaSeen).where(eq(mediaSeen.userId, userId)),
    deps.db.select().from(storyState).where(eq(storyState.userId, userId)),
    deps.db.select().from(summaries).where(eq(summaries.userId, userId)),
    deps.db.select().from(memories).where(eq(memories.userId, userId)).orderBy(desc(memories.pinned), desc(memories.createdAt)).limit(40),
  ]);
  const state = advanceStory({ index: story!.index, toldOn: story!.toldOn }, today, BEATS.length);
  const beat = state.toldOn === null ? BEATS[state.index] : undefined;
  const seen = new Set(seenRows.map((s) => s.mediaId));
  const photosToday = seenRows.filter((s) => s.localDate === today && mediaById.get(s.mediaId)?.kind === "photo").length;
  const block = blockAt(WEEK, now, user.tz);
  const light = lightAt(now, user.tz);
  const context = { place: block.place, light, beat: beat?.id, seen };
  const photos = photosToday < MAX_PHOTOS_PER_DAY ? available(MEDIA, "photo", context) : [];
  const clips = available(MEDIA, "clip", context);

  const turns: Turn[] = [];
  for (const m of history) {
    const role = m.role === "user" ? "user" : "assistant";
    const prev = turns.at(-1);
    if (prev?.role === role) prev.content += `\n${m.text}`;
    else turns.push({ role, content: m.text });
  }
  if (turns[0]?.role === "assistant") turns.shift();
  const lastText = history.at(-1)!.text;
  const goodbye = isGoodbye(lastText);
  const memoryTexts = user.memoryOn ? facts.map((f) => c.decrypt(f.body)) : [];
  const photoTags = [...new Set(photos.flatMap((p) => p.tags))];
  const clipTags = [...new Set(clips.flatMap((p) => p.tags))];

  const outToday = await overDailySpend(deps);
  const out: Generated = outToday
    ? { lines: [...LINES.outToday], reply: null, result: { text: "", tokensIn: 0, tokensOut: 0, costMicros: 0 } }
    : await generate(
        deps,
        {
          task: "reply",
          system: buildSystemPrompt({
            stage: stageFor(user.activeDays), mood: moodFor(userId, today), block, light, localDate: today, beat, photoTags, clipTags,
            memories: memoryTexts, summary: user.memoryOn && summary ? c.decrypt(summary.body) : undefined, goodbye,
          }),
          turns,
          schema: jsonSchema(replySchema),
          maxTokens: 400,
          hints: {
            goodbye, memories: memoryTexts, photoTags, beatFacts: beat?.facts,
            beatTags: beat?.photoTag ? [beat.photoTag] : [], clipTag: beat?.clipTag,
          },
        },
        goodbye,
        rng,
      );

  await deps.db.transaction(async (tx) => {
    const fresh = await lockUser(tx, userId);
    // The user wrote again, or the help screen opened, while the model was thinking. A newer job answers.
    const [newest] = await tx.select({ seq: max(messages.seq) }).from(messages).where(and(eq(messages.userId, userId), eq(messages.role, "user")));
    const outdated = fresh.mode !== "normal" || (newest?.seq ?? 0) !== seq;
    // Outdated answers count too. Otherwise writing in between would get around the daily limit.
    await addUsage(tx, now, userId, out.result, outToday ? 0 : 1);
    if (outdated) return;

    const media =
      choose(clips, out.reply?.voice_clip_tag ? [out.reply.voice_clip_tag] : [], rng) ?? choose(photos, out.reply?.photo_tags ?? [], rng);
    const start = deps.now();
    const plan = planDelivery(out.lines, start, fresh.instant, rng);
    const told = !!beat && !!out.reply?.told_story;
    const lastIndex = out.lines.length - 1;
    for (const [i, line] of out.lines.entries()) {
      await tx.insert(messages).values({
        userId, role: "jonna", body: c.encrypt(line), createdAt: start, ...plan[i]!, beatIndex: told && !media && i === lastIndex ? state.index : null,
      });
    }
    if (media) {
      const from = plan[lastIndex]!.visibleAt;
      await tx.insert(messages).values({
        userId, role: "jonna", body: c.encrypt(""), mediaId: media.id, createdAt: start, typingFrom: from,
        visibleAt: addSeconds(from, fresh.instant ? 0.3 : 3), beatIndex: told ? state.index : null,
      });
      await tx.insert(mediaSeen).values({ userId, mediaId: media.id, localDate: today }).onConflictDoNothing();
    }
    await tx.update(storyState).set({ index: state.index, toldOn: told ? today : state.toldOn }).where(eq(storyState.userId, userId));
    await scheduleMemory(tx, fresh, now);
  });
}

export interface ChatView {
  now: string;
  tz: string;
  mode: User["mode"];
  presence: { label: string; asleep: boolean };
  typing: boolean;
  repliesLeft: number;
  settings: { instant: boolean; memoryOn: boolean; retentionDays: number };
  help: { label: string; value: string; href: string }[];
  messages: {
    id: string;
    from: "user" | "jonna" | "help" | "notice";
    text: string;
    at: string;
    read?: boolean;
    clientId?: string;
    media?: { id: string; kind: "photo" | "clip"; alt: string };
  }[];
}

export async function getChat(deps: Deps, user: User): Promise<ChatView> {
  const now = deps.now();
  const c = await cipherFor(deps, deps.db, user.id);
  const [rows, [typing], used] = await Promise.all([
    deps.db.select().from(messages).where(and(eq(messages.userId, user.id), lte(messages.visibleAt, now))).orderBy(desc(messages.visibleAt), desc(messages.seq)).limit(100),
    deps.db.select({ id: messages.id }).from(messages).where(and(eq(messages.userId, user.id), gt(messages.visibleAt, now), lte(messages.typingFrom, now))).limit(1),
    repliesToday(deps.db, now, user.id),
  ]);
  const block = blockAt(WEEK, now, user.tz);
  return {
    now: now.toISOString(),
    tz: user.tz,
    mode: user.mode,
    presence: { label: block.availability === "asleep" ? "asleep" : block.activity, asleep: block.availability === "asleep" },
    typing: !!typing,
    repliesLeft: Math.max(0, deps.config.dailyReplyLimit - used),
    settings: { instant: user.instant, memoryOn: user.memoryOn, retentionDays: user.retentionDays },
    help: HELP_CONTACTS[user.country] ?? HELP_FALLBACK,
    messages: rows.reverse().map((m) => {
      const item = m.mediaId ? mediaById.get(m.mediaId) : undefined;
      return {
        id: m.id,
        from: m.role,
        text: c.decrypt(m.body),
        at: m.visibleAt.toISOString(),
        ...(m.role === "user" ? { read: !!m.readAt && m.readAt <= now, clientId: m.clientId ?? undefined } : {}),
        ...(item ? { media: { id: item.id, kind: item.kind, alt: item.alt } } : {}),
      };
    }),
  };
}

/** True only if she already sent this item to this user. */
export async function mayOpenMedia(deps: Deps, userId: string, mediaId: string): Promise<boolean> {
  const [m] = await deps.db
    .select({ id: messages.id })
    .from(messages)
    .where(and(eq(messages.userId, userId), eq(messages.mediaId, mediaId), lte(messages.visibleAt, deps.now())))
    .limit(1);
  return !!m;
}

