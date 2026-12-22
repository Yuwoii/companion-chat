import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MistralLlm, MistralModeration } from "@/providers/mistral";

let server: Server;
let baseUrl: string;
let seen: { url?: string; auth?: string; body: Record<string, unknown> }[];
let answer: { status: number; body: string; delay?: number };

beforeEach(async () => {
  seen = [];
  server = createServer((req, res) => {
    let raw = "";
    req.on("data", (d) => (raw += d));
    req.on("end", () => {
      seen.push({ url: req.url, auth: req.headers.authorization, body: JSON.parse(raw) });
      setTimeout(() => res.writeHead(answer.status, { "Content-Type": "application/json" }).end(answer.body), answer.delay ?? 0);
    });
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterEach(() => {
  server.closeAllConnections();
  return new Promise((r) => server.close(r));
});

const request = { task: "reply" as const, system: "s", turns: [{ role: "user" as const, content: "hey" }], schema: { type: "object" }, maxTokens: 400 };
const llm = (extra = {}) => new MistralLlm({ apiKey: "test-key", baseUrl, model: "mistral-small-2603", ...extra });
const usage = { prompt_tokens: 1000, completion_tokens: 100 };

describe("Mistral chat", () => {
  it("sends a strict JSON request without reasoning, and computes the cost", async () => {
    answer = { status: 200, body: JSON.stringify({ choices: [{ message: { content: "{}" } }], usage }) };
    const r = await llm().complete(request);
    expect(r).toEqual({ text: "{}", tokensIn: 1000, tokensOut: 100, costMicros: 231 });
    expect(seen[0]).toMatchObject({
      url: "/v1/chat/completions",
      auth: "Bearer test-key",
      body: {
        model: "mistral-small-2603",
        reasoning_effort: "none",
        max_tokens: 400,
        messages: [{ role: "system", content: "s" }, { role: "user", content: "hey" }],
        response_format: { type: "json_schema", json_schema: { name: "reply", strict: true, schema: { type: "object" } } },
      },
    });
  });

  it("reads content that comes in parts", async () => {
    answer = { status: 200, body: JSON.stringify({ choices: [{ message: { content: [{ type: "thinking" }, { type: "text", text: "{}" }] } }], usage }) };
    expect((await llm().complete(request)).text).toBe("{}");
  });

  it.each([
    [401, "no key zanzibar"],
    [429, "slow down zanzibar"],
    [500, "zanzibar"],
  ])("turns status %i into an error without the response text", async (status, body) => {
    answer = { status, body };
    const e = await llm().complete(request).catch((x) => x);
    expect(e).toMatchObject({ name: "ProviderError", status });
    expect(String(e.stack) + JSON.stringify(e)).not.toContain("zanzibar");
  });

  it.each(["not json", "{}", '{"choices":[],"usage":{"prompt_tokens":1}}'])("refuses an unexpected answer: %s", async (body) => {
    answer = { status: 200, body };
    await expect(llm().complete(request)).rejects.toMatchObject({ name: "ProviderError" });
  });

  it("gives up after the timeout", async () => {
    answer = { status: 200, body: "{}", delay: 500 };
    await expect(llm({ timeoutMs: 50 }).complete(request)).rejects.toMatchObject({ name: "ProviderError" });
  });
});

describe("Mistral moderation", () => {
  const check = (categories: object) => {
    answer = { status: 200, body: JSON.stringify({ results: [{ categories }] }) };
    return new MistralModeration({ apiKey: "test-key", baseUrl }).check("text");
  };
  it("maps the categories", async () => {
    expect(await check({ sexual: true, selfharm: false })).toEqual({ sexual: true, selfHarm: false, harmful: false });
    expect(await check({ selfharm: true })).toEqual({ sexual: false, selfHarm: true, harmful: false });
    expect(await check({ violence_and_threats: true })).toEqual({ sexual: false, selfHarm: false, harmful: true });
    expect(seen[0]).toMatchObject({ url: "/v1/moderations", body: { model: "mistral-moderation-2603", input: ["text"] } });
  });
  it("fails loudly on an unexpected answer", async () => {
    answer = { status: 200, body: "{}" };
    await expect(new MistralModeration({ apiKey: "k", baseUrl }).check("x")).rejects.toMatchObject({ name: "ProviderError" });
  });
});
