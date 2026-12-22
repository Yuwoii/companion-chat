import { redirect } from "next/navigation";
import { MemoryPage } from "@/components/memory-page";
import { listMemories } from "@/server/memory";
import { pageUser } from "@/server/page-user";

export default async function Page() {
  const session = await pageUser();
  if (!session) redirect("/");
  return <MemoryPage initial={await listMemories(session.deps, session.user.id)} on={session.user.memoryOn} />;
}
