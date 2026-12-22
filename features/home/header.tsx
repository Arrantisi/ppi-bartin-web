"use client";

import { useMemo } from "react";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { HomeLoungeVector } from "@/features/home/home-lounge-vector";
import { useProfileUser } from "@/hooks/use-users";

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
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
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-landing-border pb-6 md:pb-8"
    >
      <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <div className="min-w-0">
          <p
            suppressHydrationWarning
            className="font-mono text-xs text-landing-cream-muted"
          >
            {greeting()} · <span className="capitalize">{today}</span>
          </p>

          <h1
            id="home-greeting-heading"
            className="mt-2.5 text-balance font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg capitalize sm:text-4xl lg:text-[2.65rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Halo, {displayName}
          </h1>

          <p className="mt-2.5 max-w-lg text-pretty text-sm leading-relaxed text-landing-cream-muted">
            Ringkasan kegiatan, kabar terbaru, dan laporan keuangan PPI Bartın
            untuk hari ini.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button
              render={<Link href="/home/acara" />}
              size="sm"
              className="group h-9.5 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-9.5"
            >
              Jelajahi Kegiatan
              <span className="ml-1 flex size-6 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
                <IconArrowRight
                  aria-hidden
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Button>

            <Link
              href="/home/berita"
              className="inline-flex h-9.5 items-center rounded-full px-3 text-xs font-medium text-landing-cream-muted transition-colors hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
            >
              Baca Berita
            </Link>
          </div>
        </div>

        <div className="hidden lg:block">
          <HomeLoungeVector reduced={reduced} />
        </div>
      </div>
    </motion.section>
  );
};

export default ProfileHome;
