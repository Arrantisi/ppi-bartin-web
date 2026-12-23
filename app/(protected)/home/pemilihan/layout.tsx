import { redirect } from "next/navigation";

import { isElectionEnabled } from "@/lib/env";

const HomePemilihanLayout = ({ children }: { children: React.ReactNode }) => {
  if (!isElectionEnabled) redirect("/home");

  return <>{children}</>;
};

export default HomePemilihanLayout;
