"use client";

import { IconArrowUpRight, IconPlus, IconTable } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type TFinanceEmptyStateProps = {
  canWrite: boolean;
  sheetUrl?: string;
  appearance?: "default" | "landing";
  onAdd: () => void;
};

export function FinanceEmptyState({
  canWrite,
  sheetUrl,
  appearance = "default",
  onAdd,
}: TFinanceEmptyStateProps) {
  const isLanding = appearance === "landing";

  if (canWrite) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-3 rounded-2xl px-6 py-16 text-center",
          isLanding
            ? "border border-landing-border bg-landing-surface/65"
            : "border border-border",
        )}
      >
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-2xl",
            isLanding &&
              "border border-landing-border bg-landing-bg/75 text-landing-lamp-glow",
          )}
        >
          <IconTable
            aria-hidden
            className={cn(
              isLanding ? "size-6" : "size-8 text-text-disabled",
            )}
          />
        </span>
        <p
          className={cn(
            isLanding
              ? "font-display text-lg font-medium text-landing-fg"
              : "body text-text-disabled",
          )}
        >
          Belum ada transaksi
        </p>
        <p
          className={cn(
            isLanding
              ? "max-w-sm text-xs leading-relaxed text-landing-cream-muted sm:text-sm"
              : "footnote text-text-secondary",
          )}
        >
          Tambahkan transaksi pertama untuk mulai mencatat arus kas.
        </p>
        <Button
          onClick={onAdd}
          className={cn(
            isLanding &&
              "mt-1 h-10 rounded-full border-landing-burgundy bg-landing-burgundy px-5 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover sm:h-10 sm:text-sm",
          )}
        >
          <IconPlus aria-hidden />
          Tambah transaksi pertama
        </Button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-2xl px-6 py-16 text-center",
        isLanding
          ? "border border-landing-border bg-landing-surface/65"
          : "border border-border",
      )}
    >
      <span
        className={cn(
          "flex size-12 items-center justify-center rounded-2xl",
          isLanding &&
            "border border-landing-border bg-landing-bg/75 text-landing-lamp-glow",
        )}
      >
        <IconTable
          aria-hidden
          className={cn(
            isLanding ? "size-6" : "size-8 text-text-disabled",
          )}
        />
      </span>
      <p
        className={cn(
          isLanding
            ? "font-display text-lg font-medium text-landing-fg"
            : "body text-text-disabled",
        )}
      >
        Belum ada transaksi
      </p>
      <p
        className={cn(
          isLanding
            ? "max-w-sm text-xs leading-relaxed text-landing-cream-muted sm:text-sm"
            : "footnote text-text-secondary",
        )}
      >
        Laporan belum tersedia di dashboard. Cek langsung di Google Sheets.
      </p>
      {sheetUrl && (
        <Button
          render={
            <a href={sheetUrl} target="_blank" rel="noopener noreferrer" />
          }
          variant="outline"
          className={cn(
            isLanding &&
              "mt-1 h-10 rounded-full border-landing-border bg-landing-bg/70 px-5 text-xs font-medium text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface sm:h-10 sm:text-sm",
          )}
        >
          Buka Google Sheets
          <IconArrowUpRight aria-hidden className="size-4" />
        </Button>
      )}
    </div>
  );
}
