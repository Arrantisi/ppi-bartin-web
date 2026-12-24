"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { DecorIcon } from "@/components/efferd/decor-icon";
import { Button } from "@/components/ui/button";

export const DataKosong = ({
  href,
  catagory,
}: {
  catagory: "Berita" | "Acara";
  href: string;
}) => {
  const reduced = Boolean(useReducedMotion());
  const isAcara = catagory === "Acara";

  return (
    <div className="relative mt-6 flex flex-col items-center justify-center border-2 border-landing-border bg-landing-surface/80 px-6 py-12 text-center">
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

      {isAcara ? (
        <svg
          width="156"
          height="108"
          viewBox="0 0 156 108"
          fill="none"
          aria-hidden="true"
          className="h-24 w-auto select-none"
        >
          <ellipse
            cx="78"
            cy="98"
            rx="54"
            ry="5"
            fill="var(--landing-fg)"
            fillOpacity="0.1"
          />
          <rect
            x="38"
            y="24"
            width="68"
            height="64"
            rx="11"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.5"
          />
          <path
            d="M38 35C38 28.9249 42.9249 24 49 24H95C101.075 24 106 28.9249 106 35V41H38V35Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.5"
          />
          <line
            x1="54"
            y1="17"
            x2="54"
            y2="28"
            stroke="var(--landing-ink)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="90"
            y1="17"
            x2="90"
            y2="28"
            stroke="var(--landing-ink)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect
            x="50"
            y="51"
            width="13"
            height="11"
            rx="3"
            fill="var(--landing-ink)"
            fillOpacity="0.16"
          />
          <motion.rect
            x="69"
            y="51"
            width="13"
            height="11"
            rx="3"
            fill="var(--landing-leaf)"
            animate={reduced ? undefined : { opacity: [0.55, 1, 0.55] }}
            transition={
              reduced
                ? undefined
                : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <rect
            x="50"
            y="68"
            width="32"
            height="5.5"
            rx="2.75"
            fill="var(--landing-wood)"
            fillOpacity="0.45"
          />

          <motion.g
            style={{ transformOrigin: "118px 68px" }}
            animate={reduced ? undefined : { rotate: [-2.4, 2.4, -2.4] }}
            transition={
              reduced
                ? undefined
                : { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d="M117 66C109 62 105 54 107 45C114 47 117 55 117 66Z"
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="2.1"
            />
            <path
              d="M119 66C127 61 131 53 129 44C122 46 119 55 119 66Z"
              fill="var(--landing-leaf-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="2.1"
            />
          </motion.g>
          <path
            d="M109 68H127L125 88H111L109 68Z"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          width="156"
          height="108"
          viewBox="0 0 156 108"
          fill="none"
          aria-hidden="true"
          className="h-24 w-auto select-none"
        >
          <ellipse
            cx="78"
            cy="98"
            rx="52"
            ry="5"
            fill="var(--landing-fg)"
            fillOpacity="0.1"
          />
          <motion.g
            animate={reduced ? undefined : { y: [-3, 2, -3] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <rect
              x="46"
              y="14"
              width="64"
              height="54"
              rx="8"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.5"
            />
            <rect
              x="56"
              y="25"
              width="26"
              height="6"
              rx="3"
              fill="var(--landing-burgundy)"
            />
            <rect
              x="56"
              y="37"
              width="44"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.7"
            />
            <rect
              x="56"
              y="48"
              width="30"
              height="5"
              rx="2.5"
              fill="var(--landing-wood)"
              fillOpacity="0.45"
            />
          </motion.g>
          <rect
            x="34"
            y="58"
            width="88"
            height="32"
            rx="10"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.5"
          />
          <rect
            x="46"
            y="67"
            width="64"
            height="14"
            rx="5"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
        </svg>
      )}

      <h3 className="mt-3 font-display text-2xl font-normal tracking-[-0.02em] text-landing-fg">
        Belum Ada {catagory}
      </h3>
      <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
        {isAcara
          ? "Sepertinya jadwal kegiatan masih kosong. Silakan kembali lagi nanti atau buat acara baru."
          : "Sepertinya daftar berita masih kosong. Silakan kembali lagi nanti atau buat berita baru."}
      </p>

      <Button
        render={<Link href={href} />}
        className="group mt-5 h-10 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-semibold text-landing-cream hover:bg-landing-burgundy-hover sm:h-10"
      >
        Buat {catagory} Pertama
        <span className="ml-0.5 flex size-7 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
          <IconPlus
            aria-hidden
            className="size-3.5 transition-transform group-hover:rotate-90"
          />
        </span>
      </Button>
    </div>
  );
};
