export interface ModerationResult {
  sexual: boolean;
  selfHarm: boolean;
  /** Hate, threats or dangerous instructions. */
  harmful: boolean;
}

export interface ModerationProvider {
  readonly name: string;
  check(text: string): Promise<ModerationResult>;
}

/** Flags nothing. The local rules in src/safety still run on every message. */
export class MockModeration implements ModerationProvider {
  readonly name = "mock";
  async check(): Promise<ModerationResult> {
    return { sexual: false, selfHarm: false, harmful: false };
  }
}
