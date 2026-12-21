"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Ilustrasi vektor 2D beranimasi untuk header /home/finance:
 * buku besar kas terbuka berpalet butter cream & burgundy, grafik batang
 * ringkasan, stempel transparan, dan koin melayang halus.
 */
export function FinancePortalVector() {
  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 220 136"
      fill="none"
      aria-hidden="true"
      className="mx-auto block h-auto w-full select-none"
    >
      {/* Halo cahaya hangat */}
      <motion.circle
        cx="112"
        cy="68"
        r="50"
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
        d="M14 106C50 116 86 118 122 114C154 110 182 98 206 80"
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
        cx="110"
        cy="122"
        rx="66"
        ry="5.5"
        fill="var(--landing-fg)"
        fillOpacity="0.08"
      />

      {/* Lembar belakang (bayangan kertas) */}
      <g transform="rotate(-4 110 68)">
        <rect
          x="44"
          y="24"
          width="132"
          height="84"
          rx="10"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />
      </g>

      {/* Buku besar kas utama */}
      <motion.g
        animate={reduced ? undefined : { y: [-2, 2, -2] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <g transform="rotate(1.5 110 68)">
          {/* Sampul & halaman butter cream */}
          <rect
            x="40"
            y="20"
            width="138"
            height="86"
            rx="10"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />

          {/* Header pita burgundy */}
          <path
            d="M40 30C40 24.4772 44.4772 20 50 20H168C173.523 20 178 24.4772 178 30V36H40V30Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />

          {/* Titik indikator header */}
          <circle cx="52" cy="28" r="2.4" fill="var(--landing-lamp-bright)" />
          <circle cx="61" cy="28" r="2.4" fill="var(--landing-cream)" fillOpacity="0.7" />
          <rect
            x="130"
            y="25.5"
            width="36"
            height="5"
            rx="2.5"
            fill="var(--landing-cream)"
            fillOpacity="0.3"
          />

          {/* Garis lipatan tengah buku */}
          <line
            x1="109"
            y1="38"
            x2="109"
            y2="104"
            stroke="var(--landing-ink)"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />

          {/* Halaman kiri: baris buku besar */}
          <rect
            x="52"
            y="46"
            width="28"
            height="5"
            rx="2.5"
            fill="var(--landing-ink)"
            fillOpacity="0.72"
          />
          <rect
            x="52"
            y="57"
            width="44"
            height="4"
            rx="2"
            fill="var(--landing-ink)"
            fillOpacity="0.22"
          />
          <rect
            x="52"
            y="66"
            width="36"
            height="4"
            rx="2"
            fill="var(--landing-ink)"
            fillOpacity="0.22"
          />

          {/* Badge centang transparan */}
          <rect
            x="52"
            y="78"
            width="46"
            height="17"
            rx="5"
            fill="var(--landing-leaf-light)"
            fillOpacity="0.22"
            stroke="var(--landing-leaf-light)"
            strokeWidth="1.6"
          />
          <path
            d="M59 86.5L62 89.5L67.5 83.5"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="72"
            y="84.5"
            width="20"
            height="4"
            rx="2"
            fill="var(--landing-ink)"
            fillOpacity="0.6"
          />

          {/* Halaman kanan: grafik batang kas */}
          <rect
            x="120"
            y="46"
            width="34"
            height="5"
            rx="2.5"
            fill="var(--landing-burgundy)"
            fillOpacity="0.82"
          />
          <line
            x1="120"
            y1="94"
            x2="166"
            y2="94"
            stroke="var(--landing-ink)"
            strokeOpacity="0.24"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          <motion.rect
            x="123"
            y="74"
            width="8"
            height="20"
            rx="2.5"
            fill="var(--landing-wood)"
            stroke="var(--landing-ink)"
            strokeWidth="1.4"
            animate={reduced ? undefined : { scaleY: [1, 0.86, 1] }}
            style={{ transformOrigin: "127px 94px" }}
            transition={
              reduced
                ? undefined
                : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <motion.rect
            x="136"
            y="62"
            width="8"
            height="32"
            rx="2.5"
            fill="var(--landing-leaf-light)"
            stroke="var(--landing-ink)"
            strokeWidth="1.4"
            animate={reduced ? undefined : { scaleY: [1, 1.08, 1] }}
            style={{ transformOrigin: "140px 94px" }}
            transition={
              reduced
                ? undefined
                : {
                    duration: 3.4,
                    delay: 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          />
          <motion.rect
            x="149"
            y="55"
            width="8"
            height="39"
            rx="2.5"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="1.4"
            animate={reduced ? undefined : { scaleY: [1, 0.92, 1] }}
            style={{ transformOrigin: "153px 94px" }}
            transition={
              reduced
                ? undefined
                : {
                    duration: 3.4,
                    delay: 0.7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          />
        </g>
      </motion.g>

      {/* Koin mengambang di kiri atas */}
      <motion.g
        animate={reduced ? undefined : { y: [2, -3.5, 2], rotate: [-4, 4, -4] }}
        style={{ transformOrigin: "30px 42px" }}
        transition={
          reduced
            ? undefined
            : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <circle
          cx="30"
          cy="42"
          r="11"
          fill="var(--landing-lamp-bright)"
          stroke="var(--landing-ink)"
          strokeWidth="2"
        />
        <circle
          cx="30"
          cy="42"
          r="6.5"
          stroke="var(--landing-ink)"
          strokeOpacity="0.35"
          strokeWidth="1.3"
        />
        <path
          d="M28.5 38.5V45.5M28.5 45.5H32.5M26.8 41.2L31.5 39.8"
          stroke="var(--landing-ink)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Kilau bintang kanan atas */}
      <motion.path
        d="M194 26L196 31.5L201.5 33.5L196 35.5L194 41L192 35.5L186.5 33.5L192 31.5L194 26Z"
        fill="var(--landing-lamp-glow)"
        animate={reduced ? undefined : { scale: [0.85, 1.12, 0.85], opacity: [0.65, 1, 0.65] }}
        style={{ transformOrigin: "194px 33.5px" }}
        transition={
          reduced
            ? undefined
            : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Titik aksen kecil */}
      <circle cx="192" cy="96" r="3" fill="var(--landing-burgundy-hover)" fillOpacity="0.7" />
      <circle cx="24" cy="84" r="2.5" fill="var(--landing-leaf-light)" fillOpacity="0.8" />
    </svg>
  );
}
