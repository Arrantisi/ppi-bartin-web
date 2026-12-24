import type { Metadata } from "next";
import { KabinetHeaderVector } from "@/features/kabinet/components/kabinet-header-vector";
import { KabinetOrganigram } from "@/features/kabinet/components/kabinet-organigram";
import { absoluteUrl, defaultOgImage } from "@/lib/og";
import { getAllKabinet, getKabinetSummary } from "@/server/data/kabinet";

export const metadata: Metadata = {
  title: "Kabinet | PPI Bartın",
  description:
    "Susunan pengurus aktif PPI Bartın beserta Presidium, 9 departemen, dan portofolio lengkap setiap anggota kabinet.",
  openGraph: {
    title: "Kabinet | PPI Bartın",
    description:
      "Susunan pengurus aktif PPI Bartın beserta Presidium, 9 departemen, dan portofolio lengkap setiap anggota kabinet.",
    url: absoluteUrl("/kabinet"),
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kabinet | PPI Bartın",
    description:
      "Susunan pengurus aktif PPI Bartın beserta Presidium, 9 departemen, dan portofolio lengkap setiap anggota kabinet.",
    images: [defaultOgImage.url],
  },
};

export default function PublicKabinetPage() {
  const divisions = getAllKabinet();
  const summary = getKabinetSummary();

  return (
    <div className="landing-grain relative isolate min-h-[calc(100svh-3.5rem)] w-full overflow-hidden border-b border-landing-border bg-landing-bg py-10 sm:py-14">
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 56% 44% at 82% 14%, color-mix(in srgb, var(--landing-burgundy-deep) 26%, transparent) 0%, transparent 72%), radial-gradient(ellipse 44% 40% at 14% 62%, color-mix(in srgb, var(--landing-lamp-glow) 6%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4">
        <header className="mb-8 flex flex-col gap-6 border-b border-landing-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
              {summary.cabinetName} · {summary.period} · {summary.totalMembers}{" "}
              pengurus
            </p>

            <h1
              className="mt-2.5 text-balance font-display text-4xl font-normal leading-[1.05] tracking-[-0.025em] text-landing-fg sm:text-5xl"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              Kenalan sama pengurus PPI Bartın.
            </h1>

            <p className="mt-3 max-w-lg text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
              Klik Presidium atau salah satu departemen di peta untuk lihat
              anggotanya, atau langsung cari nama, jurusan, dan kota asal.
            </p>
          </div>

          <div className="hidden w-48 shrink-0 self-end sm:block sm:w-56">
            <KabinetHeaderVector />
          </div>
        </header>

        <KabinetOrganigram divisions={divisions} />
      </div>
    </div>
  );
}
