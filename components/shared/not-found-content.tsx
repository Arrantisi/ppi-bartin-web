"use client";

import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { ButtonPreviusePage } from "@/components/buttons";
import { NotFoundVector } from "@/components/shared/not-found-vector";
import { Button } from "@/components/ui/button";

export function NotFoundContent() {
  const reduced = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="not-found-heading"
      className="landing-grain relative isolate flex w-full flex-1 items-center justify-center overflow-hidden bg-landing-bg px-4 py-12 sm:py-18"
    >
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 58% at 50% 42%, color-mix(in srgb, var(--landing-burgundy-deep) 24%, transparent) 0%, transparent 74%)",
        }}
      />

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduced
            ? { duration: 0 }
            : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
        }
        className="relative z-10 w-full max-w-xl px-4 py-6 text-center sm:px-6 sm:py-8"
      >
        <NotFoundVector />

        <p className="mt-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-landing-lamp-glow">
          Error 404 · Jalur Tidak Terpeta
        </p>

        <h1
          id="not-found-heading"
          className="mt-2.5 text-balance font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
        >
          Halaman tidak ditemukan
        </h1>

        <p className="mx-auto mt-3.5 max-w-md text-balance text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
          Alamat ini mungkin salah ketik, sudah dipindahkan, atau belum pernah
          ada. Kamu bisa kembali ke halaman sebelumnya atau mulai lagi dari
          beranda.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ButtonPreviusePage
            fallbackHref="/"
            variant="outline"
            className="h-11 rounded-full border-landing-border bg-landing-bg/55 px-5 text-sm text-landing-fg hover:border-landing-fg/30 hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-11"
          />

          <Button
            render={<Link href="/" />}
            size="lg"
            className="group h-11 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-6 text-sm font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-11"
          >
            Ke beranda
            <span className="ml-1.5 flex size-8 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
              <IconArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Button>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2.5 pt-2">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs text-landing-cream-muted">
            <Link
              href="/berita"
              className="transition-colors hover:text-landing-fg"
            >
              Berita
            </Link>
            <Link
              href="/acara"
              className="transition-colors hover:text-landing-fg"
            >
              Acara
            </Link>
            <Link
              href="/home"
              className="transition-colors hover:text-landing-fg"
            >
              Portal Anggota
            </Link>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-landing-cream-muted/75">
            PPI Bartın · Bartın, Türkiye
          </p>
        </div>
      </motion.div>
    </section>
  );
}
