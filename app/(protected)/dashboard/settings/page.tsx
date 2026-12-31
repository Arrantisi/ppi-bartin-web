import { redirect } from "next/navigation";

import SettingsPage from "@/features/dashboard/settings-page";
import { getCurrentUserRole } from "@/server/actions/account";
import { getElectionSetting } from "@/server/data/election-setting";

export default async function Page() {
  const role = await getCurrentUserRole();
  if (role !== "ADMIN") redirect("/home");

  const setting = await getElectionSetting();

  return <SettingsPage electionEnabled={setting.enabled} />;
}
