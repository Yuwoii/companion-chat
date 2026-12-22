import { z } from "zod";
import { body, ok, userRoute } from "@/server/http";
import { updateSettings } from "@/server/privacy";

const input = z.object({
  instant: z.boolean().optional(),
  memoryOn: z.boolean().optional(),
  retentionDays: z.union([z.literal(7), z.literal(30), z.literal(90)]).optional(),
});

export const PATCH = userRoute("settings", async (req, deps, user) => {
  await updateSettings(deps, user.id, await body(req, input));
  return ok();
});
