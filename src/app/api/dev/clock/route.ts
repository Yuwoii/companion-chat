import { z } from "zod";
import { clock } from "@/server/deps";
import { AppError } from "@/server/errors";
import { body, ok, route } from "@/server/http";

/** Lets browser tests live through a week in seconds. Does not exist outside APP_ENV=test. */
export const POST = route("clock", async (req, deps) => {
  if (deps.config.env !== "test") throw new AppError("not_found");
  clock.offsetMs = new Date((await body(req, z.object({ to: z.iso.datetime() }))).to).getTime() - Date.now();
  return ok();
});
