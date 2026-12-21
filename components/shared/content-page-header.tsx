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
    <header className="mb-5 border-b border-landing-border pb-5 sm:mb-7 sm:pb-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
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
            className="mt-3 text-balance font-display text-4xl font-normal leading-[1.05] tracking-[-0.025em] text-landing-fg sm:mt-3.5 sm:text-5xl lg:text-[3.25rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            {title}
          </h1>

          <p className="mt-2.5 max-w-md text-pretty text-sm leading-relaxed text-landing-cream-muted sm:mt-3 sm:text-[15px]">
            {description}
          </p>
        </div>

        {illustration && (
          <div className="hidden w-44 shrink-0 self-end sm:block md:w-52">
            {illustration}
          </div>
        )}
      </div>
    </header>
  );
}
