import { z } from "zod";

const flag = z.enum(["true", "false"]).default("false");
const blank = (v: unknown) => (v === "" ? undefined : v);

const schema = z.object({
  APP_ENV: z.preprocess(blank, z.enum(["development", "test", "production"]).default("development")),
  LLM_PROVIDER: z.preprocess(blank, z.enum(["mock", "mistral"]).default("mock")),
  LLM_MODEL: z.preprocess(blank, z.string().default("mistral-small-2603")),
  LLM_BASE_URL: z.preprocess(blank, z.url().default("https://api.eu.mistral.ai")),
  LLM_API_KEY: z.preprocess(blank, z.string().optional()),
  MODERATION_PROVIDER: z.preprocess(blank, z.enum(["mock", "mistral"]).default("mock")),
  TTS_PROVIDER: z.preprocess(blank, z.enum(["mock"]).default("mock")),
  DATABASE_URL: z.preprocess(blank, z.string().optional()),
  MASTER_KEY: z.preprocess(blank, z.string().optional()),
  WORKER_SECRET: z.preprocess(blank, z.string().min(24).optional()),
  ALLOWED_COUNTRIES: z.preprocess(blank, z.string().default("CH")),
  DAILY_REPLY_LIMIT: z.preprocess(blank, z.coerce.number().int().positive().default(50)),
  DAILY_SPEND_LIMIT_USD: z.preprocess(blank, z.coerce.number().positive().default(5)),
  ADULT_MODE_ENABLED: z.preprocess(blank, flag),
});

export interface Config {
  env: "development" | "test" | "production";
  llm: { provider: "mock" | "mistral"; model: string; baseUrl: string; apiKey?: string };
  moderation: "mock" | "mistral";
  databaseUrl?: string;
  masterKey: Buffer;
  workerSecret?: string;
  allowedCountries: string[];
  dailyReplyLimit: number;
  dailySpendLimitMicros: number;
}

export function loadConfig(env: Record<string, string | undefined> = process.env): Config {
  const e = schema.parse(env);
  const production = e.APP_ENV === "production";
  // A hosted deployment must say what it is. Test and development switches are never allowed there.
  if (env.VERCEL && !production) throw new Error("APP_ENV must be production on Vercel");
  if (e.ADULT_MODE_ENABLED === "true") {
    throw new Error("Adult mode does not exist in this app. See the conditions in CLAUDE.md");
  }
  if (production) {
    for (const k of ["DATABASE_URL", "MASTER_KEY", "WORKER_SECRET"] as const) if (!e[k]) throw new Error(`${k} is required`);
    if (e.LLM_PROVIDER !== "mock" && e.MODERATION_PROVIDER === "mock") {
      throw new Error("A real model needs a real moderation provider");
    }
  }
  const usesMistral = e.LLM_PROVIDER === "mistral" || e.MODERATION_PROVIDER === "mistral";
  if (usesMistral && !e.LLM_API_KEY) throw new Error("LLM_API_KEY is required for Mistral");

  const masterKey = e.MASTER_KEY ? Buffer.from(e.MASTER_KEY, "base64") : Buffer.alloc(32, "dev-only-key");
  if (masterKey.length !== 32) throw new Error("MASTER_KEY must be 32 bytes in base64");

  return {
    env: e.APP_ENV,
    llm: { provider: e.LLM_PROVIDER, model: e.LLM_MODEL, baseUrl: e.LLM_BASE_URL.replace(/\/$/, ""), apiKey: e.LLM_API_KEY },
    moderation: e.MODERATION_PROVIDER,
    databaseUrl: e.DATABASE_URL,
    masterKey,
    workerSecret: e.WORKER_SECRET,
    allowedCountries: e.ALLOWED_COUNTRIES.split(",").map((c) => c.trim().toUpperCase()).filter(Boolean),
    dailyReplyLimit: e.DAILY_REPLY_LIMIT,
    dailySpendLimitMicros: Math.round(e.DAILY_SPEND_LIMIT_USD * 1_000_000),
  };
}
