import type { ReactNode } from "react";
import Link from "next/link";
import { IconArrowLeft, IconInfoCircle } from "@tabler/icons-react";
import { DecorIcon } from "@/components/efferd/decor-icon";

export function ContentFormShell({
  eyebrow,
  title,
  description,
  backHref,
  tips,
  appearance = "default",
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  backHref: string;
  tips?: string[];
  appearance?: "default" | "landing";
  children: ReactNode;
}) {
  if (appearance === "landing") {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,268px)_minmax(0,1fr)] lg:gap-10">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 text-xs font-medium text-landing-cream-muted transition-colors hover:border-landing-fg/25 hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
          >
            <IconArrowLeft className="size-3.5" aria-hidden />
            Kembali
          </Link>

          <div className="mt-4 space-y-2">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-landing-lamp-glow">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-landing-lamp-glow"
              />
              {eyebrow}
            </p>
            <h1
              className="font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-landing-fg"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              {title}
            </h1>
            <p className="text-sm leading-relaxed text-landing-cream-muted">
              {description}
            </p>
          </div>

          {tips && tips.length > 0 && (
            <div className="mt-6 rounded-2xl border-2 border-landing-border bg-landing-surface/80 p-4">
              <div className="flex items-center gap-2 text-landing-fg">
                <IconInfoCircle
                  className="size-4 text-landing-lamp-glow"
                  aria-hidden
                />
                <p className="text-xs font-semibold uppercase tracking-wider">
                  Tips
                </p>
              </div>
              <ul className="mt-3 space-y-2">
                {tips.map((tip) => (
                  <li
                    key={tip}
                    className="flex gap-2 text-xs leading-relaxed text-landing-cream-muted"
                  >
                    <span
                      aria-hidden
                      className="mt-1.5 size-1 shrink-0 rounded-full bg-landing-lamp-glow"
                    />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        <div className="relative min-w-0 border-2 border-landing-border bg-landing-surface/85 p-5 md:p-8">
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="top-left"
          />
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="top-right"
          />
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="bottom-left"
          />
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="bottom-right"
          />
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-10">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 rounded-full text-[0.8125rem] text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-ring"
        >
          <IconArrowLeft className="size-4" aria-hidden />
          Kembali
        </Link>

        <div className="mt-4 space-y-2">
          <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-accent">
            {eyebrow}
          </p>
          <h1 className="title-satu text-text-primary">{title}</h1>
          <p className="body text-text-secondary">{description}</p>
        </div>

        {tips && tips.length > 0 && (
          <div className="mt-6 rounded-2xl border border-border bg-surface p-4">
            <div className="flex items-center gap-2 text-text-primary">
              <IconInfoCircle className="size-4 text-accent" aria-hidden />
              <p className="body font-medium">Tips</p>
            </div>
            <ul className="mt-3 space-y-2">
              {tips.map((tip) => (
                <li
                  key={tip}
                  className="footnote flex gap-2 text-text-secondary"
                >
                  <span
                    aria-hidden
                    className="mt-1.5 size-1 shrink-0 rounded-full bg-text-disabled"
                  />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      <div className="min-w-0 rounded-3xl border border-border bg-surface p-5 md:p-8">
        {children}
      </div>
    </div>
  );
}
