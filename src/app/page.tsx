import { Chat } from "@/components/chat";
import { Onboarding } from "@/components/onboarding";
import { getChat } from "@/server/chat";
import { pageUser } from "@/server/page-user";

export default async function Home() {
  const session = await pageUser();
  return session ? <Chat initial={await getChat(session.deps, session.user)} /> : <Onboarding />;
}
