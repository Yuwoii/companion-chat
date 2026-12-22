/**
 * The only way to write logs. It accepts a fixed list of fields, all of them codes or numbers,
 * so chat text, memories, prompts and errors from providers cannot slip in.
 */
export interface LogFields {
  jobType?: string;
  route?: string;
  provider?: string;
  status?: number;
  count?: number;
  ms?: number;
  tries?: number;
  /** Error class name only. Messages can contain user text. */
  error?: string;
}

const CODE = /^[A-Za-z0-9_.-]{1,64}$/;

export function log(event: string, fields: LogFields = {}) {
  const out: Record<string, string | number> = { event: CODE.test(event) ? event : "invalid_event" };
  for (const k of ["jobType", "route", "provider", "status", "count", "ms", "tries", "error"] as const) {
    const v = fields[k];
    if (typeof v === "number") out[k] = v;
    else if (typeof v === "string") out[k] = CODE.test(v) ? v : "redacted";
  }
  console.log(JSON.stringify(out));
}

export const errorName = (e: unknown) => (e instanceof Error ? e.name : "unknown");
