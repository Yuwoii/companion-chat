import { clearSession, ok, userRoute } from "@/server/http";
import { deleteAccount } from "@/server/privacy";

export const DELETE = userRoute("account", async (_req, deps, user) => {
  await deleteAccount(deps, user.id);
  await clearSession();
  return ok();
});
