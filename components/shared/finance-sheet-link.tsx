"use client";

import { IconArrowUpRight, IconExternalLink } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const defaultClassName = "mt-8 h-12 rounded-xl px-6 font-semibold";

export function FinanceSheetLink({
  href,
  className,
  appearance = "default",
}: {
  href?: string;
  className?: string;
  appearance?: "default" | "landing";
}) {
  const isLanding = appearance === "landing";
  const resolvedDefaultClass = className ?? defaultClassName;

  if (!href) {
    return (
      <Button
        className={cn(
          isLanding
            ? "h-10 rounded-full border-landing-border bg-landing-surface/75 px-4 text-xs font-medium text-landing-cream-muted sm:h-10"
            : resolvedDefaultClass,
          isLanding && className,
        )}
        disabled
      >
        Menunggu Peluncuran
      </Button>
    );
  }

  if (isLanding) {
    return (
      <Button
        render={
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Lihat Laporan Keuangan (buka di tab baru)"
          />
        }
        className={cn(
          "group h-10 shrink-0 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-10 sm:text-sm",
          className,
        )}
      >
        Lihat Laporan Keuangan
        <span className="ml-1 flex size-7 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
          <IconArrowUpRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </Button>
    );
  }

  return (
    <Button
      render={
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Lihat Laporan Keuangan (buka di tab baru)"
        />
      }
      className={resolvedDefaultClass}
    >
      Lihat Laporan Keuangan
      <IconExternalLink aria-hidden />
    </Button>
  );
}
