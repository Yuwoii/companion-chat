import { userRoute } from "@/server/http";
import { exportData } from "@/server/privacy";

export const GET = userRoute("export", async (_req, deps, user) =>
  new Response(JSON.stringify(await exportData(deps, user), null, 2), {
    headers: { "Content-Type": "application/json", "Content-Disposition": 'attachment; filename="my-chat-data.json"' },
  }),
);
