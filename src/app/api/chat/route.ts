import { z } from "zod";
import { getChat, MAX_TEXT, sendMessage } from "@/server/chat";
import { body, checkConnection, userRoute } from "@/server/http";
import { runDueJobs } from "@/server/jobs";

const input = z.object({ text: z.string().min(1).max(MAX_TEXT), clientId: z.uuid() });

/** The open app asks every 1.5 seconds. Each request also does this user's own due work. */
export const GET = userRoute("chat", async (_req, deps, user) => {
  await runDueJobs(deps, { userId: user.id, limit: 1 });
  return Response.json(await getChat(deps, user));
});

export const POST = userRoute("chat", async (req, deps, user) => {
  checkConnection(deps, req);
  const { text, clientId } = await body(req, input);
  await sendMessage(deps, user.id, text, clientId);
  return Response.json({ ok: true });
});
