import { IconCheck } from "@tabler/icons-react";
import { FinanceLedgerVector } from "@/components/sections/finance-illustration/finance-ledger-vector";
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
      aria-labelledby="finance-heading"
      className="landing-grain relative isolate flex min-h-[calc(100svh-3.5rem)] w-full scroll-mt-14 items-center overflow-hidden border-b border-landing-border bg-landing-bg py-12 sm:py-16"
    >
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 58% 50% at 74% 50%, color-mix(in srgb, var(--landing-burgundy-deep) 26%, transparent) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-8 px-4 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
        {/* Kolom Kiri: Copy Transparansi & CTA Google Sheets */}
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
            Transparansi
          </p>

          <h2
            id="finance-heading"
            className="mt-3 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-fg sm:text-4xl lg:text-[2.65rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Keuangan organisasi, selalu terbuka.
          </h2>

          <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
            Laporan keuangan PPI Bartın bisa dibuka langsung lewat Google
            Sheets. Tidak perlu menunggu rapat atau meminta salinan ke
            pengurus.
          </p>

          <ul className="mt-6 space-y-2.5 border-t border-landing-border pt-5">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-landing-fg sm:text-[13.5px]"
              >
                <IconCheck
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-landing-leaf-light"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <FinanceSheetLink
            className="mt-7 h-11 rounded-full border-landing-burgundy bg-landing-burgundy px-6 text-sm font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg"
            href={financeSheetUrl}
          />
        </div>

        {/* Kolom Kanan: Diorama Vektor 2D Buku Besar & Spreadsheet Terbuka */}
        <FinanceLedgerVector />
      </div>
    </section>
  );
};
