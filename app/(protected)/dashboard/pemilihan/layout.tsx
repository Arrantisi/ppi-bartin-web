import { redirect } from "next/navigation";

import { isElectionEnabled } from "@/lib/env";

const DashboardPemilihanLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  if (!isElectionEnabled) redirect("/dashboard");

  return <>{children}</>;
};

export default DashboardPemilihanLayout;
