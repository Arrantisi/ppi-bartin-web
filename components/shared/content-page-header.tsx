import type { ReactNode } from "react";

export function ContentPageHeader({
  eyebrow,
  title,
  description,
  action,
  illustration,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  action?: ReactNode;
  illustration?: ReactNode;
}) {
  return (
    <header className="mb-7 border-b border-landing-border pb-7">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-landing-lamp-glow"
              />
              {eyebrow}
            </span>
            {action && (
              <div className="flex shrink-0 items-center gap-2 sm:hidden">
                {action}
              </div>
            )}
          </div>

          <h1
            className="mt-3.5 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-fg sm:text-4xl lg:text-[2.65rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            {title}
          </h1>

          <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
            {description}
          </p>
        </div>

        {illustration && (
          <div className="w-44 shrink-0 self-center sm:w-52 sm:self-end">
            {illustration}
          </div>
        )}
      </div>
    </header>
  );
}
