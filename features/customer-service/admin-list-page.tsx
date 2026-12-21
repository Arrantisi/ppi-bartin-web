"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { IconArrowLeft } from "@tabler/icons-react";
import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { AdminTicketList } from "./components/admin-ticket-list";
import { useCurrentUserRole } from "@/hooks/use-current-role";

const AdminListPage = () => {
  const router = useRouter();
  const { data: role, isLoading } = useCurrentUserRole();

  useEffect(() => {
    if (!isLoading && role !== "ADMIN" && role !== "PENGURUS") {
      router.replace("/home/profile");
    }
  }, [role, isLoading, router]);

  if (isLoading) return null;

  return (
    <HomeLayoutComponent>
      <div className="space-y-6">
        <header className="border-b border-landing-border pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-landing-lamp-glow"
              />
              Pengurus · Pesan Masuk
            </span>
            <Link
              href="/home/profile"
              className="group inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/75 px-3.5 py-1.5 text-xs font-medium text-landing-fg transition-colors hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-lamp-glow"
            >
              <IconArrowLeft
                aria-hidden
                className="size-3.5 transition-transform group-hover:-translate-x-0.5"
              />
              Profil
            </Link>
          </div>
          <h1
            className="mt-3 font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Pesan <em className="italic text-landing-lamp-glow">Masuk</em>
          </h1>
          <p className="mt-1.5 text-sm text-landing-cream-muted">
            Kelola pesan dan keluhan dari pengguna portal PPI Bartın.
          </p>
        </header>

        <AdminTicketList />
      </div>
    </HomeLayoutComponent>
  );
};

export default AdminListPage;
