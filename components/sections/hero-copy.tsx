"use client";

import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.45,
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function HeroCopy() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="pointer-events-none relative z-10 mx-auto -mt-[6vh] flex max-w-2xl flex-col items-center px-5 text-center sm:-mt-[8vh] sm:px-6"
      variants={reduced ? undefined : containerVariants}
      initial={reduced ? false : "hidden"}
      animate={reduced ? undefined : "visible"}
    >
      <motion.p
        variants={reduced ? undefined : itemVariants}
        className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-landing-cream-muted"
      >
        PPI Bartın · Türkiye
      </motion.p>

      <motion.h1
        id="hero-title"
        variants={reduced ? undefined : itemVariants}
        className="mt-4 text-balance font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] text-landing-cream sm:text-6xl lg:text-7xl"
      >
        Semua kabar PPI Bartın,{" "}
        <em className="italic underline decoration-landing-burgundy-hover decoration-2 underline-offset-[6px]">
          di satu ruang
        </em>{" "}
        yang hangat.
      </motion.h1>

      <motion.p
        variants={reduced ? undefined : itemVariants}
        className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-base"
      >
        Pengumuman, agenda, info beasiswa, dan laporan keuangan nggak lagi
        tenggelam di grup WhatsApp. Duduk santai — semuanya ada di sini.
      </motion.p>

      <motion.div
        variants={reduced ? undefined : itemVariants}
        className="pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <Button
          render={<Link href="/home" />}
          size="lg"
          className="border-landing-burgundy bg-landing-burgundy text-landing-cream hover:bg-landing-burgundy-hover"
        >
          Masuk ke Portal
          <IconArrowRight aria-hidden className="size-4" />
        </Button>

        <Button
          render={<Link href="/berita" />}
          size="lg"
          variant="outline"
          className="border-landing-border bg-landing-surface/50 text-landing-cream backdrop-blur-xs hover:bg-landing-surface"
        >
          Lihat Berita
        </Button>
      </motion.div>
    </motion.div>
  );
}
