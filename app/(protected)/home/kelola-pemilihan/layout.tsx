import { redirect } from "next/navigation";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { isElectionEnabled } from "@/lib/env";
import { getCurrentUserRole } from "@/server/actions/account";

const HomeLayoutPemilihan = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  if (!isElectionEnabled) redirect("/home");

  const role = await getCurrentUserRole();
  if (role !== "ADMIN" && role !== "KPU") redirect("/home");

  return <HomeLayoutComponent>{children}</HomeLayoutComponent>;
};

export default HomeLayoutPemilihan;
