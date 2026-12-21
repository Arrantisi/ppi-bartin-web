import { redirect } from "next/navigation";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { getCurrentUserRole } from "@/server/actions/account";

const HomeLayoutPemilihan = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const role = await getCurrentUserRole();
  if (role !== "ADMIN" && role !== "KPU") redirect("/home");

  return <HomeLayoutComponent>{children}</HomeLayoutComponent>;
};

export default HomeLayoutPemilihan;
