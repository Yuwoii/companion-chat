import { readFile } from "node:fs/promises";
import path from "node:path";

/** Live speech is off in the demo. The interface exists so that a real voice can be added behind config. */
export interface TtsProvider {
  readonly name: string;
  speak(text: string): Promise<{ audio: Buffer; mime: string }>;
}

export class MockTts implements TtsProvider {
  readonly name = "mock";
  async speak() {
    return { audio: await readFile(path.join(process.cwd(), "src/content/media/motor.mp3")), mime: "audio/mpeg" };
  }
}
