import type { ReactNode } from "react";

type TFinanceReportSectionProps = {
  /** Anchor untuk submenu sidebar, mis. #wajib-kas. */
  id: string;
  number: string;
  title: string;
  description?: string;
  appearance?: "default" | "landing";
  children: ReactNode;
};

/** Pembagi blok laporan bernomor A/B/C/D mengikuti konvensi sheet bendahara. */
export function FinanceReportSection({
  id,
  number,
  title,
  description,
  appearance = "default",
  children,
}: TFinanceReportSectionProps) {
  if (appearance === "landing") {
    return (
      <section id={id} aria-label={title} className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2 border-b border-landing-border pb-3">
          <h2 className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span
              aria-hidden
              className="font-mono text-xs font-medium text-landing-cream-muted"
            >
              {number}.
            </span>
            <span
              className="font-display text-xl font-normal tracking-[-0.02em] text-landing-fg sm:text-2xl"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              {title}
            </span>
            {description ? (
              <span className="text-xs text-landing-cream-muted sm:text-sm">
                {description}
              </span>
            ) : null}
          </h2>
        </div>
        {children}
      </section>
    );
  }

  return (
    <section id={id} aria-label={title} className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2 border-b border-border pb-2">
        <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span aria-hidden className="font-mono text-text-disabled">
            {number}.
          </span>
          <span className="title-tiga text-text-primary">{title}</span>
          {description ? (
            <span className="footnote text-text-secondary">{description}</span>
          ) : null}
        </h2>
      </div>
      {children}
    </section>
  );
}
