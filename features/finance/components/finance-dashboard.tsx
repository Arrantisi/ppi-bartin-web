"use client";

import {
  IconAlertCircle,
  IconInfoCircle,
  IconRefresh,
} from "@tabler/icons-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { FinanceSheetLink } from "@/components/shared/finance-sheet-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FinanceSkeleton } from "@/components/skeletons/finance-skeleton";
import { useCurrentUserRole } from "@/hooks/use-current-role";
import {
  useCreateFinanceTransaction,
  useDeleteFinanceTransaction,
  useFinance,
  useRefreshFinance,
  useUpdateFinanceTransaction,
} from "@/hooks/use-finance";
import { cn } from "@/lib/utils";
import type {
  TCreateFinanceTransaction,
  TUpdateFinanceTransaction,
} from "@/schemas/finance";
import type { TFinanceTransaction } from "@/types/finance";

import { FinanceActionDialog } from "./finance-action-dialog";
import { FinanceBudgetTable } from "./finance-budget-table";
import { FinanceDataTable } from "./finance-data-table";
import { FinanceDeleteDialog } from "./finance-delete-dialog";
import { FinanceEmptyState } from "./finance-empty-state";
import { FinanceFundCards } from "./finance-fund-cards";
import { FinancePortalVector } from "./finance-portal-vector";
import { FinanceReportSection } from "./finance-report-section";
import { FinanceSummaryCards } from "./finance-summary-cards";
import { FinanceToolbar, type TFinanceFilters } from "./finance-toolbar";
import { FinanceWajibKas } from "./finance-wajib-kas";

const EMPTY_FILTERS: TFinanceFilters = {
  search: "",
  kategori: "",
  arusKas: "",
  mataUang: "",
};

const EMPTY_TOTALS = {
  pemasukanIdr: 0,
  pengeluaranIdr: 0,
  saldoIdr: 0,
  pemasukanTry: 0,
  pengeluaranTry: 0,
  saldoTry: 0,
};

type TActionState = {
  open: boolean;
  mode: "create" | "edit";
  transaction: TFinanceTransaction | null;
};

const CLOSED_ACTION: TActionState = {
  open: false,
  mode: "create",
  transaction: null,
};

type TFinanceTab = "ringkasan" | "anggaran" | "buku-besar" | "wajib-kas";

const TAB_HASH: Record<TFinanceTab, string> = {
  ringkasan: "#laporan-dasar",
  anggaran: "#penyerapan-anggaran",
  "buku-besar": "#buku-besar",
  "wajib-kas": "#wajib-kas",
};

const HASH_TAB = Object.fromEntries(
  Object.entries(TAB_HASH).map(([tab, hash]) => [hash, tab as TFinanceTab]),
) as Record<string, TFinanceTab>;

export function FinanceDashboard({
  sheetUrl,
  navigation = "tabs",
  appearance = "default",
}: {
  sheetUrl?: string;
  navigation?: "tabs" | "sections";
  appearance?: "default" | "landing";
}) {
  const isLanding = appearance === "landing";
  const financeQuery = useFinance();
  const refreshMutation = useRefreshFinance();
  const roleQuery = useCurrentUserRole();
  const createMutation = useCreateFinanceTransaction();
  const updateMutation = useUpdateFinanceTransaction();
  const deleteMutation = useDeleteFinanceTransaction();
  const isRefreshing = financeQuery.isFetching || refreshMutation.isPending;

  const [filters, setFilters] = useState<TFinanceFilters>(EMPTY_FILTERS);
  const [action, setAction] = useState<TActionState>(CLOSED_ACTION);
  const [deleteTarget, setDeleteTarget] = useState<TFinanceTransaction | null>(
    null,
  );
  const [activeTab, setActiveTab] = useState<TFinanceTab>("ringkasan");

  const isDemo = financeQuery.data?.kpiSource === "dummy";
  const isInitialLoading = financeQuery.isPending && !financeQuery.data;

  // Home: hash memilih tab. Dashboard: hash submenu sidebar menggulir ke blok.
  // `isInitialLoading` ikut jadi dependency agar anchor tetap bekerja bila hash
  // diklik sebelum data Sheets selesai dimuat.
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (navigation === "tabs") {
        const tab = HASH_TAB[hash];
        if (tab) setActiveTab(tab);
        return;
      }
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({
          block: "start",
        });
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [navigation, isInitialLoading]);

  useEffect(() => {
    if (navigation !== "tabs") return;
    const hash = window.location.hash;
    if (!hash || HASH_TAB[hash] !== activeTab) return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
  }, [activeTab, navigation]);

  const handleTabChange = useCallback((value: string) => {
    const tab = value in TAB_HASH ? (value as TFinanceTab) : "ringkasan";
    setActiveTab(tab);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}${TAB_HASH[tab]}`,
    );
  }, []);

  const report = financeQuery.data?.report ?? null;
  const canWrite =
    !isDemo && (roleQuery.data === "BENDAHARA" || roleQuery.data === "ADMIN");
  const transactions = useMemo(
    () => financeQuery.data?.transactions ?? [],
    [financeQuery.data],
  );

  const filteredTransactions = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    return transactions.filter((transaction) => {
      if (filters.kategori && transaction.kategori !== filters.kategori) {
        return false;
      }
      if (filters.arusKas && transaction.arusKas !== filters.arusKas) {
        return false;
      }
      if (filters.mataUang && transaction.mataUang !== filters.mataUang) {
        return false;
      }
      if (!search) return true;

      return [
        transaction.keterangan,
        transaction.kategori,
        transaction.penanggungJawab,
        transaction.rekeningPenampung,
        transaction.penerima,
        transaction.pengirim,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search);
    });
  }, [filters, transactions]);

  const suggestions = useMemo(() => {
    // Sheet asli memiliki transaksi tanpa kategori; Select tidak boleh menerima value="".
    const unique = (values: string[]) =>
      Array.from(
        new Set(values.map((value) => value.trim()).filter(Boolean)),
      ).sort();
    return {
      categories: unique(transactions.map((item) => item.kategori)),
      penanggungJawab: unique(transactions.map((item) => item.penanggungJawab)),
      rekeningPenampung: unique(
        transactions.map((item) => item.rekeningPenampung),
      ),
    };
  }, [transactions]);

  const handleEdit = useCallback((transaction: TFinanceTransaction) => {
    setAction({ open: true, mode: "edit", transaction });
  }, []);

  const handleAdd = useCallback(() => {
    setAction({ open: true, mode: "create", transaction: null });
  }, []);

  const handleSubmit = useCallback(
    async (values: TCreateFinanceTransaction | TUpdateFinanceTransaction) => {
      if (action.mode === "edit" && action.transaction) {
        return updateMutation.mutateAsync(values as TUpdateFinanceTransaction);
      }
      return createMutation.mutateAsync(values as TCreateFinanceTransaction);
    },
    [action.mode, action.transaction, createMutation, updateMutation],
  );

  const handleRefresh = useCallback(() => {
    refreshMutation.mutate(undefined, {
      onError: () => {
        toast.error("Gagal memuat ulang data keuangan");
      },
    });
  }, [refreshMutation]);

  const handleDeleteConfirm = useCallback(async () => {
    if (!deleteTarget) return;

    const result = await deleteMutation.mutateAsync({
      rowNumber: deleteTarget.rowNumber,
    });
    if (!result.success) {
      toast.error(result.error);
      return;
    }

    toast.success(result.message ?? "Nilai transaksi dikosongkan");
    setDeleteTarget(null);
  }, [deleteMutation, deleteTarget]);

  // Satu definisi blok dipakai dua mode: tab di /home, section di /dashboard.
  const sections = [
    {
      value: "ringkasan" as const,
      label: "Ringkasan",
      id: "laporan-dasar",
      number: "A",
      title: "Laporan Dasar",
      description: "Saldo dana dan arus kas per mata uang",
      content: (
        <>
          {report ? (
            <FinanceFundCards
              funds={report.funds}
              legend={report.legend}
              appearance={appearance}
            />
          ) : (
            <p
              className={
                isLanding
                  ? "text-xs text-landing-cream-muted sm:text-sm"
                  : "footnote text-text-secondary"
              }
            >
              Ringkasan dana belum tersedia dari tab DASHBOARD; arus kas di
              bawah dihitung dari buku besar.
            </p>
          )}
          <FinanceSummaryCards
            totals={financeQuery.data?.totals ?? EMPTY_TOTALS}
            appearance={appearance}
          />
        </>
      ),
    },
    {
      value: "anggaran" as const,
      label: "Anggaran",
      id: "penyerapan-anggaran",
      number: "B",
      title: "Laporan Penyerapan Anggaran",
      description: "Pagu, realisasi, dan sisa anggaran per lembaga",
      content:
        report && report.budget.length > 0 ? (
          <FinanceBudgetTable items={report.budget} appearance={appearance} />
        ) : (
          <p
            className={
              isLanding
                ? "text-xs text-landing-cream-muted sm:text-sm"
                : "footnote text-text-secondary"
            }
          >
            Data penyerapan anggaran belum tersedia di tab DASHBOARD.
          </p>
        ),
    },
    {
      value: "buku-besar" as const,
      label: "Buku Besar",
      id: "buku-besar",
      number: "C",
      title: "Buku Besar Keuangan",
      description: "Riwayat transaksi dari sheet bendahara",
      content: (
        <>
          <FinanceToolbar
            filters={filters}
            onFiltersChange={setFilters}
            categories={suggestions.categories}
            canWrite={canWrite}
            canRefresh={!isDemo}
            isFetching={isRefreshing}
            appearance={appearance}
            onRefresh={handleRefresh}
            onAdd={handleAdd}
          />

          {transactions.length === 0 ? (
            <FinanceEmptyState
              canWrite={canWrite}
              sheetUrl={sheetUrl}
              appearance={appearance}
              onAdd={handleAdd}
            />
          ) : (
            <FinanceDataTable
              data={filteredTransactions}
              canWrite={canWrite}
              appearance={appearance}
              onEdit={handleEdit}
              onDelete={setDeleteTarget}
            />
          )}
        </>
      ),
    },
    {
      value: "wajib-kas" as const,
      label: "Wajib Kas",
      id: "wajib-kas",
      number: "D",
      title: "Wajib Kas PPI Bartın",
      description: "Siapa yang sudah dan belum membayar kas per bulan",
      content: (
        <FinanceWajibKas
          report={financeQuery.data?.wajibKas ?? null}
          appearance={appearance}
        />
      ),
    },
  ];

  const renderSection = (section: (typeof sections)[number]) => (
    <FinanceReportSection
      key={section.id}
      id={section.id}
      number={section.number}
      title={section.title}
      description={section.description}
      appearance={appearance}
    >
      {section.content}
    </FinanceReportSection>
  );

  return (
    <div className="space-y-6">
      {isLanding ? (
        <header className="border-b border-landing-border pb-5 md:pb-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
                  Keuangan · PPI Bartın
                </p>
                {!isDemo && isRefreshing && !isInitialLoading && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-landing-lamp-glow">
                    · Memperbarui…
                  </span>
                )}
                {isDemo && (
                  <Badge
                    variant="outline"
                    className="border-landing-border bg-landing-surface/70 font-mono text-[10px] uppercase tracking-[0.1em] text-warning"
                  >
                    Data contoh
                  </Badge>
                )}
              </div>

              <h1
                className="text-balance font-display text-4xl font-normal leading-[1.05] tracking-[-0.025em] text-landing-fg sm:text-5xl lg:text-[3.25rem]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
              >
                {report?.title ?? "Keuangan PPI Bartın"}
              </h1>

              <div className="space-y-1 text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
                {report?.department || report?.period ? (
                  <p>
                    {[report?.department, report?.period]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                ) : null}
                <p className="font-mono text-[11px] text-landing-cream-muted/85">
                  Sumber DKE Google Sheets
                  {financeQuery.data
                    ? ` · diperbarui ${new Date(
                        financeQuery.data.updatedAt,
                      ).toLocaleString("id-ID", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}`
                    : ""}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1.5">
                <FinanceSheetLink href={sheetUrl} appearance="landing" />
                {!isDemo && (
                  <Button
                    variant="outline"
                    disabled={isRefreshing}
                    onClick={handleRefresh}
                    className="h-10 rounded-full border-landing-border bg-landing-surface/75 px-4 text-xs font-medium text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface sm:h-10 sm:text-sm"
                  >
                    <IconRefresh
                      aria-hidden
                      className={cn(
                        "size-4",
                        isRefreshing && "animate-spin",
                      )}
                    />
                    Muat ulang
                  </Button>
                )}
              </div>
            </div>

            <div className="hidden w-52 shrink-0 self-end md:block lg:w-56">
              <FinancePortalVector />
            </div>
          </div>
        </header>
      ) : (
        <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <h1 className="title-tiga text-text-primary">
              {report?.title ?? "Keuangan PPI Bartın"}
            </h1>
            {report?.department ? (
              <p className="footnote text-text-secondary">
                {report.department}
              </p>
            ) : null}
            {report?.period ? (
              <p className="footnote text-text-secondary">{report.period}</p>
            ) : null}
            <p className="footnote text-text-secondary">
              Sumber data: DKE - DATA KEUANGAN KESELURUHAN PPI BARTIN
            </p>
            {financeQuery.data && (
              <p className="footnote text-text-disabled">
                Diperbarui:{" "}
                {new Date(financeQuery.data.updatedAt).toLocaleString("id-ID", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            )}
          </div>
          <div className="flex flex-col items-end gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {!isDemo && isRefreshing && !isInitialLoading && (
                <span className="footnote text-text-secondary">
                  Memperbarui…
                </span>
              )}
              {isDemo ? (
                <Badge variant="outline" className="text-warning">
                  Data contoh
                </Badge>
              ) : (
                <Badge variant="outline" className="text-text-secondary">
                  KPI dari buku besar
                </Badge>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {!isDemo && (
                <Button
                  variant="outline"
                  size="sm"
                  disabled={isRefreshing}
                  onClick={handleRefresh}
                  className="h-9 shrink-0"
                >
                  <IconRefresh
                    aria-hidden
                    className={cn(
                      "size-4",
                      isRefreshing && "animate-spin",
                    )}
                  />
                  Muat ulang
                </Button>
              )}
              <FinanceSheetLink href={sheetUrl} className="h-9 shrink-0 px-4" />
            </div>
          </div>
        </header>
      )}

      {isDemo && (
        <div
          role="status"
          className={cn(
            "flex items-start gap-3 rounded-2xl p-4",
            isLanding
              ? "border border-landing-border bg-landing-surface/70"
              : "border border-border bg-surface",
          )}
        >
          <IconInfoCircle aria-hidden className="mt-0.5 shrink-0 text-warning" />
          <div>
            <p
              className={
                isLanding
                  ? "text-sm font-medium text-landing-fg"
                  : "body text-text-primary"
              }
            >
              Mode pratinjau
            </p>
            <p
              className={
                isLanding
                  ? "mt-0.5 text-xs leading-relaxed text-landing-cream-muted sm:text-sm"
                  : "footnote text-text-secondary"
              }
            >
              Angka di bawah adalah data contoh, bukan laporan asli. Tombol
              tambah/edit/hapus dinonaktifkan sampai Google Sheets dihubungkan.
            </p>
          </div>
        </div>
      )}

      {financeQuery.isError ? (
        <div
          role="alert"
          className={cn(
            "rounded-2xl p-6",
            isLanding
              ? "border border-landing-border bg-landing-surface/70"
              : "border border-border bg-surface",
          )}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <IconAlertCircle
                aria-hidden
                className="mt-0.5 shrink-0 text-danger"
              />
              <div>
                <p
                  className={
                    isLanding
                      ? "text-sm font-medium text-landing-fg"
                      : "body text-text-primary"
                  }
                >
                  Gagal memuat data keuangan
                </p>
                <p
                  className={
                    isLanding
                      ? "mt-0.5 text-xs text-landing-cream-muted sm:text-sm"
                      : "footnote text-text-secondary"
                  }
                >
                  Pastikan Google Sheets sudah dihubungkan dan kamu sudah login.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => void financeQuery.refetch()}
              className={cn(
                isLanding &&
                  "rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface",
              )}
            >
              <IconRefresh aria-hidden />
              Coba lagi
            </Button>
          </div>
        </div>
      ) : isInitialLoading ? (
        <FinanceSkeleton navigation={navigation} appearance={appearance} />
      ) : navigation === "sections" ? (
        <div className="space-y-8">{sections.map(renderSection)}</div>
      ) : (
        <Tabs
          value={activeTab}
          onValueChange={handleTabChange}
          className="w-full"
        >
          <TabsList
            variant="line"
            className={
              isLanding
                ? "flex h-auto w-full flex-nowrap justify-start gap-6 overflow-x-auto rounded-none border-b border-landing-border bg-transparent p-0 scrollbar-none"
                : "w-full justify-start gap-0 overflow-x-auto border-b border-border"
            }
          >
            {sections.map((section) => (
              <TabsTrigger
                key={section.value}
                value={section.value}
                className={
                  isLanding
                    ? "flex-none rounded-none border-0 bg-transparent px-1 pt-1.5 pb-3 text-sm font-medium text-landing-cream-muted transition-colors hover:text-landing-fg data-active:bg-transparent data-active:font-semibold data-active:text-landing-fg after:inset-x-0 after:bottom-0! after:h-0.5 after:rounded-full after:bg-landing-burgundy dark:data-active:bg-transparent"
                    : "rounded-none after:bg-text-primary data-[variant=line]:data-active:after:opacity-100"
                }
              >
                {section.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {sections.map((section) => (
            <TabsContent
              key={section.value}
              value={section.value}
              className="pt-6"
            >
              {renderSection(section)}
            </TabsContent>
          ))}
        </Tabs>
      )}

      <FinanceActionDialog
        open={action.open}
        mode={action.mode}
        transaction={action.transaction}
        suggestions={suggestions}
        onSubmit={handleSubmit}
        onOpenChange={(open) => setAction(open ? action : CLOSED_ACTION)}
      />

      <FinanceDeleteDialog
        open={deleteTarget !== null}
        transaction={deleteTarget}
        isPending={deleteMutation.isPending}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        onConfirm={() => void handleDeleteConfirm()}
      />
    </div>
  );
}
