import { randomUUID } from "node:crypto";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import { MockLlm } from "@/providers/mock-llm";
import type { LlmProvider, LlmRequest } from "@/providers/llm";
import { MockModeration } from "@/providers/moderation";
import { getChat, sendMessage } from "@/server/chat";
import { loadConfig } from "@/server/config";
import { openDb, type Db } from "@/server/db";
import type { Deps } from "@/server/deps";
import { runDueJobs } from "@/server/jobs";
import { startUser, userFromToken } from "@/server/users";

export interface World extends Deps {
  time: { value: Date };
  close: () => Promise<void>;
}

/** Wednesday evening in Zurich: she is at home and quick. */
export const EVENING = "2027-01-13T18:30:00Z";

let shared: Promise<Db> | undefined;

/** One database per test file, emptied for every test. PGlite, or a real Postgres if TEST_DATABASE_URL is set. */
async function testDb(): Promise<Db> {
  let url = process.env.TEST_DATABASE_URL;
  if (url) {
    const name = `t_${randomUUID().replaceAll("-", "")}`;
    const admin = postgres(url, { max: 1, onnotice: () => {} });
    await admin.unsafe(`create database ${name}`);
    await admin.end();
    url = Object.assign(new URL(url), { pathname: `/${name}` }).toString();
    const client = postgres(url, { max: 1, onnotice: () => {} });
    await migrate(drizzle(client), { migrationsFolder: "drizzle" });
    await client.end();
  }
  return (await openDb(url)).db;
}

export async function world(over: Partial<Deps> & { env?: Record<string, string> } = {}): Promise<World> {
  const db = await (shared ??= testDb());
  const empty = async () => void (await db.execute(sql`truncate users, usage, safety_events, rate_limits cascade`));
  await empty();
  const time = { value: new Date(EVENING) };
  const { env, ...deps } = over;
  return {
    config: loadConfig({ APP_ENV: "test", ...env }), db, llm: new MockLlm(), moderation: new MockModeration(), now: () => new Date(time.value), time, close: empty, ...deps,
  };
}

export async function person(w: World) {
  const { token, userId } = await startUser(w, { adult: true, aiNotice: true, country: "CH", tz: "Europe/Zurich" });
  const user = () => userFromToken(w, token);
  return {
    token,
    userId,
    user,
    say: (text: string, clientId: string = randomUUID()) => sendMessage(w, userId, text, clientId),
    view: async () => getChat(w, await user()),
    /** Moves time forward in steps, running due jobs like the browser and worker do. */
    wait: async (seconds: number, step = 5) => {
      for (let s = 0; s < seconds; s += step) {
        w.time.value = new Date(w.time.value.getTime() + step * 1000);
        await runDueJobs(w, { userId });
      }
    },
  };
}

export const setTime = (w: World, iso: string) => void (w.time.value = new Date(iso));

/** A model that returns whatever the test wants, and records what it was asked. */
export class ScriptedLlm implements LlmProvider {
  readonly name = "scripted";
  readonly calls: LlmRequest[] = [];
  constructor(private readonly answer: (req: LlmRequest, n: number) => string | Promise<string>, private readonly costMicros = 0) {}
  async complete(req: LlmRequest) {
    this.calls.push(req);
    return { text: await this.answer(req, this.calls.length), tokensIn: 100, tokensOut: 10, costMicros: this.costMicros };
  }
}

export const replyJson = (messages: string[], extra: object = {}) =>
  JSON.stringify({ messages, photo_tags: [], voice_clip_tag: "", told_story: false, ...extra });
