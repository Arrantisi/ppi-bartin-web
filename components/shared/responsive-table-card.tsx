"use client";

import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type TTableAppearance = "default" | "landing";

type TMobileTableListProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

/** Container vertikal untuk daftar baris tabel di tampilan mobile. */
export function MobileTableList({
  className,
  children,
  ...props
}: TMobileTableListProps) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)} {...props}>
      {children}
    </div>
  );
}

type TMobileTableCardProps = HTMLAttributes<HTMLElement> & {
  appearance?: TTableAppearance;
  interactive?: boolean;
  children: ReactNode;
};

/** Kartu satu baris data untuk tampilan mobile (tanpa shadow statis). */
export function MobileTableCard({
  appearance = "default",
  interactive = false,
  className,
  children,
  ...props
}: TMobileTableCardProps) {
  const isLanding = appearance === "landing";

  return (
    <article
      className={cn(
        "min-w-0 rounded-xl p-3.5 transition-colors",
        isLanding
          ? "border-2 border-landing-border bg-landing-surface/75"
          : "border border-border bg-card",
        interactive &&
          (isLanding
            ? "cursor-pointer hover:bg-landing-bg/55 focus-visible:outline-2 focus-visible:outline-ring"
            : "cursor-pointer hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-ring"),
        className,
      )}
      {...props}
    >
      {children}
    </article>
  );
}

type TMobileTableAmountProps = {
  value: ReactNode;
  sublabel?: ReactNode;
  appearance?: TTableAppearance;
  className?: string;
};

/** Satu slot konsisten rata kanan untuk nominal / angka utama. */
export function MobileTableAmount({
  value,
  sublabel,
  appearance = "default",
  className,
}: TMobileTableAmountProps) {
  const isLanding = appearance === "landing";

  return (
    <div className={cn("shrink-0 text-right", className)}>
      <p
        className={cn(
          "font-mono text-sm font-semibold tabular-nums whitespace-nowrap",
          isLanding ? "text-landing-fg" : "text-text-primary",
        )}
      >
        {value}
      </p>
      {sublabel ? (
        <div
          className={cn(
            "mt-0.5 flex justify-end",
            isLanding ? "text-xs text-landing-cream-muted" : "footnote",
          )}
        >
          {sublabel}
        </div>
      ) : null}
    </div>
  );
}

type TMobileTableMetaItemProps = {
  label: string;
  value: ReactNode;
  mono?: boolean;
  align?: "left" | "right";
  appearance?: TTableAppearance;
  className?: string;
};

/** Pasangan label eksplisit + nilai agar angka atau status tidak ambigu. */
export function MobileTableMetaItem({
  label,
  value,
  mono = false,
  align = "left",
  appearance = "default",
  className,
}: TMobileTableMetaItemProps) {
  const isLanding = appearance === "landing";

  return (
    <div
      className={cn(
        "min-w-0",
        align === "right" && "text-right",
        className,
      )}
    >
      <p
        className={cn(
          "text-[11px] leading-tight",
          isLanding
            ? "font-mono uppercase tracking-[0.06em] text-landing-cream-muted"
            : "text-text-disabled",
        )}
      >
        {label}
      </p>
      <div
        className={cn(
          "mt-0.5 text-xs leading-snug",
          mono && "font-mono tabular-nums",
          isLanding ? "text-landing-fg" : "text-text-primary",
        )}
      >
        {value}
      </div>
    </div>
  );
}

type TMobileTableEmptyProps = {
  message: string;
  action?: ReactNode;
  appearance?: TTableAppearance;
};

/** Empty state mobile yang selaras dengan design guideline. */
export function MobileTableEmpty({
  message,
  action,
  appearance = "default",
}: TMobileTableEmptyProps) {
  const isLanding = appearance === "landing";

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-xl px-4 py-10 text-center",
        isLanding
          ? "border-2 border-landing-border bg-landing-surface/65 text-sm text-landing-cream-muted"
          : "border border-border bg-card text-text-disabled",
      )}
    >
      <p className={cn(isLanding ? "text-sm" : "body text-text-disabled")}>
        {message}
      </p>
      {action}
    </div>
  );
}
