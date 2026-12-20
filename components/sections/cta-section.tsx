"use client";

import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { DecorIcon } from "@/components/efferd/decor-icon";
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
            "radial-gradient(ellipse 58% 62% at 50% 42%, color-mix(in srgb, var(--landing-burgundy-deep) 30%, transparent) 0%, transparent 74%), radial-gradient(ellipse 40% 40% at 82% 82%, color-mix(in srgb, var(--landing-lamp-glow) 6%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative border-2 border-landing-border bg-landing-surface/55 px-6 py-12 text-center sm:px-10 sm:py-14"
        >
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="top-left"
          />
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="top-right"
          />
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="bottom-left"
          />
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="bottom-right"
          />

          <CtaPortalVector />

          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-bg/60 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-landing-lamp-glow"
            />
            Portal anggota
          </p>

          <h2
            id="cta-heading"
            className="mx-auto mt-4 max-w-lg text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-cream sm:text-4xl lg:text-[2.65rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Sudah jadi <em className="italic text-landing-lamp-glow">bagian</em>{" "}
            dari PPI Bartın?
          </h2>

          <p className="mx-auto mt-4 max-w-md text-balance text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
            Masuk dengan akun Google kamu untuk melengkapi profil, mendaftar
            kegiatan, dan dapat notifikasi setiap ada yang baru.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button
              render={<Link href="/home" />}
              size="lg"
              className="group h-11 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-6 text-sm font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg"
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
              className="h-11 rounded-full border-landing-border bg-landing-bg/50 px-6 text-sm text-landing-cream hover:border-landing-cream/30 hover:bg-landing-surface hover:text-landing-cream focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg"
            >
              Lihat Berita
            </Button>
          </div>

          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-landing-cream-muted">
            Masuk untuk seluruh anggota PPI Bartın
          </p>
        </motion.div>
      </div>
    </section>
  );
};
