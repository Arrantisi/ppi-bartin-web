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
          <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/70 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-landing-lamp-glow"
            />
            Transparansi
          </span>

          <h2
            id="finance-heading"
            className="mt-4 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-cream sm:text-4xl lg:text-[2.65rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Keuangan organisasi, selalu{" "}
            <em className="italic text-landing-lamp-glow">terbuka</em>.
          </h2>

          <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
            Laporan keuangan PPI Bartın bisa dibuka langsung lewat Google
            Sheets. Tidak perlu menunggu rapat atau meminta salinan ke
            pengurus.
          </p>

          <ul className="mt-6 space-y-3 border-t border-landing-border pt-5">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-landing-cream sm:text-[13.5px]"
              >
                <span className="mt-0.5 inline-flex size-4.5 shrink-0 items-center justify-center rounded-full border border-landing-leaf/50 bg-landing-leaf/15 text-landing-leaf-light">
                  <IconCheck aria-hidden className="size-3 stroke-[2.6]" />
                </span>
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
