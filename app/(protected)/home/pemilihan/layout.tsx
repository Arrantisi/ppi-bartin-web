import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { editorialTheme } from "@/features/pemilihan-ketua/editorial-theme";
import { VoteCurtain } from "@/features/pemilihan-ketua/vote-curtain";
import { getCurrentUserRole } from "@/server/actions/account";
import { isElectionEnabledForMembers } from "@/server/data/election-setting";

// Di desktop halamannya tergeletak di meja hitam; di HP memenuhi layar,
// halaman panjang meneruskan warna krem sampai ke bawah, halaman terima kasih meneruskan merahnya.
const PemilihanLayout = async ({ children }: { children: ReactNode }) => {
  if (!(await isElectionEnabledForMembers())) {
    const role = await getCurrentUserRole();
    if (role !== "ADMIN" && role !== "KPU") redirect("/home");
  }

  return (
    <div className={`${editorialTheme} flow-root min-h-svh has-data-[halaman=panjang]:bg-cream! has-data-[halaman=gelap]:bg-red-main! md:bg-ink! md:has-data-[halaman=panjang]:bg-ink!`}>
      {children}
      <VoteCurtain />
    </div>
  );
};

export default PemilihanLayout;
