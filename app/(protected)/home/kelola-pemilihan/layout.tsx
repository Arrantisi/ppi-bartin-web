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

  return (
    <div className="relative w-full px-0 md:px-5">
      <HomeLayoutComponent>{children}</HomeLayoutComponent>
    </div>
  );
};

export default HomeLayoutPemilihan;
