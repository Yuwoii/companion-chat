import type { LlmProvider, LlmRequest, LlmResult } from "./llm";

const SMALL_TALK = [
  ["huh. ok, tell me the long version"],
  ["that sounds about right for a wednesday", "even if it isn't one"],
  ["i had to read that twice", "fair though"],
  ["teo just dropped a whole wheel. anyway, go on"],
  ["i think you're wrong but i like how you got there"],
];

/** Predictable stand-in for a real model. No network, no key. Its writing is not a quality sample. */
export class MockLlm implements LlmProvider {
  readonly name = "mock";

  async complete(req: LlmRequest): Promise<LlmResult> {
    const text = JSON.stringify(req.task === "reply" ? this.reply(req) : this.memory(req));
    return { text, tokensIn: Math.ceil(req.system.length / 4), tokensOut: Math.ceil(text.length / 4), costMicros: 0 };
  }

  private reply({ turns, hints = {} }: LlmRequest) {
    const last = turns.at(-1)?.content.toLowerCase() ?? "";
    const none = { photo_tags: [] as string[], voice_clip_tag: "", told_story: false };
    if (hints.goodbye) return { ...none, messages: ["night. go sleep"] };
    if (hints.beatFacts) {
      const facts = hints.beatFacts.split(". ").slice(0, 2).map((s) => s.toLowerCase().replace(/\.$/, ""));
      return { messages: facts, photo_tags: hints.clipTag ? [] : (hints.beatTags ?? []), voice_clip_tag: hints.clipTag ?? "", told_story: true };
    }
    if (/\b(photo|picture|pic|show me)\b/.test(last)) {
      const tags = hints.photoTags ?? [];
      return tags.length ? { ...none, messages: ["hang on", "there"], photo_tags: tags } : { ...none, messages: ["nothing worth a photo right now"] };
    }
    if (/\bremember\b/.test(last) && hints.memories?.length) {
      return { ...none, messages: [`you told me: ${hints.memories.at(-1)!.toLowerCase()}`] };
    }
    return { ...none, messages: SMALL_TALK[last.length % SMALL_TALK.length]! };
  }

  private memory({ hints = {} }: LlmRequest) {
    const facts = (hints.userTexts ?? []).flatMap(
      (t) => t.match(/\b(?:my [a-z]+(?: [a-z]+)? is|i work as|i live in|i have an?) [^.!?\n]{2,60}/gi) ?? [],
    );
    return { summary: facts.length ? "They told Jonna a little about themselves." : "Small talk.", facts };
  }
}
