import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";

import type { TAdminCapacityItem } from "@/types/admin-dashboard";
import { formatDateShort } from "@/utils/admin-dashboard";

type TAdminCapacityListProps = {
  items: TAdminCapacityItem[];
};

function RadialGauge({ percent }: { percent: number }) {
  const clamped = Math.max(0, Math.min(100, percent));
  const r = 17;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference - (clamped / 100) * circumference;
  const strokeColor =
    clamped >= 85
      ? "var(--warning)"
      : clamped >= 50
        ? "var(--landing-burgundy)"
        : "var(--landing-lamp-glow)";

  return (
    <div className="relative flex size-11 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 42 42"
        aria-hidden="true"
        className="size-11 -rotate-90"
      >
        <circle
          cx="21"
          cy="21"
          r={r}
          fill="none"
          stroke="var(--landing-border)"
          strokeWidth="3.5"
        />
        <circle
          cx="21"
          cy="21"
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <span className="absolute font-mono text-[10px] font-semibold text-landing-fg">
        {clamped}%
      </span>
    </div>
  );
}

export function AdminCapacityList({ items }: TAdminCapacityListProps) {
  return (
    <section
      aria-label="Okupansi acara"
      className="flex h-full min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-landing-border bg-landing-surface/70 p-5"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-normal tracking-[-0.015em] text-landing-fg">
              Okupansi Kuota Acara
            </h2>
            <p className="text-xs text-landing-cream-muted">
              Tingkat keterisian pendaftar pada acara teratas
            </p>
          </div>
          <Link
            href="/dashboard/events"
            className="group inline-flex shrink-0 items-center gap-1 text-xs font-medium text-landing-cream-muted underline decoration-landing-border underline-offset-4 transition-colors hover:text-landing-fg"
          >
            Kelola
            <IconArrowUpRight
              aria-hidden
              className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {items.length === 0 ? (
          <p className="py-12 text-center text-sm text-landing-cream-muted">
            Belum ada acara aktif untuk diukur okupansinya.
          </p>
        ) : (
          <ul className="divide-y divide-landing-border">
            {items.map((event) => (
              <li
                key={event.id}
                className="flex items-center gap-3.5 py-3 first:pt-0 last:pb-0"
              >
                <RadialGauge percent={event.percent} />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="truncate text-sm font-medium text-landing-fg">
                    {event.title}
                  </p>
                  <p className="font-mono text-[11px] text-landing-cream-muted">
                    {formatDateShort(event.date)}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono text-sm font-semibold text-landing-fg">
                    {event.joined}
                    <span className="font-normal text-landing-cream-muted">
                      /{event.capacity}
                    </span>
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-landing-cream-muted">
                    peserta
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
