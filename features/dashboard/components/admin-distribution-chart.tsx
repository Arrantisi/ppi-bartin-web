"use client";

import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";
import type { TDashboardDistributionItem } from "@/types/admin-dashboard";

type TAdminDistributionChartProps = {
  distributions: {
    roles: TDashboardDistributionItem[];
    angkatan: TDashboardDistributionItem[];
    fakultas: TDashboardDistributionItem[];
    genders: TDashboardDistributionItem[];
    ticketStatus: TDashboardDistributionItem[];
  };
};

type TDistributionKey =
  | "fakultas"
  | "angkatan"
  | "roles"
  | "genders"
  | "ticketStatus";

const SEGMENT_SWATCHES = [
  "bg-landing-burgundy",
  "bg-landing-lamp-glow",
  "bg-landing-leaf-light",
  "bg-landing-burgundy-hover",
  "bg-landing-fg-soft",
  "bg-landing-cream-muted",
];

/**
 * Demografi & komposisi anggota interaktif:
 * satu tab aktif dalam satu waktu + stacked proportion bar + persentase tiap segmen.
 */
export function AdminDistributionChart({
  distributions,
}: TAdminDistributionChartProps) {
  const tabs: Array<{
    key: TDistributionKey;
    label: string;
    items: TDashboardDistributionItem[];
  }> = useMemo(
    () => [
      { key: "fakultas", label: "Fakultas", items: distributions.fakultas },
      { key: "angkatan", label: "Angkatan", items: distributions.angkatan },
      { key: "roles", label: "Role", items: distributions.roles },
      { key: "genders", label: "Gender", items: distributions.genders },
      {
        key: "ticketStatus",
        label: "Status Tiket",
        items: distributions.ticketStatus,
      },
    ],
    [distributions],
  );

  const [activeTab, setActiveTab] = useState<TDistributionKey>("fakultas");
  const current = tabs.find((t) => t.key === activeTab) ?? tabs[0];

  const total = current.items.reduce((sum, item) => sum + item.value, 0);
  const max = Math.max(1, ...current.items.map((item) => item.value));
  const topSegment = current.items[0];

  return (
    <section
      aria-label="Komposisi dan demografi"
      className="flex h-full min-w-0 flex-col gap-5 overflow-hidden rounded-2xl border border-landing-border bg-landing-surface/70 p-5"
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-normal tracking-[-0.015em] text-landing-fg">
              Peta Demografi & Komposisi
            </h2>
            <p className="mt-0.5 text-xs text-landing-cream-muted">
              {topSegment && total > 0
                ? `Dominan: ${topSegment.label} (${Math.round((topSegment.value / total) * 100)}% dari ${total} data teratas)`
                : "Distribusi kategori teratas di database"}
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Dimensi demografi"
          className="flex gap-5 overflow-x-auto border-b border-landing-border scrollbar-none"
        >
          {tabs.map((tab) => {
            const selected = tab.key === current.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "relative shrink-0 pb-2.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm",
                  selected
                    ? "font-semibold text-landing-fg after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-landing-burgundy"
                    : "text-landing-cream-muted hover:text-landing-fg",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {current.items.length === 0 || total === 0 ? (
        <p className="py-10 text-center text-sm text-landing-cream-muted">
          Belum ada data untuk kategori {current.label.toLowerCase()}.
        </p>
      ) : (
        <div className="space-y-4">
          {/* Bar proporsi bertumpuk keseluruhan */}
          <div
            aria-hidden
            className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-landing-bg"
          >
            {current.items.map((item, idx) => {
              const pct = (item.value / total) * 100;
              return (
                <div
                  key={item.label}
                  title={`${item.label}: ${item.value} (${Math.round(pct)}%)`}
                  className={cn(
                    "h-full first:rounded-l-full last:rounded-r-full",
                    SEGMENT_SWATCHES[idx % SEGMENT_SWATCHES.length],
                  )}
                  style={{ width: `${Math.max(pct, 2)}%` }}
                />
              );
            })}
          </div>

          {/* Rincian tiap segmen */}
          <ul className="space-y-3">
            {current.items.map((item, idx) => {
              const pct = Math.round((item.value / total) * 100);
              const barPct = Math.round((item.value / max) * 100);
              const swatch = SEGMENT_SWATCHES[idx % SEGMENT_SWATCHES.length];

              return (
                <li key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <span className="flex min-w-0 items-center gap-2 text-landing-fg">
                      <span
                        aria-hidden
                        className={cn("size-2 shrink-0 rounded-full", swatch)}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-landing-cream-muted">
                      <strong className="font-semibold text-landing-fg">
                        {item.value}
                      </strong>{" "}
                      ({pct}%)
                    </span>
                  </div>
                  <div
                    className="h-1.5 w-full overflow-hidden rounded-full bg-landing-bg"
                    role="progressbar"
                    aria-label={`${item.label}: ${item.value} (${pct}%)`}
                    aria-valuenow={item.value}
                    aria-valuemin={0}
                    aria-valuemax={total}
                  >
                    <div
                      className={cn("h-full rounded-full", swatch)}
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
