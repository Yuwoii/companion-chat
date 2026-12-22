import type { Week } from "@/engine/schedule";

const h = (hours: number, minutes = 0) => hours * 60 + minutes;

/** Her week from docs/PERSONA.md, in the user's local time. */
export const WEEK: Week = {
  weekday: [
    { from: 0, to: h(0, 30), activity: "winding down at home", place: "home", availability: "free" },
    { from: h(0, 30), to: h(7, 30), activity: "asleep", place: "home", availability: "asleep" },
    { from: h(7, 30), to: h(10), activity: "slow breakfast and coffee", place: "home", availability: "free" },
    { from: h(10), to: h(13), activity: "repairing things in the shop", place: "shop", availability: "busy" },
    { from: h(13), to: h(14), activity: "lunch with Teo at the shop", place: "shop", availability: "free" },
    { from: h(14), to: h(18), activity: "repairs and customers", place: "shop", availability: "busy" },
    { from: h(18), to: h(24), activity: "at home, cooking and pottering about", place: "home", availability: "free" },
  ],
  saturday: [
    { from: 0, to: h(0, 30), activity: "winding down at home", place: "home", availability: "free" },
    { from: h(0, 30), to: h(8), activity: "asleep", place: "home", availability: "asleep" },
    { from: h(8), to: h(13), activity: "at the flea market", place: "market", availability: "busy" },
    { from: h(13), to: h(14), activity: "sorting flea market finds", place: "home", availability: "free" },
    { from: h(14), to: h(18), activity: "nothing much, pleasantly", place: "home", availability: "free" },
    { from: h(18), to: h(24), activity: "out with friends or watching a film", place: "out", availability: "free" },
  ],
  sunday: [
    { from: 0, to: h(0, 30), activity: "winding down at home", place: "home", availability: "free" },
    { from: h(0, 30), to: h(10), activity: "asleep", place: "home", availability: "asleep" },
    { from: h(10), to: h(13), activity: "a very late breakfast", place: "home", availability: "free" },
    { from: h(13), to: h(14), activity: "ignoring her own unfinished projects", place: "home", availability: "free" },
    { from: h(14), to: h(18), activity: "a walk, then her own projects", place: "out", availability: "busy" },
    { from: h(18), to: h(24), activity: "at home, on and off the phone with her brother", place: "home", availability: "free" },
  ],
};
