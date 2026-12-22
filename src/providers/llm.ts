export interface Turn {
  role: "user" | "assistant";
  content: string;
}

export interface LlmRequest {
  task: "reply" | "memory";
  system: string;
  turns: Turn[];
  /** JSON schema the answer must follow. */
  schema: Record<string, unknown>;
  maxTokens: number;
  /** For the mock only. Real providers must ignore it. */
  hints?: MockHints;
}

export interface MockHints {
  beatFacts?: string;
  beatTags?: string[];
  clipTag?: string;
  photoTags?: string[];
  memories?: string[];
  goodbye?: boolean;
  userTexts?: string[];
}

export interface LlmResult {
  text: string;
  tokensIn: number;
  tokensOut: number;
  costMicros: number;
}

export interface LlmProvider {
  readonly name: string;
  complete(req: LlmRequest): Promise<LlmResult>;
}

/** Carries a status code only, never the provider's message, which can repeat user text. */
export class ProviderError extends Error {
  override name = "ProviderError";
  constructor(readonly status: number) {
    super(`provider failed with status ${status}`);
  }
}
