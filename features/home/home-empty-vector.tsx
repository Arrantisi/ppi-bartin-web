"use client";

import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";

export function HomeEmptyVector({ kind }: { kind: "Acara" | "Berita" }) {
  const reduced = Boolean(useReducedMotion());
  const isAcara = kind === "Acara";
  const href = isAcara ? "/home/acara" : "/home/berita";

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-landing-border bg-landing-bg/55 px-5 py-8 text-center">
      {isAcara ? (
        <svg
          width="144"
          height="100"
          viewBox="0 0 144 100"
          fill="none"
          aria-hidden="true"
          className="h-22 w-auto select-none"
        >
          <ellipse
            cx="72"
            cy="92"
            rx="50"
            ry="4.5"
            fill="var(--landing-fg)"
            fillOpacity="0.1"
          />
          <rect
            x="34"
            y="22"
            width="64"
            height="62"
            rx="10"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <path
            d="M34 32C34 26.4772 38.4772 22 44 22H88C93.5228 22 98 26.4772 98 32V38H34V32Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <line
            x1="50"
            y1="16"
            x2="50"
            y2="26"
            stroke="var(--landing-ink)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <line
            x1="82"
            y1="16"
            x2="82"
            y2="26"
            stroke="var(--landing-ink)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <rect
            x="46"
            y="48"
            width="12"
            height="10"
            rx="2.5"
            fill="var(--landing-ink)"
            fillOpacity="0.16"
          />
          <motion.rect
            x="64"
            y="48"
            width="12"
            height="10"
            rx="2.5"
            fill="var(--landing-leaf)"
            animate={reduced ? undefined : { opacity: [0.5, 1, 0.5] }}
            transition={
              reduced
                ? undefined
                : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <rect
            x="46"
            y="64"
            width="30"
            height="5.5"
            rx="2.75"
            fill="var(--landing-wood)"
            fillOpacity="0.45"
          />

          <motion.g
            style={{ transformOrigin: "110px 66px" }}
            animate={reduced ? undefined : { rotate: [-2.4, 2.4, -2.4] }}
            transition={
              reduced
                ? undefined
                : { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d="M109 64C101 60 97 52 99 44C106 46 109 53 109 64Z"
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
            />
            <path
              d="M111 64C119 59 123 51 121 43C114 45 111 53 111 64Z"
              fill="var(--landing-leaf-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
            />
          </motion.g>
          <path
            d="M101 66H119L117 84H103L101 66Z"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          width="144"
          height="100"
          viewBox="0 0 144 100"
          fill="none"
          aria-hidden="true"
          className="h-22 w-auto select-none"
        >
          <ellipse
            cx="72"
            cy="92"
            rx="48"
            ry="4.5"
            fill="var(--landing-fg)"
            fillOpacity="0.1"
          />
          <motion.g
            animate={reduced ? undefined : { y: [-2.5, 2, -2.5] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <rect
              x="42"
              y="14"
              width="60"
              height="50"
              rx="7"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.4"
            />
            <rect
              x="52"
              y="24"
              width="24"
              height="6"
              rx="3"
              fill="var(--landing-burgundy)"
            />
            <rect
              x="52"
              y="35"
              width="40"
              height="5"
              rx="2.5"
              fill="var(--landing-ink)"
              fillOpacity="0.7"
            />
            <rect
              x="52"
              y="45"
              width="28"
              height="4.5"
              rx="2.25"
              fill="var(--landing-wood)"
              fillOpacity="0.45"
            />
          </motion.g>
          <rect
            x="30"
            y="54"
            width="84"
            height="30"
            rx="10"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <rect
            x="42"
            y="62"
            width="60"
            height="14"
            rx="5"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
        </svg>
      )}

      <h3 className="mt-2.5 font-display text-lg font-medium text-landing-fg">
        Belum Ada {kind}
      </h3>
      <p className="mt-1 max-w-xs text-xs leading-relaxed text-landing-cream-muted">
        {isAcara
          ? "Jadwal kegiatan baru akan muncul otomatis di sini begitu dipublikasikan."
          : "Berita & pengumuman terbaru akan muncul di sini begitu diterbitkan."}
      </p>

      <Button
        render={<Link href={href} />}
        size="sm"
        variant="outline"
        className="mt-4 h-8.5 rounded-full border-landing-border bg-landing-surface px-4 text-xs text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface"
      >
        Buka Halaman {isAcara ? "Kegiatan" : "Berita"}
        <IconArrowRight aria-hidden className="size-3.5" />
      </Button>
    </div>
  );
}
