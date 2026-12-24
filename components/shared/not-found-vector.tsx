"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Ilustrasi vektor 2D beranimasi untuk halaman 404:
 * peta lipat butter cream dengan jalur terputus, kompas bergerak mencari arah,
 * ranting daun Bartın, dan kilau lampu hangat.
 */
export function NotFoundVector() {
  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 280 184"
      fill="none"
      aria-hidden="true"
      className="mx-auto block h-auto w-60 select-none sm:w-72"
    >
      {/* Halo cahaya hangat di latar */}
      <motion.circle
        cx="140"
        cy="92"
        r="74"
        fill="var(--landing-lamp-glow)"
        animate={reduced ? undefined : { opacity: [0.07, 0.13, 0.07] }}
        transition={
          reduced
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Jalur navigasi putus-putus yang mengalir pelan */}
      <motion.path
        d="M16 142C56 156 96 162 140 156C188 150 228 134 264 106"
        stroke="var(--landing-fg)"
        strokeOpacity="0.22"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 8"
        animate={reduced ? undefined : { strokeDashoffset: [0, -48] }}
        transition={
          reduced
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: "linear" }
        }
      />

      {/* Bayangan lantai vektor */}
      <ellipse
        cx="140"
        cy="168"
        rx="82"
        ry="6"
        fill="var(--landing-fg)"
        fillOpacity="0.08"
      />

      {/* Lembar peta belakang (kedalaman lapis kertas) */}
      <g transform="rotate(-6 140 90)">
        <rect
          x="64"
          y="34"
          width="148"
          height="104"
          rx="12"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />
        <rect
          x="78"
          y="50"
          width="46"
          height="6"
          rx="3"
          fill="var(--landing-ink)"
          fillOpacity="0.18"
        />
        <rect
          x="78"
          y="63"
          width="32"
          height="5"
          rx="2.5"
          fill="var(--landing-wood)"
          fillOpacity="0.4"
        />
      </g>

      {/* Peta utama butter cream mengambang pelan */}
      <motion.g
        animate={reduced ? undefined : { y: [-2.5, 2.5, -2.5] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <g transform="rotate(2.5 140 90)">
          <rect
            x="58"
            y="24"
            width="156"
            height="112"
            rx="14"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />

          {/* Garis lipatan tengah peta */}
          <line
            x1="136"
            y1="26"
            x2="136"
            y2="134"
            stroke="var(--landing-wood)"
            strokeOpacity="0.32"
            strokeWidth="1.6"
            strokeDasharray="3 4"
          />

          {/* Pita kode 404 burgundy */}
          <rect
            x="72"
            y="36"
            width="52"
            height="22"
            rx="6"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <text
            x="98"
            y="51"
            textAnchor="middle"
            fill="var(--landing-cream)"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="1.5"
            fontFamily="var(--font-mono)"
          >
            404
          </text>

          {/* Bar info di kanan atas peta */}
          <rect
            x="148"
            y="39"
            width="50"
            height="5.5"
            rx="2.75"
            fill="var(--landing-wood)"
            fillOpacity="0.5"
          />
          <rect
            x="148"
            y="49"
            width="34"
            height="4.5"
            rx="2.25"
            fill="var(--landing-wood)"
            fillOpacity="0.32"
          />

          {/* Panel peta dengan rute buntu */}
          <rect
            x="72"
            y="68"
            width="128"
            height="54"
            rx="8"
            fill="var(--landing-cream-soft)"
            fillOpacity="0.65"
            stroke="var(--landing-wood)"
            strokeOpacity="0.45"
            strokeWidth="1.6"
          />

          {/* Garis topografi / jalan halus */}
          <path
            d="M82 86H118M152 80H188M82 108H106"
            stroke="var(--landing-wood)"
            strokeOpacity="0.3"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Rute putus-putus menuju tanda tanya */}
          <path
            d="M84 102C100 98 106 80 124 84C138 87 142 104 156 100"
            stroke="var(--landing-burgundy)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />
          <circle
            cx="84"
            cy="102"
            r="3.5"
            fill="var(--landing-leaf)"
            stroke="var(--landing-ink)"
            strokeWidth="1.5"
          />
          <circle
            cx="166"
            cy="95"
            r="11"
            fill="var(--landing-cream)"
            stroke="var(--landing-burgundy)"
            strokeWidth="2"
          />
          <text
            x="166"
            y="100"
            textAnchor="middle"
            fill="var(--landing-burgundy)"
            fontSize="14"
            fontWeight="700"
            fontFamily="var(--font-display)"
          >
            ?
          </text>
        </g>
      </motion.g>

      {/* Ranting daun kecil di sisi kiri */}
      <motion.g
        style={{ transformOrigin: "44px 128px" }}
        animate={reduced ? undefined : { rotate: [-2.8, 2.8, -2.8] }}
        transition={
          reduced
            ? undefined
            : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <path
          d="M44 128C35 123 31 113 33 104C41 107 44 116 44 128Z"
          fill="var(--landing-leaf)"
          stroke="var(--landing-ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M46 128C54 122 57 113 55 105C48 108 46 117 46 128Z"
          fill="var(--landing-leaf-light)"
          stroke="var(--landing-ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Kompas pencari arah di kanan bawah */}
      <motion.g
        animate={reduced ? undefined : { y: [-2, 2, -2] }}
        transition={
          reduced
            ? undefined
            : {
                duration: 4.4,
                delay: 0.35,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        <circle
          cx="216"
          cy="122"
          r="27"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.4"
        />
        <circle
          cx="216"
          cy="122"
          r="20.5"
          fill="var(--landing-cream)"
          stroke="var(--landing-wood)"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Tanda arah mata angin */}
        <line
          x1="216"
          y1="104"
          x2="216"
          y2="107.5"
          stroke="var(--landing-burgundy)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="216"
          y1="136.5"
          x2="216"
          y2="140"
          stroke="var(--landing-wood)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1="198"
          y1="122"
          x2="201.5"
          y2="122"
          stroke="var(--landing-wood)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1="230.5"
          y1="122"
          x2="234"
          y2="122"
          stroke="var(--landing-wood)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Jarum kompas berayun mencari arah utara */}
        <motion.g
          style={{ transformOrigin: "216px 122px" }}
          animate={
            reduced ? undefined : { rotate: [-20, 24, -12, 16, -20] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 5.2, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <polygon
            points="216,107 220,122 212,122"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon
            points="216,137 220,122 212,122"
            fill="var(--landing-wood)"
            fillOpacity="0.65"
            stroke="var(--landing-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle
            cx="216"
            cy="122"
            r="3"
            fill="var(--landing-lamp-glow)"
            stroke="var(--landing-ink)"
            strokeWidth="1.5"
          />
        </motion.g>
      </motion.g>

      {/* Sparkle berkelip di kanan atas */}
      <motion.path
        d="M242 26L244.4 32.6L251 35L244.4 37.4L242 44L239.6 37.4L233 35L239.6 32.6Z"
        fill="var(--landing-lamp-glow)"
        style={{ transformOrigin: "242px 35px" }}
        animate={
          reduced
            ? undefined
            : { scale: [0.82, 1.15, 0.82], opacity: [0.5, 1, 0.5] }
        }
        transition={
          reduced
            ? undefined
            : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Titik kecil penghias di kiri atas */}
      <motion.circle
        cx="38"
        cy="42"
        r="3"
        fill="var(--landing-leaf-light)"
        animate={reduced ? undefined : { opacity: [0.45, 1, 0.45] }}
        transition={
          reduced
            ? undefined
            : {
                duration: 2.8,
                delay: 0.6,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      />
    </svg>
  );
}
