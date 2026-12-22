import { z } from "zod";
import { body, ok, userRoute } from "@/server/http";
import { deleteMemory, editMemory, listMemories, MAX_FACT_LENGTH } from "@/server/memory";

const edit = z.object({ id: z.uuid(), text: z.string().trim().min(1).max(MAX_FACT_LENGTH).optional(), pinned: z.boolean().optional() });

export const GET = userRoute("memories", async (_req, deps, user) => Response.json(await listMemories(deps, user.id)));

export const PATCH = userRoute("memories", async (req, deps, user) => {
  const { id, ...patch } = await body(req, edit);
  await editMemory(deps, user.id, id, patch);
  return ok();
});

export const DELETE = userRoute("memories", async (req, deps, user) => {
  await deleteMemory(deps, user.id, (await body(req, z.object({ id: z.uuid() }))).id);
  return ok();
});
