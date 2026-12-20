"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  IconArrowRight,
  IconCalendarPlus,
  IconNews,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { DecorIcon } from "@/components/efferd/decor-icon";
import { Button } from "@/components/ui/button";
import { HomeLoungeVector } from "@/features/home/home-lounge-vector";
import { useProfileUser } from "@/hooks/use-users";

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Selamat Pagi";
  if (hour < 15) return "Selamat Siang";
  if (hour < 18) return "Selamat Sore";
  return "Selamat Malam";
};

const ProfileHome = () => {
  const { data: session } = useProfileUser();
  const reduced = Boolean(useReducedMotion());
  const displayName = session?.name || session?.username || "Pengguna";
  const today = useMemo(
    () =>
      new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date()),
    [],
  );

  return (
    <motion.section
      aria-labelledby="home-greeting-heading"
      initial={reduced ? false : { opacity: 0, y: 14 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative border-2 border-landing-border bg-landing-surface/80 p-5 sm:p-7"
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

      <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-bg/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-landing-cream-muted">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-landing-lamp-glow"
              />
              {greeting()}
            </span>
            <span
              suppressHydrationWarning
              className="font-mono text-[11px] text-landing-cream-muted first-letter:capitalize"
            >
              {today}
            </span>
          </div>

          <h1
            id="home-greeting-heading"
            className="mt-3.5 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-fg capitalize sm:text-4xl"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Halo,{" "}
            <em className="italic text-landing-lamp-glow">{displayName}</em>.
          </h1>

          <p className="mt-2.5 max-w-lg text-pretty text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
            Kabar terbaru kampus, agenda kegiatan komunitas, dan laporan
            keuangan PPI Bartın sudah tersusun rapi untuk kamu hari ini.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Button
              render={<Link href="/home/acara" />}
              size="sm"
              className="group h-9.5 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-surface"
            >
              <IconCalendarPlus aria-hidden className="size-3.5" />
              Jelajahi Kegiatan
              <span className="ml-0.5 flex size-6 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
                <IconArrowRight
                  aria-hidden
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Button>

            <Button
              render={<Link href="/home/berita" />}
              size="sm"
              variant="outline"
              className="h-9.5 rounded-full border-landing-border bg-landing-bg/70 px-4 text-xs font-medium text-landing-fg hover:border-landing-fg/25 hover:bg-landing-bg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-surface"
            >
              <IconNews aria-hidden className="size-3.5" />
              Baca Berita
            </Button>
          </div>
        </div>

        <HomeLoungeVector reduced={reduced} />
      </div>
    </motion.section>
  );
};

export default ProfileHome;
