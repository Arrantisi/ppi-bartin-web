"use client";

import { motion, useReducedMotion } from "motion/react";

export function NewsBulletinVector() {
  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 220 120"
      fill="none"
      aria-hidden="true"
      className="block h-auto w-full select-none"
    >
      {/* Halo cahaya hangat */}
      <motion.circle
        cx="112"
        cy="60"
        r="46"
        fill="var(--landing-lamp-glow)"
        animate={reduced ? undefined : { opacity: [0.07, 0.11, 0.07] }}
        transition={
          reduced
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Jalur kabar putus-putus */}
      <motion.path
        d="M10 92C38 46 86 22 146 28"
        stroke="var(--landing-cream)"
        strokeOpacity="0.24"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="3 6"
        animate={reduced ? undefined : { strokeDashoffset: [0, -36] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.5, repeat: Infinity, ease: "linear" }
        }
      />

      {/* Lembar belakang buletin */}
      <g transform="rotate(-5 108 66)">
        <rect
          x="56"
          y="30"
          width="102"
          height="74"
          rx="8"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />
        <rect
          x="66"
          y="42"
          width="42"
          height="6"
          rx="3"
          fill="var(--landing-ink)"
          fillOpacity="0.2"
        />
        <rect
          x="66"
          y="54"
          width="30"
          height="5"
          rx="2.5"
          fill="var(--landing-wood)"
          fillOpacity="0.35"
        />
      </g>

      {/* Lembar buletin utama butter cream */}
      <motion.g
        animate={reduced ? undefined : { y: [-2.5, 2.5, -2.5] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <g transform="rotate(2 112 62)">
          <rect
            x="60"
            y="24"
            width="104"
            height="78"
            rx="9"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />

          {/* Pita masthead burgundy */}
          <rect
            x="70"
            y="34"
            width="44"
            height="14"
            rx="4"
            fill="var(--landing-burgundy)"
          />
          <text
            x="92"
            y="44"
            textAnchor="middle"
            fill="var(--landing-cream)"
            fontSize="6.8"
            fontWeight="800"
            letterSpacing="0.1em"
            fontFamily="var(--font-mono)"
          >
            KABAR
          </text>
          <rect
            x="124"
            y="38"
            width="28"
            height="5"
            rx="2.5"
            fill="var(--landing-wood)"
            fillOpacity="0.45"
          />

          {/* Blok foto berita */}
          <rect
            x="70"
            y="54"
            width="40"
            height="24"
            rx="5"
            fill="var(--landing-wood)"
            fillOpacity="0.45"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
          />
          <circle cx="82" cy="64" r="4.5" fill="var(--landing-lamp-glow)" />
          <path
            d="M74 75L85 66L92 72L100 64L106 75H74Z"
            fill="var(--landing-leaf)"
          />

          {/* Judul & baris berita */}
          <rect
            x="118"
            y="54"
            width="38"
            height="6"
            rx="3"
            fill="var(--landing-ink)"
          />
          <rect
            x="118"
            y="64"
            width="32"
            height="5"
            rx="2.5"
            fill="var(--landing-ink)"
            fillOpacity="0.6"
          />
          <rect
            x="118"
            y="73"
            width="24"
            height="5"
            rx="2.5"
            fill="var(--landing-wood)"
            fillOpacity="0.5"
          />

          {/* Baris kolom bawah */}
          <rect
            x="70"
            y="86"
            width="86"
            height="4.5"
            rx="2.25"
            fill="var(--landing-ink)"
            fillOpacity="0.45"
          />
          <rect
            x="70"
            y="94"
            width="64"
            height="4"
            rx="2"
            fill="var(--landing-wood)"
            fillOpacity="0.35"
          />
        </g>
      </motion.g>

      {/* Sparkle berkelip */}
      <motion.path
        d="M182 16L184.2 21.8L190 24L184.2 26.2L182 32L179.8 26.2L174 24L179.8 21.8Z"
        fill="var(--landing-lamp-glow)"
        style={{ transformOrigin: "182px 24px" }}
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

      {/* Titik kecil penghias */}
      <motion.circle
        cx="24"
        cy="34"
        r="2.8"
        fill="var(--landing-leaf-light)"
        animate={reduced ? undefined : { opacity: [0.45, 1, 0.45] }}
        transition={
          reduced
            ? undefined
            : {
                duration: 2.8,
                delay: 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      />
    </svg>
  );
}
