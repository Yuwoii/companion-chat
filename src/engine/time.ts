export interface LocalTime {
  /** Local calendar date, YYYY-MM-DD. */
  date: string;
  /** 0 is Sunday. */
  weekday: number;
  minutes: number;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const formats = new Map<string, Intl.DateTimeFormat>();

function formatFor(tz: string) {
  let f = formats.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hourCycle: "h23",
      weekday: "short",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
    formats.set(tz, f);
  }
  return f;
}

export function localTime(now: Date, tz: string): LocalTime {
  const p = Object.fromEntries(formatFor(tz).formatToParts(now).map((x) => [x.type, x.value]));
  return {
    date: `${p.year}-${p.month}-${p.day}`,
    weekday: DAYS.indexOf(p.weekday!),
    minutes: Number(p.hour) * 60 + Number(p.minute),
  };
}

export function isTimeZone(tz: string): boolean {
  try {
    formatFor(tz);
    return true;
  } catch {
    return false;
  }
}

export const addSeconds = (d: Date, s: number) => new Date(d.getTime() + Math.round(s * 1000));
export const maxDate = (a: Date, b: Date) => (a > b ? a : b);
