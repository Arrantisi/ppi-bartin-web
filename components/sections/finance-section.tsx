import {
  IconCheck,
  IconExternalLink,
  IconFileText,
  IconReportMoney,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { DecorIcon } from "@/components/efferd/decor-icon";
import { FinanceSheetLink } from "@/components/shared/finance-sheet-link";
import { env } from "@/lib/env";

const points = [
  "Laporan pemasukan dan pengeluaran organisasi",
  "Riwayat penggunaan dana tiap kegiatan",
  "Akses terbuka untuk seluruh anggota PPI Bartın",
];

export const FinanceSection = () => {
  const financeSheetUrl = env.NEXT_PUBLIC_FINANCE_SHEET_URL;

  return (
    <section
      id="finance"
      className="scroll-mt-14 border-t border-border px-4 py-10 sm:py-14 lg:px-8"
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
            Transparansi
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">
            Keuangan organisasi, terbuka.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary">
            Laporan keuangan PPI Bartın bisa dibuka langsung lewat Google
            Sheets. Tidak perlu menunggu rapat atau meminta salinan ke
            pengurus.
          </p>

          <ul className="mt-6 space-y-3 border-t border-border pt-5">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-[13px] leading-relaxed text-text-secondary"
              >
                <IconCheck
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-text-disabled"
                />
                {point}
              </li>
            ))}
          </ul>

          <FinanceSheetLink
            className="mt-6 h-10 rounded-lg px-5 text-sm font-semibold"
            href={financeSheetUrl}
          />
        </div>

        <div className="relative rounded-[10px] border border-border bg-surface">
          <DecorIcon className="size-3.5" position="top-left" />
          <DecorIcon className="size-3.5" position="top-right" />
          <DecorIcon className="size-3.5" position="bottom-left" />
          <DecorIcon className="size-3.5" position="bottom-right" />

          <div className="flex items-start justify-between gap-4 border-b border-border p-4 sm:p-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-text-disabled">
                Status laporan
              </p>
              <h3 className="mt-1.5 text-sm font-semibold text-text-primary">
                Transparansi keuangan
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                Dikelola oleh pengurus, dapat dibaca anggota.
              </p>
            </div>

            <Badge
              className="shrink-0 border-success/40 text-success"
              variant="outline"
            >
              <span aria-hidden className="size-1.5 rounded-full bg-success" />
              Tersedia
            </Badge>
          </div>

          <ul>
            <li className="flex items-start gap-3 border-b border-border p-4 sm:px-5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg">
                <IconReportMoney
                  aria-hidden
                  className="size-4 text-text-secondary"
                />
              </span>
              <div>
                <p className="text-[13px] font-medium text-text-primary">
                  Pemasukan & pengeluaran
                </p>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                  Tercatat rapi dan diperbarui oleh bendahara organisasi.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3 border-b border-border p-4 sm:px-5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg">
                <IconFileText
                  aria-hidden
                  className="size-4 text-text-secondary"
                />
              </span>
              <div>
                <p className="text-[13px] font-medium text-text-primary">
                  Laporan via Google Sheets
                </p>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                  Format tabel yang mudah dibaca di HP maupun desktop.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3 p-4 sm:px-5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg">
                <IconExternalLink
                  aria-hidden
                  className="size-4 text-text-secondary"
                />
              </span>
              <div>
                <p className="text-[13px] font-medium text-text-primary">
                  Akses satu klik
                </p>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                  Tombol di samping membuka laporan di tab baru.
                </p>
              </div>
            </li>
          </ul>

          <p className="border-t border-border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.08em] text-text-disabled sm:px-5">
            Dashboard ringkas sedang disiapkan
          </p>
        </div>
      </div>
    </section>
  );
};
