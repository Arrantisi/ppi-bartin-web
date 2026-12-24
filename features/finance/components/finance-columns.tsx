"use client";

import { IconPencil, IconTrash } from "@tabler/icons-react";
import type { ColumnDef } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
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

type TFinanceColumnOptions = {
  canWrite: boolean;
  appearance?: "default" | "landing";
  onEdit: (transaction: TFinanceTransaction) => void;
  onDelete: (transaction: TFinanceTransaction) => void;
};

export function getFinanceColumns({
  canWrite,
  appearance = "default",
  onEdit,
  onDelete,
}: TFinanceColumnOptions): ColumnDef<TFinanceTransaction>[] {
  const isLanding = appearance === "landing";

  return [
    {
      accessorKey: "no",
      header: "No",
      cell: ({ row }) => (
        <span
          className={
            isLanding
              ? "font-mono text-xs text-landing-cream-muted"
              : "font-mono text-text-secondary"
          }
        >
          {row.original.no}
        </span>
      ),
    },
    {
      accessorKey: "tanggal",
      header: "Tanggal",
      cell: ({ row }) => (
        <span
          className={
            isLanding
              ? "font-mono text-xs whitespace-nowrap text-landing-fg-soft"
              : "font-mono whitespace-nowrap"
          }
        >
          {formatDateForSheet(row.original.tanggal)}
        </span>
      ),
    },
    {
      accessorKey: "keterangan",
      header: "Keterangan",
      cell: ({ row }) => (
        <div className="max-w-xs">
          <p
            className={
              isLanding
                ? "truncate text-sm font-medium text-landing-fg"
                : "body truncate text-text-primary"
            }
          >
            {row.original.keterangan}
          </p>
          <p
            className={
              isLanding
                ? "truncate text-xs text-landing-cream-muted"
                : "footnote truncate text-text-secondary"
            }
          >
            {row.original.bulanPelaporan} · {row.original.kategori}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "arusKas",
      header: "Arus",
      cell: ({ row }) => (
        <FinanceArusBadge
          arusKas={row.original.arusKas}
          appearance={appearance}
        />
      ),
    },
    {
      accessorKey: "mataUang",
      header: "MU",
      cell: ({ row }) => (
        <FinanceMataUangBadge
          mataUang={row.original.mataUang}
          appearance={appearance}
        />
      ),
    },
    {
      id: "nominal",
      header: "Nominal",
      cell: ({ row }) => (
        <span
          className={
            isLanding
              ? "font-mono text-sm font-medium whitespace-nowrap text-landing-fg"
              : "font-mono whitespace-nowrap text-text-primary"
          }
        >
          {formatFinanceAmount(
            row.original.mataUang === "TRY"
              ? row.original.nominalTry
              : row.original.nominalIdr,
            row.original.mataUang,
          )}
        </span>
      ),
    },
    {
      accessorKey: "rekeningPenampung",
      header: "Rekening",
      cell: ({ row }) => (
        <FinanceRekeningToken
          value={row.original.rekeningPenampung}
          appearance={appearance}
        />
      ),
    },
    {
      id: "dokumen",
      header: "Dokumen",
      cell: ({ row }) => (
        <FinanceDokumenBadge
          url={row.original.tautanDokumen}
          transactionNo={row.original.no}
          appearance={appearance}
        />
      ),
    },
    ...(canWrite
      ? [
          {
            id: "actions",
            header: "Aksi",
            cell: ({ row }: { row: { original: TFinanceTransaction } }) => (
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Edit transaksi ${row.original.no}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    onEdit(row.original);
                  }}
                >
                  <IconPencil aria-hidden />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Hapus transaksi ${row.original.no}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    onDelete(row.original);
                  }}
                >
                  <IconTrash aria-hidden className="text-danger" />
                </Button>
              </div>
            ),
          } satisfies ColumnDef<TFinanceTransaction>,
        ]
      : []),
  ];
}
