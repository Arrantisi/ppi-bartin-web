import {
  IconAlertCircle,
  IconArrowDownLeft,
  IconArrowUpRight,
  IconChartBar,
  IconCircleCheck,
  IconInfoCircle,
  IconUsers,
  IconWallet,
} from "@tabler/icons-react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { TFinanceSnapshot } from "@/types/finance";
import { formatFinanceAmount } from "@/utils/finance-parser";
import { FinanceInfoHint } from "./finance-info-hint";

function SummaryBlock({
  title,
  icon,
  hint,
  children,
}: {
  title: string;
  icon: ReactNode;
  hint: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-landing-border bg-landing-bg/70 p-4">
      <h3 className="flex items-center gap-2 text-xs font-semibold tracking-tight text-landing-fg">
        {icon}
        <span>{title}</span>
        <FinanceInfoHint label={title}>{hint}</FinanceInfoHint>
      </h3>
      {children}
    </section>
  );
}

function CashRow({
  label,
  idr,
  tryAmount,
  Icon,
  tone = "neutral",
}: {
  label: string;
  idr: number;
  tryAmount: number;
  Icon: typeof IconWallet;
  tone?: "neutral" | "success" | "danger";
}) {
  const iconTone = {
    neutral: "text-landing-cream-muted",
    success: "text-success",
    danger: "text-danger",
  }[tone];

  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs text-landing-cream-muted">
          <Icon aria-hidden className={cn("size-3.5", iconTone)} />
          {label}
        </span>
        <span className="font-mono text-xs font-medium text-landing-fg sm:text-sm">
          {formatFinanceAmount(idr, "IDR")}
        </span>
      </div>
      {tryAmount > 0 ? (
        <p className="text-right font-mono text-[11px] text-landing-cream-muted">
          {formatFinanceAmount(tryAmount, "TRY")}
        </p>
      ) : null}
    </div>
  );
}

function KasStat({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-xl border border-landing-border bg-landing-surface/80 p-2 text-center">
      {icon}
      <span className="font-mono text-sm font-semibold text-landing-fg">
        {value}
      </span>
      <span className="text-[11px] text-landing-cream-muted">{label}</span>
    </div>
  );
}

/** `date-fns/format` melempar RangeError pada Invalid Date; jaga footer tetap render. */
function formatUpdatedAt(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return format(date, "d MMM yyyy, HH:mm", { locale: idLocale });
}

/** Ringkasan server-only untuk kartu Transparansi Keuangan di /home. */
export function FinanceSummary({ snapshot }: { snapshot: TFinanceSnapshot }) {
  const funds = snapshot.report?.funds ?? [];
  const budget = snapshot.report?.budget ?? [];
  const kas = snapshot.wajibKas?.summary;
  const totals = snapshot.totals;

  const pagu = budget.reduce((sum, row) => sum + row.pagu, 0);
  const realisasi = budget.reduce((sum, row) => sum + row.realisasi, 0);
  const sisa = budget.reduce((sum, row) => sum + row.sisa, 0);
  const realizationPercent =
    pagu > 0 ? Math.min(100, Math.round((realisasi / pagu) * 100)) : 0;

  return (
    <div className="mt-5 flex flex-col gap-4 border-t border-landing-border pt-5">
      {snapshot.kpiSource === "dummy" ? (
        <Badge
          variant="outline"
          className="w-fit gap-1.5 border-landing-border text-warning"
        >
          <IconInfoCircle aria-hidden className="size-3.5 text-warning" />
          Data contoh
        </Badge>
      ) : null}

      <div className="grid gap-3 lg:grid-cols-4">
        <SummaryBlock
          title="Saldo dana"
          icon={
            <IconWallet
              aria-hidden
              className="size-4 text-landing-cream-muted"
            />
          }
          hint="Saldo lembaga, darurat, dan abadi sesuai tab DASHBOARD bendahara. Nilai IDR dan TRY ditampilkan apa adanya, tanpa konversi."
        >
          {funds.length ? (
            <ul className="flex flex-col gap-2">
              {funds.map((fund) => (
                <li
                  key={fund.key}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="truncate text-xs text-landing-cream-muted">
                    {fund.label}
                  </span>
                  <span className="font-mono text-xs font-medium text-landing-fg sm:text-sm">
                    {formatFinanceAmount(fund.idr, "IDR")}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-landing-cream-muted">
              Data saldo belum tersedia.
            </p>
          )}
        </SummaryBlock>

        <SummaryBlock
          title="Arus kas"
          icon={
            <IconArrowDownLeft
              aria-hidden
              className="size-4 text-landing-cream-muted"
            />
          }
          hint="Pemasukan dikurangi pengeluaran, dihitung dari buku besar. Sel DASHBOARD bersifat statis sehingga tidak dipakai untuk angka ini."
        >
          <div className="flex flex-col gap-2">
            <CashRow
              label="Pemasukan"
              idr={totals.pemasukanIdr}
              tryAmount={totals.pemasukanTry}
              Icon={IconArrowDownLeft}
              tone="success"
            />
            <CashRow
              label="Pengeluaran"
              idr={totals.pengeluaranIdr}
              tryAmount={totals.pengeluaranTry}
              Icon={IconArrowUpRight}
              tone="danger"
            />
            <CashRow
              label="Saldo"
              idr={totals.saldoIdr}
              tryAmount={totals.saldoTry}
              Icon={IconWallet}
            />
          </div>
        </SummaryBlock>

        <SummaryBlock
          title="Wajib kas"
          icon={
            <IconUsers
              aria-hidden
              className="size-4 text-landing-cream-muted"
            />
          }
          hint="Rekap anggota yang lunas dan masih tunggakan dari tab WAJIB KAS. Nama anggota sengaja tidak ditampilkan di beranda."
        >
          {kas ? (
            <div className="grid grid-cols-3 gap-2">
              <KasStat
                label="Anggota"
                value={kas.total}
                icon={
                  <IconUsers
                    aria-hidden
                    className="size-3.5 text-landing-cream-muted"
                  />
                }
              />
              <KasStat
                label="Lunas"
                value={kas.lunas}
                icon={
                  <IconCircleCheck
                    aria-hidden
                    className="size-3.5 text-success"
                  />
                }
              />
              <KasStat
                label="Tunggakan"
                value={kas.tunggakan}
                icon={
                  <IconAlertCircle
                    aria-hidden
                    className="size-3.5 text-danger"
                  />
                }
              />
            </div>
          ) : (
            <p className="text-xs text-landing-cream-muted">
              Data WAJIB KAS belum tersedia.
            </p>
          )}
        </SummaryBlock>

        <SummaryBlock
          title="Penyerapan anggaran"
          icon={
            <IconChartBar
              aria-hidden
              className="size-4 text-landing-cream-muted"
            />
          }
          hint="Total pagu, realisasi, dan sisa dari laporan penyerapan anggaran; persentase dihitung dari agregat ketiga angka tersebut."
        >
          {budget.length ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-landing-cream-muted">Pagu</span>
                <span className="font-mono text-xs font-medium text-landing-fg sm:text-sm">
                  {formatFinanceAmount(pagu, "IDR")}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-landing-cream-muted">
                  Realisasi
                </span>
                <span className="font-mono text-xs font-medium text-landing-fg sm:text-sm">
                  {formatFinanceAmount(realisasi, "IDR")}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-landing-cream-muted">Sisa</span>
                <span className="font-mono text-xs font-medium text-landing-fg sm:text-sm">
                  {formatFinanceAmount(sisa, "IDR")}
                </span>
              </div>
              <div
                className="h-1.5 w-full overflow-hidden rounded-full bg-landing-border"
                role="img"
                aria-label={`Realisasi anggaran ${realizationPercent}% dari pagu`}
              >
                <div
                  className="h-full rounded-full bg-landing-burgundy"
                  style={{ width: `${realizationPercent}%` }}
                />
              </div>
              <p className="font-mono text-[11px] text-landing-cream-muted">
                {realizationPercent}% dari {budget.length} pos anggaran
              </p>
            </div>
          ) : (
            <p className="text-xs text-landing-cream-muted">
              Data anggaran belum tersedia.
            </p>
          )}
        </SummaryBlock>
      </div>

      <p className="font-mono text-[11px] text-landing-cream-muted">
        Sumber Google Sheets DKE · diperbarui{" "}
        <span>{formatUpdatedAt(snapshot.updatedAt)}</span>
      </p>
    </div>
  );
}
