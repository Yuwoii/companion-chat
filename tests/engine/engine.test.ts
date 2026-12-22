import { describe, expect, it } from "vitest";
import { BEATS } from "@/content/story";
import { MEDIA } from "@/content/media";
import { WEEK } from "@/content/week";
import { available, choose } from "@/engine/media";
import { moodFor } from "@/engine/mood";
import { planDelivery, planReply } from "@/engine/pacing";
import { rngFrom } from "@/engine/rng";
import { blockAt, lightAt, nextAwake } from "@/engine/schedule";
import { stageFor } from "@/engine/stage";
import { advanceStory } from "@/engine/story";
import { localTime } from "@/engine/time";

const TZ = "Europe/Zurich";
const at = (iso: string) => new Date(iso);

describe("schedule", () => {
  it("covers every minute of the week without gaps or overlaps", () => {
    for (const day of Object.values(WEEK)) {
      let end = 0;
      for (const b of day) {
        expect(b.from).toBe(end);
        end = b.to;
      }
      expect(end).toBe(1440);
    }
  });

  it("uses the user's local time", () => {
    // Wednesday 10:30 UTC is 11:30 in Zurich (shop) and 19:30 in Tokyo (home).
    const now = at("2027-01-13T10:30:00Z");
    expect(blockAt(WEEK, now, TZ).place).toBe("shop");
    expect(blockAt(WEEK, now, "Asia/Tokyo").place).toBe("home");
  });

  it("wakes at 07:30 local time, also on clock-change days", () => {
    expect(nextAwake(WEEK, at("2027-01-13T02:00:00Z"), TZ).toISOString()).toBe("2027-01-13T06:30:00.000Z");
    // Clocks go forward on Sunday 28 March 2027. She sleeps until 10:00 on Sundays.
    expect(nextAwake(WEEK, at("2027-03-28T00:30:00Z"), TZ).toISOString()).toBe("2027-03-28T08:00:00.000Z");
    // Clocks go back on Sunday 31 October 2027.
    expect(nextAwake(WEEK, at("2027-10-31T00:30:00Z"), TZ).toISOString()).toBe("2027-10-31T09:00:00.000Z");
  });

  it("knows local dates and light", () => {
    expect(localTime(at("2027-01-13T23:30:00Z"), TZ).date).toBe("2027-01-14");
    expect(lightAt(at("2027-01-13T19:00:00Z"), TZ)).toBe("evening");
  });
});

describe("pacing", () => {
  const base = { tz: TZ, week: WEEK, fast: false, answeredWhileAsleep: false };
  const secs = (a: Date, b: Date) => (b.getTime() - a.getTime()) / 1000;

  it("is quick in the evening and slower at work", () => {
    const now = at("2027-01-13T19:00:00Z");
    for (let i = 0; i < 50; i++) {
      const free = planReply({ ...base, now, availability: "free", rng: rngFrom("a", i) });
      expect(secs(now, free.readAt)).toBeGreaterThanOrEqual(2);
      expect(secs(now, free.readAt)).toBeLessThanOrEqual(20);
      expect(secs(now, free.replyAt)).toBeGreaterThanOrEqual(4);
      const busy = planReply({ ...base, now, availability: "busy", rng: rngFrom("b", i) });
      expect(secs(now, busy.readAt)).toBeGreaterThanOrEqual(20);
      expect(secs(now, busy.readAt)).toBeLessThanOrEqual(240);
    }
  });

  it("answers once at night, then waits until she wakes", () => {
    const now = at("2027-01-13T02:00:00Z");
    const first = planReply({ ...base, now, availability: "asleep", rng: rngFrom(1) });
    expect(secs(now, first.readAt)).toBeLessThanOrEqual(180);
    const second = planReply({ ...base, now, availability: "asleep", answeredWhileAsleep: true, rng: rngFrom(1) });
    expect(second.readAt.getTime()).toBeGreaterThan(at("2027-01-13T06:30:00Z").getTime());
  });

  it("never makes a first conversation wait", () => {
    const now = at("2027-01-13T02:00:00Z");
    const p = planReply({ ...base, now, availability: "asleep", fast: true, answeredWhileAsleep: true, rng: rngFrom(1) });
    expect(secs(now, p.replyAt)).toBeLessThanOrEqual(4);
  });

  it("delivers split messages in order, with typing before each", () => {
    const start = at("2027-01-13T19:00:00Z");
    const d = planDelivery(["ok", "a".repeat(200)], start, false, rngFrom(1));
    expect(secs(d[0]!.typingFrom, d[0]!.visibleAt)).toBe(2);
    expect(secs(d[1]!.typingFrom, d[1]!.visibleAt)).toBe(12);
    expect(d[1]!.typingFrom.getTime()).toBeGreaterThan(d[0]!.visibleAt.getTime());
  });
});

describe("mood and stage", () => {
  it("gives the same mood for the same day", () => {
    expect(moodFor("u1", "2027-01-13")).toBe(moodFor("u1", "2027-01-13"));
    const seen = new Set(Array.from({ length: 200 }, (_, i) => moodFor("u1", `d${i}`)));
    expect(seen.size).toBe(5);
  });

  it("only moves forward with active days", () => {
    expect([1, 2, 3, 7, 8, 19, 20, 400].map(stageFor)).toEqual([
      "new", "new", "familiar", "familiar", "friends", "friends", "close", "close",
    ]);
  });
});

describe("story", () => {
  it("moves at most one beat per day and never skips an untold beat", () => {
    let s = { index: 0, toldOn: null as string | null };
    s = advanceStory(s, "d1", BEATS.length);
    expect(s.index).toBe(0);
    s = { ...s, toldOn: "d1" };
    expect(advanceStory(s, "d1", BEATS.length)).toEqual(s);
    // The user comes back three weeks later and gets the next beat, not a later one.
    s = advanceStory(s, "d22", BEATS.length);
    expect(s).toEqual({ index: 1, toldOn: null });
    expect(advanceStory(s, "d23", BEATS.length).index).toBe(1);
  });

  it("only uses media tags that exist", () => {
    for (const b of BEATS) {
      if (b.photoTag) expect(MEDIA.some((m) => m.kind === "photo" && m.beat === b.id && m.tags.includes(b.photoTag!))).toBe(true);
      if (b.clipTag) expect(MEDIA.some((m) => m.kind === "clip" && m.beat === b.id && m.tags.includes(b.clipTag!))).toBe(true);
    }
  });
});

describe("media choice", () => {
  const ctx = { place: "shop" as const, light: "day" as const, seen: new Set<string>() };

  it("offers only what fits place, light and story, and never repeats", () => {
    const ids = available(MEDIA, "photo", ctx).map((m) => m.id);
    expect(ids).toEqual(["p-shop-day"]);
    expect(available(MEDIA, "photo", { ...ctx, seen: new Set(["p-shop-day"]) })).toEqual([]);
    expect(available(MEDIA, "photo", { ...ctx, beat: "toaster" }).map((m) => m.id)).toContain("p-toaster");
  });

  it("needs a matching tag and prefers the best match", () => {
    const items = available(MEDIA, "photo", { ...ctx, beat: "toaster" });
    expect(choose(items, ["submarine"], rngFrom(1))).toBeNull();
    expect(choose(items, ["shop", "Toaster"], rngFrom(1))?.id).toBe("p-toaster");
  });

  it("has a licence reference on every item", () => {
    expect(MEDIA.every((m) => m.licence.length > 10)).toBe(true);
    expect(new Set(MEDIA.map((m) => m.id)).size).toBe(MEDIA.length);
  });
});
