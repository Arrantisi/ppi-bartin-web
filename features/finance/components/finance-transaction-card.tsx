"use client";

import { IconPencil, IconTrash } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { TFinanceTransaction } from "@/types/finance";
import {
  formatDateForSheet,
  formatFinanceAmount,
} from "@/utils/finance-parser";

import {
  FinanceArusBadge,
  FinanceDokumenBadge,
  FinanceMataUangBadge,
  FinanceRekeningToken,
} from "./finance-tokens";

type TFinanceTransactionCardProps = {
  transaction: TFinanceTransaction;
  canWrite: boolean;
  appearance?: "default" | "landing";
  onEdit: (transaction: TFinanceTransaction) => void;
  onDelete: (transaction: TFinanceTransaction) => void;
};

/** Satu transaksi Buku Besar dalam tampilan kartu. */
export function FinanceTransactionCard({
  transaction,
  canWrite,
  appearance = "default",
  onEdit,
  onDelete,
}: TFinanceTransactionCardProps) {
  const isLanding = appearance === "landing";
  const amount = formatFinanceAmount(
    transaction.mataUang === "TRY"
      ? transaction.nominalTry
      : transaction.nominalIdr,
    transaction.mataUang,
  );
  const counterparty = transaction.penerima
    ? `Kepada ${transaction.penerima}`
    : transaction.pengirim
      ? `Dari ${transaction.pengirim}`
      : "";

  return (
    <article
      className={cn(
        "rounded-2xl p-4 transition-colors",
        isLanding
          ? "border-2 border-landing-border bg-landing-bg/70"
          : "border border-border bg-surface hover:bg-surface-hover",
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "font-mono text-[0.6875rem]",
              isLanding ? "text-landing-lamp-glow" : "text-text-disabled",
            )}
          >
            #{transaction.no}
          </span>
          <time
            dateTime={transaction.tanggal}
            className={cn(
              "font-mono",
              isLanding
                ? "text-xs text-landing-cream-muted"
                : "footnote text-text-secondary",
            )}
          >
            {formatDateForSheet(transaction.tanggal)}
          </time>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FinanceArusBadge
            arusKas={transaction.arusKas}
            appearance={appearance}
          />
          <FinanceMataUangBadge
            mataUang={transaction.mataUang}
            appearance={appearance}
          />
        </div>
      </header>

      <h3
        className={cn(
          "mt-3",
          isLanding
            ? "font-display text-lg font-medium leading-snug text-landing-fg"
            : "subheadline text-text-primary",
        )}
      >
        {transaction.keterangan}
      </h3>
      <p
        className={cn(
          isLanding
            ? "mt-1 text-xs text-landing-cream-muted"
            : "footnote text-text-secondary",
        )}
      >
        {transaction.bulanPelaporan} · {transaction.kategori}
      </p>
      <p
        className={cn(
          isLanding
            ? "text-xs text-landing-cream-muted"
            : "footnote text-text-secondary",
        )}
      >
        {transaction.metodeTransaksi} · {transaction.penanggungJawab}
      </p>
      {counterparty ? (
        <p
          className={cn(
            "truncate",
            isLanding
              ? "mt-0.5 text-xs text-landing-cream-muted"
              : "footnote text-text-disabled",
          )}
        >
          {counterparty}
        </p>
      ) : null}

      <p
        className={cn(
          "mt-3 font-mono",
          isLanding
            ? "text-lg font-semibold text-landing-fg"
            : "text-text-primary",
        )}
      >
        {amount}
      </p>

      <div
        className={cn(
          "mt-4 grid gap-3 border-t pt-4 sm:grid-cols-2",
          isLanding ? "border-landing-border" : "border-border",
        )}
      >
        <div className="min-w-0">
          <p
            className={cn(
              "mb-1",
              isLanding
                ? "font-mono text-[10px] uppercase tracking-[0.12em] text-landing-cream-muted"
                : "footnote text-text-disabled",
            )}
          >
            Rekening
          </p>
          <FinanceRekeningToken
            value={transaction.rekeningPenampung}
            appearance={appearance}
          />
        </div>
        <div className="min-w-0">
          <p
            className={cn(
              "mb-1",
              isLanding
                ? "font-mono text-[10px] uppercase tracking-[0.12em] text-landing-cream-muted"
                : "footnote text-text-disabled",
            )}
          >
            Dokumen
          </p>
          <FinanceDokumenBadge
            url={transaction.tautanDokumen}
            transactionNo={transaction.no}
            appearance={appearance}
          />
        </div>
      </div>

      {canWrite ? (
        <footer className="mt-4 flex justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(transaction)}
            className={cn(
              isLanding &&
                "rounded-full border-landing-border bg-landing-surface text-landing-fg hover:border-landing-fg/25",
            )}
          >
            <IconPencil aria-hidden />
            Edit
          </Button>
          <Button
            variant="destructive-outline"
            size="sm"
            onClick={() => onDelete(transaction)}
            className={cn(isLanding && "rounded-full")}
          >
            <IconTrash aria-hidden />
            Hapus
          </Button>
        </footer>
      ) : null}
    </article>
  );
}
