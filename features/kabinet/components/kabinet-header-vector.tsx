"use client";

import { motion, useReducedMotion } from "motion/react";

export function KabinetHeaderVector() {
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
        cx="110"
        cy="60"
        r="48"
        fill="var(--landing-lamp-glow)"
        animate={reduced ? undefined : { opacity: [0.06, 0.11, 0.06] }}
        transition={
          reduced
            ? undefined
            : { duration: 5.4, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Jalur cabang putus-putus menghubungkan kartu ke pusat kabinet */}
      <motion.path
        d="M52 78C68 58 84 44 110 38C136 44 152 58 168 78"
        stroke="var(--landing-fg)"
        strokeOpacity="0.28"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="3 6"
        animate={reduced ? undefined : { strokeDashoffset: [0, -36] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.6, repeat: Infinity, ease: "linear" }
        }
      />
      <motion.path
        d="M110 46V74"
        stroke="var(--landing-lamp-glow)"
        strokeOpacity="0.55"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="2 5"
        animate={reduced ? undefined : { strokeDashoffset: [0, -28] }}
        transition={
          reduced
            ? undefined
            : { duration: 3.6, repeat: Infinity, ease: "linear" }
        }
      />

      {/* Kartu kiri (departemen) */}
      <motion.g
        animate={reduced ? undefined : { y: [-2, 2, -2] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <g transform="rotate(-4 46 86)">
          <rect
            x="20"
            y="68"
            width="52"
            height="36"
            rx="7"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2.1"
          />
          <circle
            cx="33"
            cy="82"
            r="6.5"
            fill="var(--landing-burgundy)"
          />
          <rect
            x="44"
            y="78"
            width="20"
            height="4.2"
            rx="2.1"
            fill="var(--landing-ink)"
            fillOpacity="0.72"
          />
          <rect
            x="44"
            y="85.5"
            width="14"
            height="3.6"
            rx="1.8"
            fill="var(--landing-wood)"
            fillOpacity="0.55"
          />
          <rect
            x="27"
            y="95"
            width="37"
            height="3.2"
            rx="1.6"
            fill="var(--landing-ink)"
            fillOpacity="0.22"
          />
        </g>
      </motion.g>

      {/* Kartu kanan (departemen) */}
      <motion.g
        animate={reduced ? undefined : { y: [2, -2, 2] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.8, delay: 0.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <g transform="rotate(4 174 86)">
          <rect
            x="148"
            y="68"
            width="52"
            height="36"
            rx="7"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2.1"
          />
          <circle cx="161" cy="82" r="6.5" fill="var(--landing-leaf)" />
          <rect
            x="172"
            y="78"
            width="20"
            height="4.2"
            rx="2.1"
            fill="var(--landing-ink)"
            fillOpacity="0.72"
          />
          <rect
            x="172"
            y="85.5"
            width="14"
            height="3.6"
            rx="1.8"
            fill="var(--landing-wood)"
            fillOpacity="0.55"
          />
          <rect
            x="155"
            y="95"
            width="37"
            height="3.2"
            rx="1.6"
            fill="var(--landing-ink)"
            fillOpacity="0.22"
          />
        </g>
      </motion.g>

      {/* Kartu utama tengah (anggota pengurus) */}
      <motion.g
        animate={reduced ? undefined : { y: [-2.5, 2.5, -2.5] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <rect
          x="74"
          y="64"
          width="72"
          height="44"
          rx="8"
          fill="var(--landing-cream)"
          stroke="var(--landing-ink)"
          strokeWidth="2.3"
        />
        <circle cx="92" cy="83" r="9" fill="var(--landing-burgundy)" />
        <circle cx="92" cy="80.5" r="3" fill="var(--landing-cream)" />
        <path
          d="M86.5 89.2C87.8 86.2 96.2 86.2 97.5 89.2"
          stroke="var(--landing-cream)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="107"
          y="75"
          width="30"
          height="5"
          rx="2.5"
          fill="var(--landing-ink)"
        />
        <rect
          x="107"
          y="83.5"
          width="22"
          height="4"
          rx="2"
          fill="var(--landing-wood)"
          fillOpacity="0.6"
        />
        <rect
          x="84"
          y="97"
          width="52"
          height="4"
          rx="2"
          fill="var(--landing-lamp-glow)"
          fillOpacity="0.45"
        />
      </motion.g>

      {/* Node pusat PPI Bartın di atas */}
      <motion.g
        animate={reduced ? undefined : { scale: [0.98, 1.03, 0.98] }}
        style={{ transformOrigin: "110px 32px" }}
        transition={
          reduced
            ? undefined
            : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <rect
          x="84"
          y="18"
          width="52"
          height="26"
          rx="13"
          fill="var(--landing-burgundy)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />
        <text
          x="110"
          y="34"
          textAnchor="middle"
          fill="var(--landing-cream)"
          fontSize="7.4"
          fontWeight="800"
          letterSpacing="0.12em"
          fontFamily="var(--font-mono)"
        >
          KABINET
        </text>
      </motion.g>

      {/* Sparkle berkelip */}
      <motion.path
        d="M188 18L190.2 23.8L196 26L190.2 28.2L188 34L185.8 28.2L180 26L185.8 23.8Z"
        fill="var(--landing-lamp-glow)"
        style={{ transformOrigin: "188px 26px" }}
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

      {/* Titik penghias kiri */}
      <motion.circle
        cx="26"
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
