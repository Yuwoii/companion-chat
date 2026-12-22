import { between, type Rng } from "./rng";
import { nextAwake, type Availability, type Week } from "./schedule";
import { addSeconds, maxDate } from "./time";

export const BURST_SECONDS = 4;

export interface ReplyPlanInput {
  now: Date;
  tz: string;
  week: Week;
  availability: Availability;
  /** First conversation, or the user turned waiting off. */
  fast: boolean;
  /** She already answered once since going to bed. */
  answeredWhileAsleep: boolean;
  rng: Rng;
}

export interface ReplyPlan {
  readAt: Date;
  replyAt: Date;
}

export function planReply(p: ReplyPlanInput): ReplyPlan {
  let readAt: Date;
  if (p.fast) readAt = addSeconds(p.now, between(p.rng, 1, 4));
  else if (p.availability === "free") readAt = addSeconds(p.now, between(p.rng, 2, 20));
  else if (p.availability === "busy") readAt = addSeconds(p.now, between(p.rng, 20, 240));
  else if (!p.answeredWhileAsleep) readAt = addSeconds(p.now, between(p.rng, 30, 180));
  else readAt = addSeconds(nextAwake(p.week, p.now, p.tz), between(p.rng, 60, 1200));
  return { readAt, replyAt: maxDate(readAt, addSeconds(p.now, BURST_SECONDS)) };
}

export interface Delivery {
  typingFrom: Date;
  visibleAt: Date;
}

export function planDelivery(texts: string[], start: Date, instant: boolean, rng: Rng): Delivery[] {
  let t = start;
  return texts.map((text, i) => {
    if (i > 0) t = addSeconds(t, instant ? 0.3 : between(rng, 0.8, 2.5));
    const typingFrom = t;
    const typing = Math.min(12, Math.max(2, text.length / 5));
    t = addSeconds(t, instant ? 0.3 : typing);
    return { typingFrom, visibleAt: t };
  });
}
