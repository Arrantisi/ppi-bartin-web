"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Ilustrasi vektor 2D beranimasi untuk header /home/profile (desktop):
 * kartu anggota PPI Bartın berpalet butter cream & burgundy dengan lencana
 * aktif dan bintang melayang halus.
 */
export function ProfilePortalVector() {
  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 200 124"
      fill="none"
      aria-hidden="true"
      className="mx-auto block h-auto w-full select-none"
    >
      {/* Halo cahaya hangat */}
      <motion.circle
        cx="102"
        cy="62"
        r="46"
        fill="var(--landing-lamp-glow)"
        animate={reduced ? undefined : { opacity: [0.08, 0.14, 0.08] }}
        transition={
          reduced
            ? undefined
            : { duration: 5.2, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Jalur putus-putus dekoratif */}
      <motion.path
        d="M12 96C46 106 80 108 114 104C144 100 168 88 188 74"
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
        cy="112"
        rx="58"
        ry="5"
        fill="var(--landing-fg)"
        fillOpacity="0.08"
      />

      {/* Kartu belakang */}
      <g transform="rotate(-5 100 62)">
        <rect
          x="38"
          y="22"
          width="124"
          height="78"
          rx="10"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />
      </g>

      {/* Kartu identitas anggota utama */}
      <motion.g
        animate={reduced ? undefined : { y: [-2, 2, -2] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <g transform="rotate(2 100 62)">
          <rect
            x="36"
            y="18"
            width="128"
            height="80"
            rx="10"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />

          {/* Pita header burgundy */}
          <path
            d="M36 28C36 22.4772 40.4772 18 46 18H154C159.523 18 164 22.4772 164 28V35H36V28Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />
          <rect
            x="48"
            y="24.5"
            width="42"
            height="4.5"
            rx="2.25"
            fill="var(--landing-cream)"
            fillOpacity="0.82"
          />
          <circle cx="151" cy="26.5" r="2.5" fill="var(--landing-lamp-bright)" />

          {/* Foto avatar vektor di sisi kiri */}
          <circle
            cx="64"
            cy="64"
            r="16"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <circle cx="64" cy="59.5" r="5" fill="var(--landing-ink)" fillOpacity="0.75" />
          <path
            d="M53.5 74.5C55.5 69.5 59.4 67 64 67C68.6 67 72.5 69.5 74.5 74.5"
            stroke="var(--landing-ink)"
            strokeOpacity="0.75"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Detail nama & status di sisi kanan */}
          <rect
            x="90"
            y="49"
            width="54"
            height="6"
            rx="3"
            fill="var(--landing-ink)"
            fillOpacity="0.78"
          />
          <rect
            x="90"
            y="60"
            width="38"
            height="4.5"
            rx="2.25"
            fill="var(--landing-ink)"
            fillOpacity="0.28"
          />

          {/* Pill terverifikasi */}
          <rect
            x="90"
            y="71"
            width="48"
            height="14"
            rx="7"
            fill="var(--landing-leaf-light)"
            fillOpacity="0.25"
            stroke="var(--landing-leaf-light)"
            strokeWidth="1.5"
          />
          <path
            d="M97 78L99.5 80.5L104 75.5"
            stroke="var(--landing-ink)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="108"
            y="76"
            width="22"
            height="4"
            rx="2"
            fill="var(--landing-ink)"
            fillOpacity="0.62"
          />
        </g>
      </motion.g>

      {/* Kilau bintang kanan atas */}
      <motion.path
        d="M178 24L180 29L185 31L180 33L178 38L176 33L171 31L176 29L178 24Z"
        fill="var(--landing-lamp-glow)"
        animate={
          reduced
            ? undefined
            : { scale: [0.85, 1.12, 0.85], opacity: [0.65, 1, 0.65] }
        }
        style={{ transformOrigin: "178px 31px" }}
        transition={
          reduced
            ? undefined
            : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Titik aksen kecil */}
      <circle cx="22" cy="46" r="3" fill="var(--landing-burgundy-hover)" fillOpacity="0.75" />
      <circle cx="176" cy="88" r="2.5" fill="var(--landing-leaf-light)" fillOpacity="0.8" />
    </svg>
  );
}
