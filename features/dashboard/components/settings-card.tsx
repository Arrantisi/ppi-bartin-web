import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type TSettingsCardProps = {
  step: string;
  eyebrow: string;
  title: string;
  icon: ReactNode;
  status?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Kartu dasar halaman pengaturan admin dengan bahasa visual panel admin. */
export function SettingsCard({
  step,
  eyebrow,
  title,
  icon,
  status,
  children,
  className,
}: TSettingsCardProps) {
  return (
    <section
      aria-labelledby={`settings-${step}-title`}
      className={cn(
        "flex h-full min-w-0 flex-col rounded-2xl border border-landing-border bg-landing-surface/70 p-5 sm:p-6",
        className,
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-landing-border pb-4">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden
            className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/60 text-landing-lamp-glow [&>svg]:size-5"
          >
            {icon}
          </span>
          <div className="min-w-0 space-y-0.5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
              {step} · {eyebrow}
            </p>
            <h2
              id={`settings-${step}-title`}
              className="font-display text-xl font-normal leading-snug tracking-[-0.015em] text-landing-fg"
            >
              {title}
            </h2>
          </div>
        </div>
        {status ? <div className="shrink-0">{status}</div> : null}
      </header>
      <div className="flex flex-1 flex-col gap-4 pt-4">{children}</div>
    </section>
  );
}

/** Pill status outline netral/aktif, selalu disertai ikon dan teks. */
export function SettingsStatusPill({
  tone = "neutral",
  children,
  className,
}: {
  tone?: "neutral" | "active";
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em]",
        tone === "active"
          ? "border-success/40 bg-landing-bg/60 text-success"
          : "border-landing-border bg-landing-bg/60 text-landing-cream-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
