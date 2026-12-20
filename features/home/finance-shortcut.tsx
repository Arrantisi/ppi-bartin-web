import { IconArrowRight, IconChartBar } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getFinanceSnapshot } from "@/server/data/finance";
import { FinanceSummary } from "./finance-summary";

export async function FinanceShortcut() {
  let snapshot: Awaited<ReturnType<typeof getFinanceSnapshot>> | null = null;
  try {
    snapshot = await getFinanceSnapshot();
  } catch {
    // Home tetap tampil bila Sheets gagal; detail di /home/finance memakai error state sendiri.
  }

  return (
    <section className="rounded-2xl border-2 border-landing-border bg-landing-surface/80 p-5 md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/80 text-landing-lamp-glow">
            <IconChartBar className="size-5" aria-hidden />
          </div>
          <div className="space-y-0.5">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-landing-cream-muted">
              Keuangan Terbuka
            </p>
            <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-landing-fg">
              Transparansi Keuangan
            </h2>
            <p className="text-xs leading-relaxed text-landing-cream-muted">
              Ringkasan pemasukan, pengeluaran, dan saldo PPI Bartın.
            </p>
          </div>
        </div>

        <Button
          render={<Link href="/home/finance" />}
          size="sm"
          className="group h-9.5 shrink-0 self-start rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow sm:self-center"
        >
          Lihat Laporan Keuangan
          <span className="ml-0.5 flex size-6 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
            <IconArrowRight
              aria-hidden
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </Button>
      </div>

      {snapshot ? (
        <FinanceSummary snapshot={snapshot} />
      ) : (
        <div className="mt-5 border-t border-landing-border pt-5">
          <p className="text-xs text-landing-cream-muted">
            Ringkasan belum tersedia saat ini. Buka halaman keuangan untuk
            melihat detail terbaru.
          </p>
        </div>
      )}
    </section>
  );
}
