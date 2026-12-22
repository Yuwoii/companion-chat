/** Small seeded random generator, so every decision can be replayed in a test. */
export type Rng = () => number;

export function rngFrom(...parts: (string | number)[]): Rng {
  let h = 2166136261;
  for (const ch of parts.join("|")) {
    h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const between = (rng: Rng, min: number, max: number) => min + rng() * (max - min);

export function pick<T>(rng: Rng, items: readonly T[]): T {
  if (items.length === 0) throw new Error("pick from an empty list");
  return items[Math.floor(rng() * items.length)]!;
}
