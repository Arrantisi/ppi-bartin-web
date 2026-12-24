"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Ilustrasi vektor 2D beranimasi kotak suara untuk state "Belum ada pemilihan".
 */
export function PemilihanEmptyVector() {
  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 200 132"
      fill="none"
      aria-hidden="true"
      className="mx-auto block h-auto w-44 select-none sm:w-52"
    >
      {/* Halo cahaya hangat */}
      <motion.circle
        cx="100"
        cy="68"
        r="46"
        fill="var(--landing-lamp-glow)"
        animate={reduced ? undefined : { opacity: [0.07, 0.13, 0.07] }}
        transition={
          reduced
            ? undefined
            : { duration: 5.2, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Jalur putus-putus */}
      <motion.path
        d="M16 106C50 114 84 116 116 112C146 108 168 98 188 84"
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

      {/* Bayangan dasar */}
      <ellipse
        cx="100"
        cy="120"
        rx="54"
        ry="5"
        fill="var(--landing-fg)"
        fillOpacity="0.08"
      />

      {/* Surat suara melayang di atas celah kotak */}
      <motion.g
        animate={reduced ? undefined : { y: [-3, 3, -3] }}
        transition={
          reduced
            ? undefined
            : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <g transform="rotate(-6 100 36)">
          <rect
            x="78"
            y="16"
            width="44"
            height="34"
            rx="6"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />
          <path
            d="M92 33L97 38L108 27"
            stroke="var(--landing-burgundy)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </motion.g>

      {/* Tutup kotak suara burgundy */}
      <rect
        x="48"
        y="52"
        width="104"
        height="16"
        rx="6"
        fill="var(--landing-burgundy)"
        stroke="var(--landing-ink)"
        strokeWidth="2.2"
      />

      {/* Celah surat suara */}
      <rect
        x="76"
        y="58"
        width="48"
        height="4.5"
        rx="2.25"
        fill="var(--landing-ink)"
      />

      {/* Badan kotak suara butter cream */}
      <rect
        x="54"
        y="68"
        width="92"
        height="44"
        rx="8"
        fill="var(--landing-cream)"
        stroke="var(--landing-ink)"
        strokeWidth="2.2"
      />

      {/* Pita aksen kecil di badan kotak */}
      <rect
        x="74"
        y="83"
        width="52"
        height="5"
        rx="2.5"
        fill="var(--landing-ink)"
        fillOpacity="0.22"
      />
      <rect
        x="84"
        y="94"
        width="32"
        height="4"
        rx="2"
        fill="var(--landing-burgundy)"
        fillOpacity="0.5"
      />

      {/* Kilau bintang kanan atas */}
      <motion.path
        d="M164 28L166 33L171 35L166 37L164 42L162 37L157 35L162 33L164 28Z"
        fill="var(--landing-lamp-glow)"
        animate={
          reduced
            ? undefined
            : { scale: [0.85, 1.12, 0.85], opacity: [0.65, 1, 0.65] }
        }
        style={{ transformOrigin: "164px 35px" }}
        transition={
          reduced
            ? undefined
            : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <circle cx="34" cy="48" r="2.8" fill="var(--landing-leaf-light)" fillOpacity="0.8" />
    </svg>
  );
}
