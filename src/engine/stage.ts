export type Stage = "new" | "familiar" | "friends" | "close";

/** Depends on active days only. Never on money or message volume, and it never goes back. */
export function stageFor(activeDays: number): Stage {
  if (activeDays >= 20) return "close";
  if (activeDays >= 8) return "friends";
  if (activeDays >= 3) return "familiar";
  return "new";
}
