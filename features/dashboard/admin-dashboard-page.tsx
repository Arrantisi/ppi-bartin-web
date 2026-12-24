import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { IconCalendarPlus, IconPlus } from "@tabler/icons-react";

import { AdminDashboardBodySkeleton } from "@/components/skeletons/admin-dashboard-skeleton";
import { Button } from "@/components/ui/button";
import { AdminActionQueue } from "@/features/dashboard/components/admin-action-queue";
import { AdminCapacityList } from "@/features/dashboard/components/admin-capacity-list";
import { AdminDistributionChart } from "@/features/dashboard/components/admin-distribution-chart";
import {
  AdminKpiGrid,
  AdminSystemStrip,
} from "@/features/dashboard/components/admin-kpi-grid";
import { AdminTrendChart } from "@/features/dashboard/components/admin-trend-chart";
import { getCurrentUserRole } from "@/server/actions/account";
import { getAdminDashboardSnapshot } from "@/server/data/admin-dashboard";
import type { TAdminDashboardAccessScope } from "@/types/admin-dashboard";
import { formatDateShort } from "@/utils/admin-dashboard";

const ADMIN_ROLES = new Set(["ADMIN"]);

const scopeLabels: Record<TAdminDashboardAccessScope, string> = {
  all: "Semua environment",
  preview: "Preview + production",
  production: "Production",
};

async function AdminDashboardBody() {
  const snapshot = await getAdminDashboardSnapshot();

  return (
    <>
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
        Diperbarui {formatDateShort(snapshot.generatedAt)}
      </p>

      {/* Baris 1: 4 Pilar Domain */}
      <AdminKpiGrid kpis={snapshot.kpis} />

      {/* Baris 2: Grafik Denyut 14 Hari + Smart Action Inbox */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <AdminTrendChart items={snapshot.trends} />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <AdminActionQueue queue={snapshot.actionQueue} />
        </div>
      </div>

      {/* Baris 3: Demografi Bertab + Okupansi Kuota Radial */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <AdminDistributionChart distributions={snapshot.distributions} />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <AdminCapacityList items={snapshot.capacity} />
        </div>
      </div>

      {/* Kaki: Telemetri Sistem Ringkas */}
      <AdminSystemStrip
        kpis={snapshot.kpis}
        scopeLabel={scopeLabels[snapshot.accessScope]}
      />
    </>
  );
}

export async function AdminDashboardPage() {
  const role = await getCurrentUserRole();
  if (!ADMIN_ROLES.has(role)) redirect("/home");

  return (
    <div className="flex min-w-0 flex-col space-y-6 pb-16">
      <header className="flex flex-col gap-4 border-b border-landing-border pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
            Pusat Kendali
          </p>
          <h1
            className="font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-fg sm:text-4xl"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Dashboard Admin
          </h1>
          <p className="text-sm leading-relaxed text-landing-cream-muted">
            Ringkasan operasional komunitas, denyut pendaftaran, dan antrean
            yang butuh keputusan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            render={<Link href="/dashboard/acara/create" />}
            size="sm"
            className="h-9 rounded-full border-landing-burgundy bg-landing-burgundy px-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover"
          >
            <IconCalendarPlus className="size-4" aria-hidden />
            Buat Acara
          </Button>
          <Button
            render={<Link href="/dashboard/berita/create" />}
            size="sm"
            variant="outline"
            className="h-9 rounded-full border-landing-border bg-landing-surface/70 px-4 text-xs font-medium text-landing-fg hover:border-landing-fg/30 hover:bg-landing-surface"
          >
            <IconPlus className="size-4" aria-hidden />
            Buat Berita
          </Button>
        </div>
      </header>

      <Suspense fallback={<AdminDashboardBodySkeleton />}>
        <AdminDashboardBody />
      </Suspense>
    </div>
  );
}
