"use client";

import {
  IconArrowDownLeft,
  IconArrowUpRight,
  IconBuildingBank,
  IconCurrencyLira,
  IconExternalLink,
  IconFileInvoice,
  IconFileOff,
  IconPigMoney,
  IconWallet,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { TArusKas, TMataUang } from "@/types/finance";

const REKENING_PRESETS = [
  {
    match: /rupiah|idr/i,
    code: "IDR",
    label: "Kas Rupiah",
    Icon: IconBuildingBank,
  },
  {
    match: /lira|try/i,
    code: "TRY",
    label: "Kas Lira",
    Icon: IconCurrencyLira,
  },
  {
    match: /fundriser|fundraiser|dana/i,
    code: "DANA",
    label: "Dana Fundriser",
    Icon: IconPigMoney,
  },
] as const;

/** Ikon + kode pendek untuk kolom M. Nilai asli tetap tampil di `title`. */
function getRekeningPresentation(value: string) {
  const preset = REKENING_PRESETS.find((item) => item.match.test(value));
  if (preset) return preset;
  return {
    code: "REK.",
    label: value || "Tanpa rekening",
    Icon: IconWallet,
  };
}

export function FinanceArusBadge({
  arusKas,
  appearance = "default",
}: {
  arusKas: TArusKas;
  appearance?: "default" | "landing";
}) {
  const isLanding = appearance === "landing";
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1",
        isLanding && "border-landing-border bg-landing-bg/65",
      )}
    >
      {arusKas === "Debit" ? (
        <IconArrowDownLeft aria-hidden className="text-success" />
      ) : (
        <IconArrowUpRight aria-hidden className="text-danger" />
      )}
      <span className={isLanding ? "text-landing-fg" : "text-text-primary"}>
        {arusKas}
      </span>
    </Badge>
  );
}

export function FinanceMataUangBadge({
  mataUang,
  appearance = "default",
}: {
  mataUang: TMataUang;
  appearance?: "default" | "landing";
}) {
  const isLanding = appearance === "landing";
  return (
    <Badge
      variant="outline"
      className={cn(
        isLanding
          ? "border-landing-border bg-landing-bg/65 font-mono text-landing-fg"
          : "text-text-primary",
      )}
    >
      {mataUang}
    </Badge>
  );
}

export function FinanceRekeningToken({
  value,
  appearance = "default",
}: {
  value: string;
  appearance?: "default" | "landing";
}) {
  const { code, label, Icon } = getRekeningPresentation(value);
  const isLanding = appearance === "landing";
  return (
    <div
      className="flex min-w-0 items-center gap-2"
      title={value || undefined}
    >
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-lg border",
          isLanding
            ? "border-landing-border bg-landing-bg/75"
            : "border-border bg-surface-hover",
        )}
      >
        <Icon
          aria-hidden
          className={cn(
            "size-4",
            isLanding ? "text-landing-lamp-glow" : "text-text-secondary",
          )}
        />
      </span>
      <span className="flex min-w-0 flex-col">
        <span
          className={cn(
            "font-mono text-[0.625rem] leading-tight",
            isLanding ? "text-landing-cream-muted" : "text-text-disabled",
          )}
        >
          {code}
        </span>
        <span
          className={cn(
            "truncate",
            isLanding
              ? "text-xs font-medium text-landing-fg"
              : "footnote text-text-primary",
          )}
        >
          {label}
        </span>
      </span>
    </div>
  );
}

type TFinanceDokumenBadgeProps = {
  url: string;
  transactionNo: number;
  appearance?: "default" | "landing";
};

export function FinanceDokumenBadge({
  url,
  transactionNo,
  appearance = "default",
}: TFinanceDokumenBadgeProps) {
  const isLanding = appearance === "landing";

  if (!url) {
    return (
      <Badge
        variant="outline"
        className={cn(
          "gap-1",
          isLanding
            ? "border-landing-border bg-landing-bg/45 text-landing-cream-muted"
            : "text-text-disabled",
        )}
      >
        <IconFileOff aria-hidden />
        <span>Tanpa nota</span>
      </Badge>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buka dokumen transaksi ${transactionNo}`}
      className="rounded-3xl focus-visible:outline-2 focus-visible:outline-ring"
      onClick={(event) => event.stopPropagation()}
    >
      <Badge
        variant="outline"
        className={cn(
          "gap-1",
          isLanding
            ? "border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/30 hover:bg-landing-surface"
            : "text-text-primary hover:bg-surface-hover",
        )}
      >
        <IconFileInvoice
          aria-hidden
          className={
            isLanding ? "text-landing-lamp-glow" : "text-text-secondary"
          }
        />
        <span>Ada nota</span>
        <IconExternalLink aria-hidden />
      </Badge>
    </a>
  );
}
