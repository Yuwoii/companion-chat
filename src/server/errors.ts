export type ErrorCode =
  | "no_session" | "bad_request" | "country" | "adults_only" | "locked" | "daily_limit" | "too_fast" | "out_today" | "not_found" | "forbidden";

const STATUS: Record<ErrorCode, number> = {
  no_session: 401, bad_request: 400, country: 451, adults_only: 403, locked: 423, daily_limit: 429, too_fast: 429, out_today: 503, not_found: 404, forbidden: 403,
};

export class AppError extends Error {
  override name = "AppError";
  readonly status: number;
  constructor(readonly code: ErrorCode) {
    super(code);
    this.status = STATUS[code];
  }
}
