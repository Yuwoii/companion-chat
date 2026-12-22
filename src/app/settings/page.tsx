import { redirect } from "next/navigation";
import { SettingsPage } from "@/components/settings-page";
import { HELP_CONTACTS, HELP_FALLBACK } from "@/content/persona";
import { pageUser } from "@/server/page-user";

export default async function Page() {
  const session = await pageUser();
  if (!session) redirect("/");
  const { instant, memoryOn, retentionDays, country } = session.user;
  return <SettingsPage initial={{ instant, memoryOn, retentionDays }} help={HELP_CONTACTS[country] ?? HELP_FALLBACK} />;
}
