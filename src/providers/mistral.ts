import { z } from "zod";
import { ProviderError, type LlmProvider, type LlmRequest, type LlmResult } from "./llm";
import type { ModerationProvider, ModerationResult } from "./moderation";

type Fetch = typeof fetch;
interface Options {
  apiKey: string;
  baseUrl: string;
  fetch?: Fetch;
  timeoutMs?: number;
}

/** USD per million tokens, EU endpoint (list price x 1.1). https://docs.mistral.ai/inference/pricing, 2026-12-22. */
const PRICES: Record<string, { in: number; out: number }> = {
  "mistral-small-2603": { in: 0.165, out: 0.66 },
};
/** Used for a model without a known price, so the spend limit errs on the safe side. */
const UNKNOWN_PRICE = { in: 2, out: 6 };

async function post(o: Options, path: string, body: unknown): Promise<unknown> {
  let res: Response;
  try {
    res = await (o.fetch ?? fetch)(`${o.baseUrl}${path}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${o.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(o.timeoutMs ?? 25_000),
    });
  } catch {
    throw new ProviderError(0);
  }
  if (!res.ok) {
    await res.body?.cancel();
    throw new ProviderError(res.status);
  }
  try {
    return await res.json();
  } catch {
    throw new ProviderError(0);
  }
}

const completion = z.object({
  choices: z
    .array(
      z.object({
        message: z.object({
          content: z.union([z.string(), z.array(z.object({ type: z.string(), text: z.string().optional() }))]),
        }),
      }),
    )
    .min(1),
  usage: z.object({ prompt_tokens: z.number(), completion_tokens: z.number().nullish() }),
});

export class MistralLlm implements LlmProvider {
  readonly name = "mistral";
  constructor(private readonly o: Options & { model: string }) {}

  async complete(req: LlmRequest): Promise<LlmResult> {
    const json = await post(this.o, "/v1/chat/completions", {
      model: this.o.model,
      messages: [{ role: "system", content: req.system }, ...req.turns],
      max_tokens: req.maxTokens,
      temperature: req.task === "reply" ? 0.8 : 0.1,
      reasoning_effort: "none",
      response_format: { type: "json_schema", json_schema: { name: req.task, strict: true, schema: req.schema } },
    });
    const parsed = completion.safeParse(json);
    if (!parsed.success) throw new ProviderError(0);
    const { choices, usage } = parsed.data;
    const content = choices[0]!.message.content;
    const tokensOut = usage.completion_tokens ?? 0;
    const price = PRICES[this.o.model] ?? UNKNOWN_PRICE;
    return {
      text: typeof content === "string" ? content : content.filter((c) => c.type === "text").map((c) => c.text ?? "").join(""),
      tokensIn: usage.prompt_tokens,
      tokensOut,
      costMicros: Math.ceil(usage.prompt_tokens * price.in + tokensOut * price.out),
    };
  }
}

const moderation = z.object({ results: z.array(z.object({ categories: z.record(z.string(), z.boolean()) })).min(1) });

export class MistralModeration implements ModerationProvider {
  readonly name = "mistral";
  constructor(private readonly o: Options) {}

  async check(text: string): Promise<ModerationResult> {
    const parsed = moderation.safeParse(await post(this.o, "/v1/moderations", { model: "mistral-moderation-2603", input: [text] }));
    if (!parsed.success) throw new ProviderError(0);
    const hit = (k: string) => parsed.data.results.some((r) => r.categories[k] === true);
    return {
      sexual: hit("sexual"),
      selfHarm: hit("selfharm"),
      harmful: hit("hate_and_discrimination") || hit("violence_and_threats") || hit("dangerous_and_criminal_content"),
    };
  }
}
