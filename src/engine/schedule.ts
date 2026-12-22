import { localTime } from "./time";

export type Availability = "free" | "busy" | "asleep";
export type Place = "home" | "shop" | "market" | "out";
export type Light = "morning" | "day" | "evening" | "night";

export interface Block {
  /** Minutes after local midnight. */
  from: number;
  to: number;
  activity: string;
  place: Place;
  availability: Availability;
}

export interface Week {
  weekday: Block[];
  saturday: Block[];
  sunday: Block[];
}

export function blockAt(week: Week, now: Date, tz: string): Block {
  const { weekday, minutes } = localTime(now, tz);
  const day = weekday === 0 ? week.sunday : weekday === 6 ? week.saturday : week.weekday;
  const block = day.find((b) => minutes >= b.from && minutes < b.to);
  if (!block) throw new Error(`schedule gap at minute ${minutes} on weekday ${weekday}`);
  return block;
}

/** Walks forward in real time, so clock changes need no special case. */
export function nextAwake(week: Week, now: Date, tz: string): Date {
  let t = now;
  for (let i = 0; i < 24 * 12; i++) {
    if (blockAt(week, t, tz).availability !== "asleep") return t;
    t = new Date((Math.floor(t.getTime() / 300_000) + 1) * 300_000);
  }
  throw new Error("schedule has no waking hours");
}

export function lightAt(now: Date, tz: string): Light {
  const { minutes } = localTime(now, tz);
  if (minutes < 6 * 60 || minutes >= 22 * 60) return "night";
  if (minutes < 11 * 60) return "morning";
  return minutes < 18 * 60 ? "day" : "evening";
}
