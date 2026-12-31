"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { IconCalculator } from "@tabler/icons-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STEPS = [
  "Membuka kotak suara digital…",
  "Menghitung surat suara masuk…",
  "Memverifikasi keabsahan suara…",
  "Menunggu publikasi dari pengurus…",
];

// Animasi dekoratif saja — tidak pernah memakai data suara asli.
const BAR_PATTERNS = [
  [38, 62, 48, 74, 30],
  [64, 42, 72, 36, 58],
  [45, 78, 34, 62, 48],
  [70, 50, 60, 44, 72],
];

type Props = {
  backHref?: string;
  backLabel?: string;
};

export function CountingResultsState({ backHref, backLabel }: Props) {
  const [stepIndex, setStepIndex] = useState(0);
  const [patternIndex, setPatternIndex] = useState(0);
  const [tickCount, setTickCount] = useState(12);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const stepTimer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % STEPS.length);
    }, 2600);

    const barTimer = window.setInterval(() => {
      setPatternIndex((prev) => (prev + 1) % BAR_PATTERNS.length);
    }, 900);

    const countTimer = window.setInterval(() => {
      setTickCount((prev) => (prev >= 99 ? 10 : prev + 3));
    }, 180);

    return () => {
      window.clearInterval(stepTimer);
      window.clearInterval(barTimer);
      window.clearInterval(countTimer);
    };
  }, []);

  const bars = BAR_PATTERNS[patternIndex];

  return (
    <section
      className="rounded-2xl border border-landing-border bg-landing-surface/75 p-6 text-center sm:p-10"
      aria-live="polite"
    >
      <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-landing-border bg-landing-bg/70 text-landing-lamp-glow">
        <IconCalculator className="size-7 animate-pulse" aria-hidden />
      </div>

      <h2
        className="mt-5 font-display text-2xl font-normal tracking-[-0.02em] text-landing-fg sm:text-3xl"
        style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
      >
        Menunggu hasil publikasi
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-landing-cream-muted">
        Voting sudah ditutup. Hasil belum dapat dilihat sampai pengurus menekan
        tombol publikasi.
      </p>

      {/* Ilustrasi penghitungan suara (dekoratif, bukan angka asli) */}
      <div
        className="mx-auto mt-7 max-w-sm rounded-2xl border border-landing-border bg-landing-bg/60 p-4"
        aria-hidden="true"
      >
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-landing-cream-muted">
          <span>Rekapitulasi</span>
          <span className="tabular-nums text-landing-lamp-glow">
            #{String(tickCount).padStart(2, "0")}
          </span>
        </div>

        <div className="flex h-16 items-end justify-center gap-2.5 px-2">
          {bars.map((height, i) => (
            <div
              key={i}
              className="w-7 rounded-t-md border border-landing-lamp-glow/30 bg-landing-lamp-glow/20 transition-all duration-700 ease-in-out"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>

        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-landing-surface">
          <div className="h-full w-1/3 animate-[tally-slide_1.8s_ease-in-out_infinite] rounded-full bg-landing-burgundy" />
        </div>

        <p className="mt-3 font-mono text-xs text-landing-cream-muted">
          {STEPS[stepIndex]}
        </p>
      </div>

      {backHref && backLabel && (
        <div className="mt-6">
          <Link
            href={backHref}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-9 rounded-full border-landing-border bg-landing-bg/70 px-5 text-landing-fg hover:border-landing-fg/25",
            )}
          >
            {backLabel}
          </Link>
        </div>
      )}

      <style jsx>{`
        @keyframes tally-slide {
          0% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(150%);
          }
          100% {
            transform: translateX(320%);
          }
        }
      `}</style>
    </section>
  );
}
