"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { KabinetTreeVector } from "@/components/sections/kabinet-illustration/kabinet-tree-vector";
import { Button } from "@/components/ui/button";
import type { TKabinetDivision, TKabinetSummary } from "@/types/kabinet";

type KabinetSectionClientProps = {
  divisions: TKabinetDivision[];
  summary: TKabinetSummary;
};

export function KabinetSectionClient({
  divisions,
  summary,
}: KabinetSectionClientProps) {
  const reduced = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused || divisions.length === 0) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % divisions.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [divisions.length, paused, reduced]);

  const activeDivision = divisions[activeIndex] ?? divisions[0];

  return (
    <section
      id="kabinet"
      aria-labelledby="kabinet-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="landing-grain relative isolate flex min-h-[calc(100svh-3.5rem)] w-full scroll-mt-14 items-center overflow-hidden border-b border-landing-border bg-landing-bg py-11 sm:py-16"
    >
      {/* Cahaya ambient hangat terpusat di belakang pohon kabinet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 62% 52% at 50% 52%, color-mix(in srgb, var(--landing-burgundy-deep) 24%, transparent) 0%, transparent 72%), radial-gradient(ellipse 36% 32% at 50% 48%, color-mix(in srgb, var(--landing-lamp-glow) 9%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center">
        {/* Header Editorial Terpusat */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-landing-cream-muted sm:text-[11px]">
            {summary.cabinetName} · {summary.period}
          </p>

          <h2
            id="kabinet-heading"
            className="mt-2.5 text-balance font-display text-[1.9rem] font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:mt-3 sm:text-4xl lg:text-[2.75rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Sepuluh lini, satu pusat gerak.
          </h2>

          <p className="mx-auto mt-3 max-w-md text-pretty text-[13.5px] leading-relaxed text-landing-cream-muted sm:mt-3.5 sm:max-w-lg sm:text-[15px]">
            Presidium bersama sembilan departemen saling terhubung dan berporos
            pada PPI Bartın — menggerakkan akademik, keagamaan, advokasi, hingga
            media kreatif.
          </p>
        </motion.div>

        {/* Pohon Vektor 2D Beranimasi Terpusat Tanpa Border */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.98 }}
          whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.75,
            delay: 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-5 w-full sm:mt-8"
        >
          <KabinetTreeVector
            divisions={divisions}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
            reduced={reduced}
          />
        </motion.div>

        {/* Info Ringkas Departemen Aktif (terbuka, tanpa kotak/border) */}
        <div className="mt-3 min-h-[84px] w-full max-w-md px-1 sm:mt-4 sm:min-h-[72px] sm:max-w-xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeDivision.id}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-lamp-glow">
                <span>{activeDivision.code}</span>
                <span aria-hidden="true">·</span>
                <span>{activeDivision.name}</span>
              </p>
              <p className="mt-1.5 text-pretty text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
                {activeDivision.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA Terpusat ke /kabinet */}
        <div className="mt-6 flex flex-col items-center gap-2.5 sm:flex-row sm:gap-4">
          <Button
            size="lg"
            className="group h-11 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-6 text-sm font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-11"
            render={<Link href="/kabinet" />}
          >
            Lihat Susunan Kabinet
            <span className="ml-1.5 flex size-8 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
              <IconArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Button>

          <p className="font-mono text-[11px] text-landing-cream-muted">
            Presidium &amp; {Math.max(0, summary.totalDivisions - 1)} departemen ·{" "}
            {summary.totalMembers} pengurus
          </p>
        </div>
      </div>
    </section>
  );
}
