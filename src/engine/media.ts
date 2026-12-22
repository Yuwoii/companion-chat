import type { Light, Place } from "./schedule";
import { pick, type Rng } from "./rng";

export interface MediaItem {
  id: string;
  kind: "photo" | "clip";
  file: string;
  tags: string[];
  /** Where she must be. Empty means anywhere. */
  places: Place[];
  /** Light in the picture. Empty means any. */
  light: Light[];
  /** Only offered with this story beat. */
  beat?: string;
  alt: string;
  /** Every item needs a licence reference. */
  licence: string;
}

export interface MediaContext {
  place: Place;
  light: Light;
  beat?: string;
  seen: ReadonlySet<string>;
}

export const MAX_PHOTOS_PER_DAY = 2;

/** Unseen items that make sense where and when she is now. */
export function available(library: readonly MediaItem[], kind: MediaItem["kind"], c: MediaContext): MediaItem[] {
  return library.filter(
    (m) =>
      m.kind === kind &&
      !c.seen.has(m.id) &&
      (m.beat === undefined || m.beat === c.beat) &&
      (m.places.length === 0 || m.places.includes(c.place)) &&
      (m.light.length === 0 || m.light.includes(c.light)),
  );
}

export function choose(items: readonly MediaItem[], tags: readonly string[], rng: Rng): MediaItem | null {
  const wanted = new Set(tags.map((t) => t.toLowerCase().trim()));
  const scored = items.map((m) => ({ m, score: m.tags.filter((t) => wanted.has(t)).length }));
  const best = Math.max(0, ...scored.map((s) => s.score));
  if (best === 0) return null;
  return pick(rng, scored.filter((s) => s.score === best).map((s) => s.m));
}
