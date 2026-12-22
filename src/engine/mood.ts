import { rngFrom } from "./rng";

export type Mood = "chatty" | "focused" | "tired" | "pleased" | "annoyed";

const WEIGHTS: [Mood, number][] = [
  ["chatty", 0.35],
  ["focused", 0.25],
  ["pleased", 0.2],
  ["tired", 0.13],
  ["annoyed", 0.07],
];

/**
 * Her mood comes from her own day. It takes no input about the user on purpose:
 * being away, not paying or writing little can never put her in a bad mood.
 */
export function moodFor(seed: string, localDate: string): Mood {
  let r = rngFrom(seed, localDate, "mood")();
  for (const [mood, w] of WEIGHTS) {
    if (r < w) return mood;
    r -= w;
  }
  return "chatty";
}
