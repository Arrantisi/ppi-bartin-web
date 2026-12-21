import { redirect } from "next/navigation";

import { AdminActionQueue } from "@/features/dashboard/components/admin-action-queue";
import { AdminCapacityList } from "@/features/dashboard/components/admin-capacity-list";
import { AdminDistributionChart } from "@/features/dashboard/components/admin-distribution-chart";
import { AdminKpiGrid, AdminSystemStrip } from "@/features/dashboard/components/admin-kpi-grid";
import { AdminQuickActions } from "@/features/dashboard/components/admin-quick-actions";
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

export async function AdminDashboardPage() {
  const role = await getCurrentUserRole();
  if (!ADMIN_ROLES.has(role)) redirect("/home");

  const snapshot = await getAdminDashboardSnapshot();

  return (
    <div className="flex flex-col space-y-6 pb-20">
      <header className="flex flex-col gap-4 border-b border-landing-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-landing-lamp-glow"
            />
            Ringkasan · Admin
          </span>
          <h1
            className="font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-fg sm:text-4xl"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Dashboard <em className="italic text-landing-lamp-glow">Admin</em>
          </h1>
          <p className="text-sm leading-relaxed text-landing-cream-muted">
            Pantau anggota, acara, berita, dan pesan masuk dari satu tempat.
          </p>
        </div>
        <div className="w-fit space-y-1 rounded-2xl border-2 border-landing-border bg-landing-surface/75 px-4 py-2.5 text-left sm:text-right">
          <p className="flex items-center gap-1.5 font-mono text-[11px] text-landing-fg sm:justify-end">
            <span
              aria-hidden
              className="size-1.5 rounded-full bg-landing-lamp-glow"
            />
            Diperbarui {formatDateShort(snapshot.generatedAt)}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-landing-cream-muted">
            {scopeLabels[snapshot.accessScope]}
          </p>
        </div>
      </header>

      <AdminKpiGrid kpis={snapshot.kpis} />
      <AdminSystemStrip kpis={snapshot.kpis} />

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AdminTrendChart items={snapshot.trends} />
        </div>
        <AdminQuickActions />
      </div>

      <AdminActionQueue queue={snapshot.actionQueue} />

      <div className="grid gap-4 lg:grid-cols-2">
        <AdminDistributionChart distributions={snapshot.distributions} />
        <AdminCapacityList items={snapshot.capacity} />
      </div>
    </div>
  );
}
