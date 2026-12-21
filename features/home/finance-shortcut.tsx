import { IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";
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
    <section className="rounded-2xl border border-landing-border bg-landing-surface/70 p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-normal tracking-[-0.015em] text-landing-fg sm:text-2xl">
            Transparansi Keuangan
          </h2>
          <p className="text-xs text-landing-cream-muted sm:text-sm">
            Ringkasan saldo, arus kas, wajib kas, dan penyerapan anggaran.
          </p>
        </div>

        <Link
          href="/home/finance"
          className="group inline-flex shrink-0 items-center gap-1 self-start text-xs font-medium text-landing-fg underline decoration-landing-border underline-offset-4 transition-colors hover:text-landing-lamp-glow hover:decoration-landing-lamp-glow sm:self-auto sm:text-sm"
        >
          Lihat laporan lengkap
          <IconArrowUpRight
            aria-hidden
            className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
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
