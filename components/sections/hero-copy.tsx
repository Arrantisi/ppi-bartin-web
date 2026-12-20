"use client";

import Link from "next/link";
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.9,
      staggerChildren: 0.14,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function HeroCopy() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="pointer-events-none relative z-10 mx-auto mt-[6vh] flex max-w-3xl flex-col items-center px-5 text-center sm:px-6"
      variants={reduced ? undefined : containerVariants}
      initial={reduced ? false : "hidden"}
      animate={reduced ? undefined : "visible"}
    >
      <motion.div variants={reduced ? undefined : itemVariants}>
        <span className="inline-flex rounded-full border border-landing-border bg-landing-surface/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-landing-cream-muted backdrop-blur-sm">
          Perhimpunan Pelajar Indonesia · Bartın
        </span>
      </motion.div>

      <motion.h1
        id="hero-title"
        variants={reduced ? undefined : itemVariants}
        className="mt-5 text-balance font-display text-5xl font-normal leading-[0.95] tracking-[-0.03em] text-landing-cream sm:text-7xl lg:text-[5.75rem]"
        style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
      >
        Rumah kedua pelajar Indonesia di{" "}
        <em className="italic text-landing-lamp-glow">Bartın</em>.
      </motion.h1>

      <motion.p
        variants={reduced ? undefined : itemVariants}
        className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-landing-cream-muted sm:text-lg"
      >
        Berita, agenda, info beasiswa, dan laporan keuangan — terkumpul rapi di
        satu portal. Nggak ada lagi info penting yang tenggelam di grup
        WhatsApp.
      </motion.p>

      <motion.div
        variants={reduced ? undefined : itemVariants}
        className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-5"
      >
        <Button
          render={<Link href="/home" />}
          className="group h-12 rounded-full border-landing-burgundy bg-landing-burgundy pr-2 pl-6 text-base text-landing-cream hover:bg-landing-burgundy-hover"
        >
          Masuk ke Portal
          <span className="ml-1 flex size-8 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
            <IconArrowRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </Button>

        <Link
          href="/berita"
          className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-landing-cream underline decoration-landing-cream/30 underline-offset-4 transition-colors hover:decoration-landing-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
        >
          Lihat berita terbaru
          <IconArrowUpRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </motion.div>
    </motion.div>
  );
}
