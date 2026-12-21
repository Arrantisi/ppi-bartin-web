"use client";

import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";
import type { TDashboardTrendItem } from "@/types/admin-dashboard";
import { formatDateShort } from "@/utils/admin-dashboard";

type TAdminTrendChartProps = {
  items: TDashboardTrendItem[];
};

type TSeriesFilter = "all" | "users" | "participants";

const SERIES_TABS: Array<{ key: TSeriesFilter; label: string }> = [
  { key: "all", label: "Semua" },
  { key: "participants", label: "Pendaftar" },
  { key: "users", label: "Anggota baru" },
];

/**
 * Kurva area + titik SVG 14 hari dengan garis panduan skala, filter seri,
 * serta pembacaan detail interaktif saat kursor/fokus menyentuh titik tanggal.
 */
export function AdminTrendChart({ items }: TAdminTrendChartProps) {
  const [series, setSeries] = useState<TSeriesFilter>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const summary = useMemo(() => {
    const totalUsers = items.reduce((sum, item) => sum + item.users, 0);
    const totalParticipants = items.reduce(
      (sum, item) => sum + item.participants,
      0,
    );
    return { totalUsers, totalParticipants };
  }, [items]);

  const maxVal = useMemo(() => {
    if (items.length === 0) return 1;
    const values = items.flatMap((item) => {
      if (series === "users") return [item.users];
      if (series === "participants") return [item.participants];
      return [item.users, item.participants];
    });
    return Math.max(4, ...values);
  }, [items, series]);

  const inspected =
    items.length > 0
      ? items[activeIndex ?? items.length - 1]
      : null;

  // Koordinat kanvas SVG
  const width = 560;
  const height = 188;
  const padLeft = 28;
  const padRight = 14;
  const padTop = 14;
  const padBottom = 26;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const getX = (index: number) =>
    items.length <= 1
      ? padLeft + plotW / 2
      : padLeft + (index / (items.length - 1)) * plotW;

  const getY = (value: number) =>
    padTop + plotH - (Math.min(value, maxVal) / maxVal) * plotH;

  const buildSmoothPath = (values: number[]) => {
    if (values.length === 0) return { line: "", area: "" };
    const pts = values.map((v, i) => ({ x: getX(i), y: getY(v) }));
    if (pts.length === 1) {
      const p = pts[0];
      return {
        line: `M ${p.x} ${p.y}`,
        area: `M ${p.x} ${padTop + plotH} L ${p.x} ${p.y} L ${p.x} ${padTop + plotH} Z`,
      };
    }

    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const curr = pts[i];
      const next = pts[i + 1];
      const cpx = ((curr.x + next.x) / 2).toFixed(1);
      d += ` C ${cpx} ${curr.y.toFixed(1)}, ${cpx} ${next.y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`;
    }
    const baseline = (padTop + plotH).toFixed(1);
    const area = `${d} L ${pts[pts.length - 1].x.toFixed(1)} ${baseline} L ${pts[0].x.toFixed(1)} ${baseline} Z`;
    return { line: d, area };
  };

  const participantPaths = buildSmoothPath(items.map((i) => i.participants));
  const userPaths = buildSmoothPath(items.map((i) => i.users));
  const gridTicks = [0, Math.round(maxVal / 2), maxVal];

  return (
    <section
      aria-label="Denyut aktivitas 14 hari"
      className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-landing-border bg-landing-surface/70 p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-normal tracking-[-0.015em] text-landing-fg">
            Denyut Aktivitas 14 Hari
          </h2>
          <p className="text-xs text-landing-cream-muted">
            <span className="font-mono text-landing-fg">
              {summary.totalParticipants}
            </span>{" "}
            pendaftaran acara ·{" "}
            <span className="font-mono text-landing-fg">
              {summary.totalUsers}
            </span>{" "}
            anggota baru dalam 2 minggu terakhir
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter seri grafik"
          className="flex w-fit items-center gap-1 rounded-full border border-landing-border bg-landing-bg/65 p-1"
        >
          {SERIES_TABS.map((tab) => {
            const active = series === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSeries(tab.key)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                  active
                    ? "bg-landing-burgundy text-landing-cream"
                    : "text-landing-cream-muted hover:text-landing-fg",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="py-14 text-center text-sm text-landing-cream-muted">
          Belum ada aktivitas tercatat pada rentang 14 hari ini.
        </p>
      ) : (
        <div className="space-y-3">
          {/* Readout tanggal yang sedang disorot */}
          {inspected ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-landing-border bg-landing-bg/55 px-3.5 py-2 text-xs">
              <span className="font-mono text-landing-cream-muted">
                {activeIndex === null ? "Terbaru · " : ""}
                {formatDateShort(inspected.date)}
              </span>
              <div className="flex items-center gap-4">
                {(series === "all" || series === "participants") && (
                  <span className="inline-flex items-center gap-1.5 text-landing-fg-soft">
                    <span
                      aria-hidden
                      className="size-2 rounded-full bg-landing-lamp-glow"
                    />
                    Pendaftar:{" "}
                    <strong className="font-mono text-landing-fg">
                      {inspected.participants}
                    </strong>
                  </span>
                )}
                {(series === "all" || series === "users") && (
                  <span className="inline-flex items-center gap-1.5 text-landing-fg-soft">
                    <span
                      aria-hidden
                      className="size-2 rounded-full bg-landing-burgundy"
                    />
                    Anggota baru:{" "}
                    <strong className="font-mono text-landing-fg">
                      {inspected.users}
                    </strong>
                  </span>
                )}
              </div>
            </div>
          ) : null}

          <div
            className="relative w-full"
            onMouseLeave={() => setActiveIndex(null)}
          >
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Grafik tren anggota baru dan pendaftaran acara 14 hari terakhir"
              className="h-48 w-full overflow-visible select-none"
            >
              <defs>
                <linearGradient id="pulse-participants" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--landing-lamp-glow)"
                    stopOpacity="0.28"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--landing-lamp-glow)"
                    stopOpacity="0"
                  />
                </linearGradient>
                <linearGradient id="pulse-users" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--landing-burgundy)"
                    stopOpacity="0.32"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--landing-burgundy)"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>

              {/* Garis panduan horizontal */}
              {gridTicks.map((tick) => {
                const y = getY(tick);
                return (
                  <g key={tick}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={width - padRight}
                      y2={y}
                      stroke="var(--landing-border)"
                      strokeDasharray={tick === 0 ? undefined : "3 4"}
                    />
                    <text
                      x={padLeft - 6}
                      y={y + 3}
                      textAnchor="end"
                      fill="var(--landing-cream-muted)"
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {/* Garis vertikal penanda hover */}
              {activeIndex !== null && items[activeIndex] ? (
                <line
                  x1={getX(activeIndex)}
                  y1={padTop}
                  x2={getX(activeIndex)}
                  y2={padTop + plotH}
                  stroke="var(--landing-fg)"
                  strokeOpacity="0.25"
                  strokeDasharray="2 3"
                />
              ) : null}

              {/* Seri Pendaftar Acara */}
              {(series === "all" || series === "participants") && (
                <g>
                  <path d={participantPaths.area} fill="url(#pulse-participants)" />
                  <path
                    d={participantPaths.line}
                    fill="none"
                    stroke="var(--landing-lamp-glow)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {/* Seri Anggota Baru */}
              {(series === "all" || series === "users") && (
                <g>
                  <path d={userPaths.area} fill="url(#pulse-users)" />
                  <path
                    d={userPaths.line}
                    fill="none"
                    stroke="var(--landing-burgundy)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {/* Titik data + zona hover per tanggal */}
              {items.map((item, index) => {
                const x = getX(index);
                const isActive =
                  activeIndex === index ||
                  (activeIndex === null && index === items.length - 1);
                const showLabel =
                  index === 0 ||
                  index === items.length - 1 ||
                  index % 3 === 0;
                const sliceW = plotW / Math.max(1, items.length);

                return (
                  <g key={item.date}>
                    {(series === "all" || series === "participants") && (
                      <circle
                        cx={x}
                        cy={getY(item.participants)}
                        r={isActive ? 4 : 2.3}
                        fill="var(--landing-lamp-glow)"
                        stroke="var(--landing-surface)"
                        strokeWidth="1.5"
                      />
                    )}
                    {(series === "all" || series === "users") && (
                      <circle
                        cx={x}
                        cy={getY(item.users)}
                        r={isActive ? 4 : 2.3}
                        fill="var(--landing-burgundy)"
                        stroke="var(--landing-surface)"
                        strokeWidth="1.5"
                      />
                    )}
                    {showLabel ? (
                      <text
                        x={x}
                        y={height - 6}
                        textAnchor="middle"
                        fill="var(--landing-cream-muted)"
                        fontSize="9.5"
                        fontFamily="var(--font-mono)"
                      >
                        {formatDateShort(item.date)}
                      </text>
                    ) : null}
                    <rect
                      x={x - sliceW / 2}
                      y={padTop}
                      width={sliceW}
                      height={plotH + padBottom}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveIndex(index)}
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}
    </section>
  );
}
