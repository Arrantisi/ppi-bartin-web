"use client";

import {
  IconChevronLeft,
  IconChevronRight,
  IconPencil,
  IconTrash,
} from "@tabler/icons-react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useEffect, useMemo, useState } from "react";

import {
  MobileTableAmount,
  MobileTableCard,
  MobileTableEmpty,
  MobileTableList,
} from "@/components/shared/responsive-table-card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { TFinanceTransaction } from "@/types/finance";
import {
  formatDateForSheet,
  formatFinanceAmount,
} from "@/utils/finance-parser";

import { getFinanceColumns } from "./finance-columns";
import { FinanceArusBadge, FinanceDokumenBadge } from "./finance-tokens";
import { FinanceTransactionCard } from "./finance-transaction-card";

type TFinanceDataTableProps = {
  data: TFinanceTransaction[];
  canWrite: boolean;
  appearance?: "default" | "landing";
  onEdit: (transaction: TFinanceTransaction) => void;
  onDelete: (transaction: TFinanceTransaction) => void;
};

export function FinanceDataTable({
  data,
  canWrite,
  appearance = "default",
  onEdit,
  onDelete,
}: TFinanceDataTableProps) {
  const isLanding = appearance === "landing";
  const [detailTransaction, setDetailTransaction] =
    useState<TFinanceTransaction | null>(null);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  // Tanggal ISO bisa diurutkan leksikografis; baris terbaru jadi tie-breaker.
  const sortedData = useMemo(
    () =>
      [...data].sort(
        (a, b) => b.tanggal.localeCompare(a.tanggal) || b.rowNumber - a.rowNumber,
      ),
    [data],
  );

  const columns = useMemo(
    () => getFinanceColumns({ canWrite, appearance, onEdit, onDelete }),
    [canWrite, appearance, onEdit, onDelete],
  );

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table API belum bisa dimemoisasi React Compiler.
  const table = useReactTable({
    data: sortedData,
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const pageCount = table.getPageCount();
  const rows = table.getRowModel().rows;
  const first = sortedData.length
    ? pagination.pageIndex * pagination.pageSize + 1
    : 0;
  const last = Math.min(
    (pagination.pageIndex + 1) * pagination.pageSize,
    sortedData.length,
  );

  useEffect(() => {
    if (pageCount > 0 && pagination.pageIndex >= pageCount) {
      setPagination((current) => ({ ...current, pageIndex: 0 }));
    }
  }, [pageCount, pagination.pageIndex]);

  const closeDetail = () => setDetailTransaction(null);

  const editFromDetail = (transaction: TFinanceTransaction) => {
    closeDetail();
    onEdit(transaction);
  };

  const deleteFromDetail = (transaction: TFinanceTransaction) => {
    closeDetail();
    onDelete(transaction);
  };

  return (
    <div className="flex flex-col gap-4">
      <p
        className={cn(
          isLanding
            ? "text-xs text-landing-cream-muted"
            : "footnote text-text-secondary",
        )}
      >
        Urutan: transaksi terbaru lebih dulu · klik baris untuk melihat detail
      </p>

      {/* Mobile (< lg): 2-line structured rows with consistent right-aligned amount slot */}
      <div className="lg:hidden">
        {rows.length ? (
          <MobileTableList>
            {rows.map((row) => {
              const tx = row.original;
              const amount = formatFinanceAmount(
                tx.mataUang === "TRY" ? tx.nominalTry : tx.nominalIdr,
                tx.mataUang,
              );

              return (
                <MobileTableCard
                  key={`${tx.rowNumber}-${tx.no}`}
                  appearance={appearance}
                  interactive
                  tabIndex={0}
                  role="button"
                  aria-label={`Lihat detail transaksi ${tx.no}`}
                  onClick={() => setDetailTransaction(tx)}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setDetailTransaction(tx);
                    }
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-1">
                      <p
                        className={cn(
                          "line-clamp-2 text-sm font-medium leading-snug",
                          isLanding ? "text-landing-fg" : "text-text-primary",
                        )}
                      >
                        {tx.keterangan}
                      </p>
                      <p
                        className={cn(
                          "truncate text-xs",
                          isLanding
                            ? "text-landing-cream-muted"
                            : "text-text-secondary",
                        )}
                      >
                        <span className="font-mono tabular-nums">
                          {formatDateForSheet(tx.tanggal)}
                        </span>
                        {tx.kategori ? ` · ${tx.kategori}` : ""}
                      </p>
                    </div>

                    <MobileTableAmount
                      appearance={appearance}
                      value={amount}
                      sublabel={
                        <FinanceArusBadge
                          arusKas={tx.arusKas}
                          appearance={appearance}
                        />
                      }
                    />
                  </div>

                  {tx.tautanDokumen || canWrite ? (
                    <div
                      className={cn(
                        "mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5",
                        isLanding ? "border-landing-border" : "border-border",
                      )}
                    >
                      <div className="min-w-0 flex items-center gap-2">
                        <span
                          className={cn(
                            "font-mono text-[11px]",
                            isLanding
                              ? "text-landing-cream-muted"
                              : "text-text-disabled",
                          )}
                        >
                          #{tx.no}
                        </span>
                        {tx.tautanDokumen ? (
                          <FinanceDokumenBadge
                            url={tx.tautanDokumen}
                            transactionNo={tx.no}
                            appearance={appearance}
                          />
                        ) : null}
                      </div>

                      {canWrite ? (
                        <div className="flex items-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2.5 text-xs"
                            aria-label={`Edit transaksi ${tx.no}`}
                            onClick={(event) => {
                              event.stopPropagation();
                              onEdit(tx);
                            }}
                          >
                            <IconPencil aria-hidden className="size-3.5" />
                            Edit
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2.5 text-xs text-danger hover:text-danger"
                            aria-label={`Hapus transaksi ${tx.no}`}
                            onClick={(event) => {
                              event.stopPropagation();
                              onDelete(tx);
                            }}
                          >
                            <IconTrash aria-hidden className="size-3.5" />
                            Hapus
                          </Button>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </MobileTableCard>
              );
            })}
          </MobileTableList>
        ) : (
          <MobileTableEmpty
            appearance={appearance}
            message="Tidak ada transaksi yang cocok dengan filter."
          />
        )}
      </div>

      {/* Desktop (lg+): original full table */}
      <div
        className={cn(
          "hidden overflow-hidden rounded-2xl lg:block",
          isLanding
            ? "border-2 border-landing-border bg-landing-surface/75"
            : "border border-border",
        )}
      >
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className={cn(
                  isLanding &&
                    "border-landing-border bg-landing-bg/55 hover:bg-landing-bg/55",
                )}
              >
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={cn(
                      isLanding &&
                        "font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-landing-cream-muted",
                    )}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.length ? (
              rows.map((row) => (
                <TableRow
                  key={`${row.original.rowNumber}-${row.original.no}`}
                  tabIndex={0}
                  aria-label={`Lihat detail transaksi ${row.original.no}`}
                  className={cn(
                    "cursor-pointer focus-visible:outline-2 focus-visible:outline-ring",
                    isLanding
                      ? "border-landing-border hover:bg-landing-bg/55"
                      : "hover:bg-surface-hover",
                  )}
                  onClick={() => setDetailTransaction(row.original)}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setDetailTransaction(row.original);
                    }
                  }}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className={cn(
                    "h-24 text-center",
                    isLanding
                      ? "text-landing-cream-muted"
                      : "text-text-disabled",
                  )}
                >
                  Tidak ada transaksi yang cocok dengan filter.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p
          className={cn(
            isLanding
              ? "font-mono text-xs text-landing-cream-muted"
              : "footnote text-text-secondary",
          )}
        >
          Menampilkan {first}–{last} dari {sortedData.length} transaksi
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Halaman sebelumnya"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
            className={cn(
              isLanding &&
                "rounded-full border-landing-border bg-landing-surface/75 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface",
            )}
          >
            <IconChevronLeft aria-hidden />
          </Button>
          <span
            className={cn(
              "font-mono text-sm",
              isLanding ? "text-landing-fg" : "text-text-secondary",
            )}
          >
            {pagination.pageIndex + 1} / {Math.max(pageCount, 1)}
          </span>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Halaman berikutnya"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
            className={cn(
              isLanding &&
                "rounded-full border-landing-border bg-landing-surface/75 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface",
            )}
          >
            <IconChevronRight aria-hidden />
          </Button>
        </div>
      </div>

      <Dialog
        open={detailTransaction !== null}
        onOpenChange={(open) => {
          if (!open) closeDetail();
        }}
      >
        <DialogContent
          className={cn(
            "sm:max-w-xl",
            isLanding &&
              "border-2 border-landing-border bg-landing-surface text-landing-fg",
          )}
        >
          <DialogHeader>
            <DialogTitle
              className={cn(
                isLanding &&
                  "font-display text-xl font-normal tracking-[-0.02em] text-landing-fg",
              )}
            >
              Detail transaksi
            </DialogTitle>
            <DialogDescription
              className={cn(isLanding && "text-landing-cream-muted")}
            >
              Data dibaca dari tab BUKU BESAR KEUANGAN.
            </DialogDescription>
          </DialogHeader>
          {detailTransaction ? (
            <FinanceTransactionCard
              transaction={detailTransaction}
              canWrite={canWrite}
              appearance={appearance}
              onEdit={editFromDetail}
              onDelete={deleteFromDetail}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
