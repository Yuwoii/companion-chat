import { z } from "zod";
import { body, clientAddress, connectionCountry, ok, route, setSession } from "@/server/http";
import { checkCountry, hit, startUser } from "@/server/users";

const input = z.object({ adult: z.boolean(), aiNotice: z.boolean(), country: z.string().length(2), tz: z.string().max(60) });

export const POST = route("start", async (req, deps) => {
  const data = await body(req, input);
  checkCountry(deps, connectionCountry(req), data.country);
  // Local test runs all come from one address.
  if (deps.config.env === "production") await hit(deps, `start:${clientAddress(req)}`, 5, 3_600_000);
  const { token } = await startUser(deps, data);
  await setSession(deps, token);
  return ok();
});
