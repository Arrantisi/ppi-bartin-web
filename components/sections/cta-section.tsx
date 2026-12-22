"use client";

import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { CtaPortalVector } from "@/components/sections/cta-illustration/cta-portal-vector";
import { Button } from "@/components/ui/button";

export const CtaSection = () => {
  const reduced = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="cta-heading"
      className="landing-grain relative isolate w-full overflow-hidden border-b border-landing-border bg-landing-bg py-14 sm:py-20"
    >
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 58% 62% at 50% 42%, color-mix(in srgb, var(--landing-burgundy-deep) 24%, transparent) 0%, transparent 74%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl border border-landing-border bg-landing-surface/55 px-6 py-12 text-center sm:px-10 sm:py-14"
        >
          <CtaPortalVector />

          <h2
            id="cta-heading"
            className="mx-auto mt-5 max-w-lg text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-fg sm:text-4xl lg:text-[2.65rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Sudah jadi bagian dari PPI Bartın?
          </h2>

          <p className="mx-auto mt-3.5 max-w-md text-balance text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
            Masuk dengan akun Google kamu untuk melengkapi profil, mendaftar
            kegiatan, dan dapat notifikasi setiap ada yang baru.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button
              render={<Link href="/home" />}
              size="lg"
              className="group h-11 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-6 text-sm font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-11"
            >
              Masuk ke Portal
              <span className="ml-1.5 flex size-8 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
                <IconArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Button>

            <Button
              render={<Link href="/berita" />}
              size="lg"
              variant="outline"
              className="h-11 rounded-full border-landing-border bg-landing-bg/50 px-6 text-sm text-landing-fg hover:border-landing-fg/30 hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-11"
            >
              Lihat Berita
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
