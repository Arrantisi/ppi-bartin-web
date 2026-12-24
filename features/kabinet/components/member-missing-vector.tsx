"use client";

import { motion, useReducedMotion } from "motion/react";

export function MemberMissingVector() {
  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 200 132"
      fill="none"
      aria-hidden="true"
      className="mx-auto block h-auto w-48 select-none sm:w-56"
    >
      {/* Halo cahaya hangat */}
      <motion.circle
        cx="100"
        cy="64"
        r="48"
        fill="var(--landing-lamp-glow)"
        animate={reduced ? undefined : { opacity: [0.07, 0.12, 0.07] }}
        transition={
          reduced
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Jalur putus-putus dekoratif */}
      <motion.path
        d="M12 104C46 112 76 116 108 114C138 112 162 102 188 86"
        stroke="var(--landing-fg)"
        strokeOpacity="0.22"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="3 7"
        animate={reduced ? undefined : { strokeDashoffset: [0, -40] }}
        transition={
          reduced
            ? undefined
            : { duration: 5, repeat: Infinity, ease: "linear" }
        }
      />

      <ellipse
        cx="100"
        cy="121"
        rx="54"
        ry="5"
        fill="var(--landing-fg)"
        fillOpacity="0.07"
      />

      {/* Kartu profil belakang */}
      <g transform="rotate(-6 100 64)">
        <rect
          x="56"
          y="26"
          width="98"
          height="78"
          rx="9"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.1"
        />
        <rect
          x="68"
          y="40"
          width="34"
          height="5"
          rx="2.5"
          fill="var(--landing-ink)"
          fillOpacity="0.18"
        />
      </g>

      {/* Kartu profil utama kosong */}
      <motion.g
        animate={reduced ? undefined : { y: [-2.5, 2.5, -2.5] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <g transform="rotate(2.5 100 64)">
          <rect
            x="48"
            y="20"
            width="106"
            height="84"
            rx="10"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />

          {/* Pita atas burgundy */}
          <rect
            x="60"
            y="30"
            width="36"
            height="10"
            rx="5"
            fill="var(--landing-burgundy)"
          />
          <rect
            x="104"
            y="32.5"
            width="38"
            height="4.5"
            rx="2.25"
            fill="var(--landing-wood)"
            fillOpacity="0.45"
          />

          {/* Lingkaran avatar putus-putus + tanda tanya */}
          <circle
            cx="78"
            cy="68"
            r="17"
            fill="var(--landing-cream-soft)"
            fillOpacity="0.7"
            stroke="var(--landing-wood)"
            strokeOpacity="0.65"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          <text
            x="78"
            y="75"
            textAnchor="middle"
            fill="var(--landing-wood)"
            fillOpacity="0.7"
            fontSize="20"
            fontWeight="700"
            fontFamily="var(--font-display)"
          >
            ?
          </text>

          {/* Baris biodata kosong */}
          <rect
            x="103"
            y="55"
            width="39"
            height="6"
            rx="3"
            fill="var(--landing-ink)"
            fillOpacity="0.55"
          />
          <rect
            x="103"
            y="66"
            width="30"
            height="4.5"
            rx="2.25"
            fill="var(--landing-wood)"
            fillOpacity="0.45"
          />
          <rect
            x="103"
            y="75"
            width="22"
            height="4.5"
            rx="2.25"
            fill="var(--landing-wood)"
            fillOpacity="0.3"
          />
          <rect
            x="60"
            y="92"
            width="82"
            height="3.5"
            rx="1.75"
            fill="var(--landing-ink)"
            fillOpacity="0.18"
          />
        </g>
      </motion.g>

      {/* Sparkle berkelip */}
      <motion.path
        d="M167 20L169.2 25.8L175 28L169.2 30.2L167 36L164.8 30.2L159 28L164.8 25.8Z"
        fill="var(--landing-lamp-glow)"
        style={{ transformOrigin: "167px 28px" }}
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
        cx="30"
        cy="36"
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
