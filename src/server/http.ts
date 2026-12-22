import { cookies } from "next/headers";
import { z } from "zod";
import { getDeps, type Deps } from "./deps";
import { AppError } from "./errors";
import { errorName, log } from "./log";
import { checkCountry, SESSION_COOKIE, SESSION_DAYS, userFromToken, type User } from "./users";

const MAX_BODY = 20_000;

type Handler<C> = (req: Request, deps: Deps, ctx: C) => Promise<Response>;

/** Errors leave here as a short code. The reason goes to the log without any content. */
export function route<C = unknown>(name: string, handler: Handler<C>) {
  return async (req: Request, ctx: C): Promise<Response> => {
    try {
      if (req.method !== "GET") checkOrigin(req);
      return await handler(req, await getDeps(), ctx);
    } catch (e) {
      if (e instanceof AppError) return Response.json({ error: e.code }, { status: e.status });
      log("request_failed", { route: name, error: errorName(e) });
      return Response.json({ error: "failed" }, { status: 500 });
    }
  };
}

/** Same as route, for a signed-in user whose connection comes from an allowed country. */
export function userRoute<C = unknown>(name: string, handler: (req: Request, deps: Deps, user: User, ctx: C) => Promise<Response>) {
  return route<C>(name, async (req, deps, ctx) => {
    const user = await userFromToken(deps, (await cookies()).get(SESSION_COOKIE)?.value);
    return handler(req, deps, user, ctx);
  });
}

/** Cookies are SameSite=Lax. This also refuses writes from other sites in browsers that send an origin. */
function checkOrigin(req: Request) {
  const site = req.headers.get("sec-fetch-site");
  const origin = req.headers.get("origin");
  if (site && site !== "same-origin") throw new AppError("forbidden");
  if (origin && URL.parse(origin)?.host !== req.headers.get("host")) throw new AppError("forbidden");
}

export async function body<T>(req: Request, schema: z.ZodType<T>): Promise<T> {
  const text = await req.text();
  if (text.length > MAX_BODY) throw new AppError("bad_request");
  try {
    return schema.parse(JSON.parse(text));
  } catch {
    throw new AppError("bad_request");
  }
}

export const connectionCountry = (req: Request) => req.headers.get("x-vercel-ip-country");
export const checkConnection = (deps: Deps, req: Request) => checkCountry(deps, connectionCountry(req));

/** The host overwrites this header, so a visitor cannot choose it there. */
export const clientAddress = (req: Request) => req.headers.get("x-vercel-forwarded-for") ?? "local";

export async function setSession(deps: Deps, token: string) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: deps.config.env === "production", path: "/", maxAge: SESSION_DAYS * 86_400,
  });
}
export const clearSession = async () => void (await cookies()).delete(SESSION_COOKIE);
export const ok = () => Response.json({ ok: true });
