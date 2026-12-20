"use client";

import { motion, useReducedMotion } from "motion/react";

export function EventMissingVector() {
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

      {/* Jalur waktu putus-putus dekoratif */}
      <motion.path
        d="M12 104C46 112 76 116 108 114C138 112 162 102 188 86"
        stroke="var(--landing-cream)"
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
        fill="var(--landing-cream)"
        fillOpacity="0.07"
      />

      {/* Kalender belakang */}
      <g transform="rotate(-5 100 64)">
        <rect
          x="58"
          y="26"
          width="100"
          height="78"
          rx="8"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />
        <rect
          x="68"
          y="38"
          width="36"
          height="6"
          rx="3"
          fill="var(--landing-ink)"
          fillOpacity="0.18"
        />
        <rect
          x="68"
          y="50"
          width="26"
          height="5"
          rx="2.5"
          fill="var(--landing-wood)"
          fillOpacity="0.4"
        />
      </g>

      {/* Kalender meja utama butter cream */}
      <motion.g
        animate={reduced ? undefined : { y: [-2.5, 2.5, -2.5] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <g transform="rotate(3 100 64)">
          <rect
            x="50"
            y="20"
            width="106"
            height="84"
            rx="10"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <path
            d="M50 30C50 24.4772 54.4772 20 60 20H146C151.523 20 156 24.4772 156 30V38H50V30Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <line
            x1="72"
            y1="14"
            x2="72"
            y2="25"
            stroke="var(--landing-cream)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="134"
            y1="14"
            x2="134"
            y2="25"
            stroke="var(--landing-cream)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Kotak tanggal kosong dengan tanda tanya */}
          <rect
            x="62"
            y="50"
            width="82"
            height="42"
            rx="6"
            fill="var(--landing-cream-soft)"
            fillOpacity="0.55"
            stroke="var(--landing-wood)"
            strokeOpacity="0.55"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          <text
            x="103"
            y="80"
            textAnchor="middle"
            fill="var(--landing-wood)"
            fillOpacity="0.6"
            fontSize="26"
            fontWeight="700"
            fontFamily="var(--font-display)"
          >
            ?
          </text>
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
