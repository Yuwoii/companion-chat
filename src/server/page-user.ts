import { cookies } from "next/headers";
import { getDeps } from "./deps";
import { AppError } from "./errors";
import { SESSION_COOKIE, userFromToken } from "./users";

/** The signed-in user for a page, or null. */
export async function pageUser() {
  const deps = await getDeps();
  try {
    return { deps, user: await userFromToken(deps, (await cookies()).get(SESSION_COOKIE)?.value) };
  } catch (e) {
    if (e instanceof AppError) return null;
    throw e;
  }
}
