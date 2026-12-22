import { resumeChat } from "@/server/chat";
import { ok, userRoute } from "@/server/http";

export const POST = userRoute("support_resume", async (_req, deps, user) => {
  await resumeChat(deps, user.id);
  return ok();
});
