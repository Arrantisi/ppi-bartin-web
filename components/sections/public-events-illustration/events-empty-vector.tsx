"use client";

import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";

export function EventsEmptyVector() {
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

        {/* Kalender meja kosong */}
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
            height="78"
            rx="10"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <path
            d="M48 30C48 24.4772 52.4772 20 58 20H122C127.523 20 132 24.4772 132 30V38H48V30Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <line
            x1="64"
            y1="14"
            x2="64"
            y2="25"
            stroke="var(--landing-cream)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <line
            x1="116"
            y1="14"
            x2="116"
            y2="25"
            stroke="var(--landing-cream)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Slot tanggal kosong putus-putus */}
          <rect
            x="60"
            y="48"
            width="20"
            height="14"
            rx="3.5"
            fill="var(--landing-ink)"
            fillOpacity="0.1"
          />
          <rect
            x="86"
            y="48"
            width="20"
            height="14"
            rx="3.5"
            fill="var(--landing-ink)"
            fillOpacity="0.1"
          />
          <rect
            x="112"
            y="48"
            width="8"
            height="14"
            rx="3.5"
            fill="var(--landing-ink)"
            fillOpacity="0.1"
          />
          <rect
            x="60"
            y="68"
            width="60"
            height="18"
            rx="4"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-wood)"
            strokeOpacity="0.55"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />

          <rect
            x="66"
            y="84"
            width="24"
            height="5"
            rx="2.5"
            fill="var(--landing-wood)"
            fillOpacity="0.4"
          />
        </motion.g>

        {/* Halaman catatan kecil di samping */}
        <motion.g
          style={{ transformOrigin: "146px 84px" }}
          animate={reduced ? undefined : { rotate: [-2.5, 2.5, -2.5] }}
          transition={
            reduced
              ? undefined
              : {
                  duration: 4.2,
                  delay: 0.25,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <rect
            x="136"
            y="64"
            width="24"
            height="30"
            rx="5"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <line
            x1="142"
            y1="73"
            x2="154"
            y2="73"
            stroke="var(--landing-wood)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="142"
            y1="80"
            x2="150"
            y2="80"
            stroke="var(--landing-wood)"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Sparkle berkelip */}
        <motion.path
          d="M28 24L30.2 29.8L36 32L30.2 34.2L28 40L25.8 34.2L20 32L25.8 29.8Z"
          fill="var(--landing-lamp-glow)"
          style={{ transformOrigin: "28px 32px" }}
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
        Belum ada acara untuk ditampilkan
      </p>
      <p className="mt-1.5 max-w-sm text-pretty text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
        Jadwal kegiatan PPI Bartın akan muncul di sini begitu dipublikasikan.
        Silakan kembali lagi nanti atau buat acara pertama.
      </p>
      <Button
        render={<Link href="/login" />}
        size="sm"
        className="group mt-5 h-9 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-9"
      >
        Buat acara pertama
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
