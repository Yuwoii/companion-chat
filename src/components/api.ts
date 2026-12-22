export class ApiError extends Error {
  constructor(readonly code: string) {
    super(code);
  }
}

export async function api<T = unknown>(path: string, method = "GET", body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    throw new ApiError("offline");
  }
  const json = await res.json().catch(() => ({ error: "failed" }));
  if (!res.ok) throw new ApiError(json.error ?? "failed");
  return json as T;
}

const TEXT: Record<string, string> = {
  offline: "No connection. Check your internet and try again.",
  daily_limit: "You've reached today's limit of replies. It resets at midnight UTC.",
  too_fast: "That was a lot at once. Wait a minute, then try again.",
  country: "This demo isn't available in your country yet.",
  no_session: "Your session has ended. Reload the page to start again.",
};
export const errorText = (e: unknown) => (e instanceof ApiError && TEXT[e.code]) || "That didn't work. Please try again.";
