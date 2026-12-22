import { MistralLlm, MistralModeration } from "@/providers/mistral";
import type { LlmProvider } from "@/providers/llm";
import { MockLlm } from "@/providers/mock-llm";
import { MockModeration, type ModerationProvider } from "@/providers/moderation";
import { loadConfig, type Config } from "./config";
import { openDb, type Db } from "./db";

export interface Deps {
  config: Config;
  db: Db;
  llm: LlmProvider;
  moderation: ModerationProvider;
  now: () => Date;
}

async function build(): Promise<Deps> {
  const config = loadConfig();
  const { db } = await openDb(config.databaseUrl);
  const key = config.llm.apiKey ?? "";
  return {
    config,
    db,
    llm: config.llm.provider === "mistral" ? new MistralLlm({ apiKey: key, baseUrl: config.llm.baseUrl, model: config.llm.model }) : new MockLlm(),
    moderation: config.moderation === "mistral" ? new MistralModeration({ apiKey: key, baseUrl: config.llm.baseUrl }) : new MockModeration(),
    now: () => new Date(Date.now() + clock.offsetMs),
  };
}

// Kept on globalThis because Next.js can load this module more than once in one process.
const store = globalThis as unknown as { __deps?: Promise<Deps>; __clock?: { offsetMs: number } };

/** Moved only by /api/dev/clock, which exists only when APP_ENV=test. */
export const clock = (store.__clock ??= { offsetMs: 0 });

export function getDeps(): Promise<Deps> {
  store.__deps ??= build().catch((e) => {
    store.__deps = undefined;
    throw e;
  });
  return store.__deps;
}
