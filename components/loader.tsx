import Image from "next/image";

import { cn } from "@/lib/utils";

// 102x128 WebP (3.1 KB) di-inline agar tampil instan (0 request HTTP) bersamaan dengan SVG.
const LOGO_PPI_DATA_URI = "data:image/webp;base64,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";

type TPpiBartinLoaderProps = {
  /** Teks status di bawah animasi vektor. */
  label?: string;
  /** Jika true, mengisi penuh layar (default untuk `app/loading.tsx`). */
  fullscreen?: boolean;
  className?: string;
};

/**
 * Pure CSS Server Component (0 KB JS) agar langsung tampil dan beranimasi
 * sejak chunk HTML pertama (termasuk saat membuka PWA).
 */
export function PpiBartinLoader({
  label = "Memuat portal...",
  fullscreen = true,
  className,
}: TPpiBartinLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={cn(
        "landing-grain relative isolate flex w-full flex-col items-center justify-center overflow-hidden bg-landing-bg px-6 text-landing-fg",
        fullscreen ? "min-h-svh" : "min-h-[20rem] rounded-2xl py-10",
        className,
      )}
    >
      {/* Cahaya ambient hangat dari atas — selaras dengan lentera Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 52% 42% at 50% 34%, color-mix(in srgb, var(--landing-lamp-glow) 11%, transparent) 0%, transparent 68%), radial-gradient(ellipse 46% 42% at 50% 62%, color-mix(in srgb, var(--landing-burgundy-deep) 14%, transparent) 0%, transparent 72%)",
        }}
      />

      <div className="flex flex-col items-center">
        {/* Vektor 2D Kompas & Orbit mengelilingi Logo PPI Bartın */}
        <div className="relative flex size-48 items-center justify-center sm:size-56">
          <svg
            viewBox="0 0 240 240"
            fill="none"
            aria-hidden="true"
            className="size-full overflow-visible"
          >
            {/* Lingkaran dasar tipis */}
            <circle
              cx="120"
              cy="120"
              r="102"
              stroke="var(--landing-border)"
              strokeWidth="1"
              strokeOpacity="0.6"
            />

            {/* Jalur orbit putus-putus luar + titik kompas berputar searah jarum jam */}
            <g className="ppi-loader-orbit-outer">
              <circle
                cx="120"
                cy="120"
                r="92"
                stroke="var(--landing-border)"
                strokeWidth="1.5"
                strokeDasharray="4 9"
                strokeLinecap="round"
              />
              <line
                x1="120"
                y1="20"
                x2="120"
                y2="29"
                stroke="var(--landing-lamp-glow)"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <line
                x1="120"
                y1="211"
                x2="120"
                y2="220"
                stroke="var(--landing-border)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="20"
                y1="120"
                x2="29"
                y2="120"
                stroke="var(--landing-border)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="211"
                y1="120"
                x2="220"
                y2="120"
                stroke="var(--landing-border)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle
                cx="120"
                cy="28"
                r="6.5"
                fill="var(--landing-surface)"
                stroke="var(--landing-burgundy)"
                strokeWidth="1.75"
              />
              <circle
                cx="120"
                cy="28"
                r="2.5"
                fill="var(--landing-lamp-glow)"
              />
            </g>

            {/* Busur burgundy & lamp-glow yang meluncur halus */}
            <g className="ppi-loader-arc">
              <circle
                cx="120"
                cy="120"
                r="76"
                stroke="var(--landing-burgundy)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="96 382"
              />
              <circle
                cx="120"
                cy="120"
                r="76"
                stroke="var(--landing-lamp-glow)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="24 454"
                strokeDashoffset="-112"
              />
            </g>

            {/* Cincin dalam berlawanan arah jarum jam */}
            <g className="ppi-loader-orbit-inner">
              <circle
                cx="120"
                cy="120"
                r="64"
                stroke="var(--landing-border)"
                strokeWidth="1.25"
                strokeDasharray="18 14 4 14"
                strokeLinecap="round"
              />
              <circle
                cx="184"
                cy="120"
                r="3.2"
                fill="var(--landing-leaf-light)"
              />
            </g>

            {/* Aksen bintang / kilau lembut di sudut berlawanan */}
            <path
              d="M196 48 L198.2 53.8 L204 56 L198.2 58.2 L196 64 L193.8 58.2 L188 56 L193.8 53.8 Z"
              fill="var(--landing-lamp-glow)"
              className="ppi-loader-twinkle"
            />
            <circle
              cx="45"
              cy="182"
              r="3.5"
              fill="var(--landing-leaf-light)"
              className="ppi-loader-float"
            />
          </svg>

          {/* Medali Tengah berisi Logo Resmi PPI Bartın */}
          <div className="ppi-loader-breathe absolute flex size-[5.5rem] items-center justify-center rounded-full border border-landing-border bg-landing-surface sm:size-[6.25rem]">
            <Image
              src={LOGO_PPI_DATA_URI}
              alt="Logo PPI Bartın"
              width={64}
              height={64}
              unoptimized
              priority
              className="size-14 object-contain sm:size-16"
            />
          </div>
        </div>

        {/* Identitas & Garis Progres Halus */}
        <div className="mt-4 flex flex-col items-center text-center">
          <p
            className="font-display text-xl font-normal tracking-[-0.02em] text-landing-fg sm:text-2xl"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            PPI Bartın
          </p>

          <div
            aria-hidden="true"
            className="relative mt-3 h-[2px] w-32 overflow-hidden rounded-full bg-landing-border"
          >
            <div className="ppi-loader-sweep h-full w-14 rounded-full bg-landing-burgundy motion-reduce:w-1/2" />
          </div>

          <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-landing-cream-muted">
            {label}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Alias kompatibilitas untuk pemanggil lama (`app/loading.tsx`, update acara & berita). */
export function LoaderOneDemo() {
  return <PpiBartinLoader />;
}
