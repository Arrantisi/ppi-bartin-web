"use client";

import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";

export function NewsEmptyVector() {
  const reduced = Boolean(useReducedMotion());

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-landing-border bg-landing-bg/55 px-5 py-12 text-center">
      <svg
        viewBox="0 0 180 124"
        fill="none"
        aria-hidden="true"
        className="block h-auto w-44 select-none sm:w-48"
      >
        {/* Halo hangat */}
        <motion.circle
          cx="90"
          cy="58"
          r="44"
          fill="var(--landing-lamp-glow)"
          animate={reduced ? undefined : { opacity: [0.07, 0.12, 0.07] }}
          transition={
            reduced
              ? undefined
              : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
          }
        />

        <ellipse
          cx="90"
          cy="114"
          rx="54"
          ry="5"
          fill="var(--landing-fg)"
          fillOpacity="0.07"
        />

        {/* Papan buletin kosong */}
        <motion.g
          animate={reduced ? undefined : { y: [-2, 2, -2] }}
          transition={
            reduced
              ? undefined
              : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <rect
            x="48"
            y="20"
            width="84"
            height="74"
            rx="9"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <path
            d="M48 29C48 24.0294 52.0294 20 57 20H123C127.971 20 132 24.0294 132 29V36H48V29Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <circle cx="62" cy="28" r="2.6" fill="var(--landing-lamp-glow)" />
          <circle cx="118" cy="28" r="2.6" fill="var(--landing-lamp-glow)" />

          {/* Kertas kosong bergoyang halus */}
          <motion.g
            style={{ transformOrigin: "90px 64px" }}
            animate={reduced ? undefined : { rotate: [-1.5, 1.5, -1.5] }}
            transition={
              reduced
                ? undefined
                : { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <rect
              x="60"
              y="44"
              width="60"
              height="40"
              rx="5"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="1.8"
            />
            <line
              x1="68"
              y1="56"
              x2="112"
              y2="56"
              stroke="var(--landing-wood)"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="3 3"
            />
            <line
              x1="68"
              y1="67"
              x2="98"
              y2="67"
              stroke="var(--landing-wood)"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="3 3"
            />
            <line
              x1="68"
              y1="77"
              x2="104"
              y2="77"
              stroke="var(--landing-wood)"
              strokeOpacity="0.35"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="3 3"
            />
          </motion.g>
        </motion.g>

        {/* Pesawat kertas kecil melayang */}
        <motion.g
          animate={reduced ? undefined : { y: [-2.5, 2, -2.5], x: [0, 2, 0] }}
          transition={
            reduced
              ? undefined
              : {
                  duration: 3.6,
                  delay: 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <path
            d="M142 30L164 22L157 40L151 32L142 30Z"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M151 32L164 22"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Sparkle berkelip */}
        <motion.path
          d="M26 26L28 31L33 33L28 35L26 40L24 35L19 33L24 31Z"
          fill="var(--landing-lamp-glow)"
          style={{ transformOrigin: "26px 33px" }}
          animate={
            reduced
              ? undefined
              : { scale: [0.82, 1.15, 0.82], opacity: [0.5, 1, 0.5] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
          }
        />
      </svg>

      <p className="mt-4 font-display text-xl font-normal text-landing-fg">
        Belum ada berita untuk ditampilkan
      </p>
      <p className="mt-1.5 max-w-sm text-pretty text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
        Berita terbaru dari pengurus PPI Bartın akan muncul di sini begitu
        dipublikasikan. Sementara itu, kamu bisa melihat agenda kegiatan kami.
      </p>
      <Button
        render={<Link href="/acara" />}
        size="sm"
        className="group mt-5 h-9 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-9"
      >
        Lihat agenda kegiatan
        <span className="ml-1 flex size-6 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
          <IconArrowRight
            aria-hidden
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </Button>
    </div>
  );
}
