import { timingSafeEqual } from "node:crypto";
import { sha256 } from "@/server/crypto";
import { AppError } from "@/server/errors";
import { route } from "@/server/http";
import { purge, runDueJobs } from "@/server/jobs";

/** Called every minute by a scheduler. Answers people who closed the app and applies retention. */
export const POST = route("worker", async (req, deps) => {
  const secret = deps.config.workerSecret;
  const given = req.headers.get("authorization") ?? "";
  if (!secret || !timingSafeEqual(Buffer.from(sha256(given)), Buffer.from(sha256(`Bearer ${secret}`)))) throw new AppError("not_found");
  let done = 0;
  for (let n = 1; n > 0 && done < 100; done += n) n = await runDueJobs(deps, { limit: 10 });
  await purge(deps);
  return Response.json({ done });
});
