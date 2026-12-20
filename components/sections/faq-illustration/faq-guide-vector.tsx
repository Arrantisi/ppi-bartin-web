"use client";

import { motion, useReducedMotion } from "motion/react";

export function FaqGuideVector() {
  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 360 264"
      fill="none"
      aria-hidden="true"
      className="block h-auto w-full max-w-90 select-none"
    >
      {/* Halo cahaya hangat di belakang kartu panduan */}
      <motion.circle
        cx="178"
        cy="132"
        r="104"
        fill="var(--landing-lamp-glow)"
        animate={reduced ? undefined : { opacity: [0.07, 0.11, 0.07] }}
        transition={
          reduced
            ? undefined
            : { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Orbit putus-putus yang bergerak pelan */}
      <motion.path
        d="M30 168C66 222 120 246 180 246C248 246 308 212 328 146"
        stroke="var(--landing-cream)"
        strokeOpacity="0.18"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="3 8"
        animate={reduced ? undefined : { strokeDashoffset: [0, -44] }}
        transition={
          reduced
            ? undefined
            : { duration: 6, repeat: Infinity, ease: "linear" }
        }
      />

      {/* Bayangan lantai vektor */}
      <ellipse
        cx="180"
        cy="238"
        rx="104"
        ry="8"
        fill="var(--landing-cream)"
        fillOpacity="0.07"
      />

      {/* Tumpukan kartu belakang */}
      <g transform="rotate(-7 180 128)">
        <rect
          x="84"
          y="50"
          width="196"
          height="152"
          rx="16"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.4"
        />
        <rect
          x="104"
          y="70"
          width="60"
          height="7"
          rx="3.5"
          fill="var(--landing-ink)"
          fillOpacity="0.2"
        />
        <rect
          x="104"
          y="84"
          width="42"
          height="5.5"
          rx="2.75"
          fill="var(--landing-wood)"
          fillOpacity="0.35"
        />
      </g>
      <g transform="rotate(4 180 128)">
        <rect
          x="72"
          y="46"
          width="196"
          height="152"
          rx="16"
          fill="var(--landing-cream)"
          stroke="var(--landing-ink)"
          strokeWidth="2.4"
        />
        <rect
          x="92"
          y="66"
          width="72"
          height="7"
          rx="3.5"
          fill="var(--landing-ink)"
          fillOpacity="0.22"
        />
        <rect
          x="92"
          y="80"
          width="50"
          height="5.5"
          rx="2.75"
          fill="var(--landing-wood)"
          fillOpacity="0.4"
        />
      </g>

      {/* Kartu Panduan Utama */}
      <motion.g
        animate={reduced ? undefined : { y: [-3, 3, -3] }}
        transition={
          reduced
            ? undefined
            : { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <g transform="rotate(-1.5 166 125)">
          <rect
            x="60"
            y="44"
            width="212"
            height="162"
            rx="18"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.6"
          />

          {/* Kepala kartu burgundy */}
          <path
            d="M60 62C60 52.0589 68.0589 44 78 44H254C263.941 44 272 52.0589 272 62V78H60V62Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.6"
          />
          <text
            x="76"
            y="65.5"
            fill="var(--landing-cream)"
            fontSize="8"
            fontWeight="700"
            letterSpacing="0.14em"
            fontFamily="var(--font-mono)"
          >
            PANDUAN
          </text>
          <rect
            x="222"
            y="53"
            width="36"
            height="16"
            rx="8"
            fill="var(--landing-cream)"
            fillOpacity="0.18"
          />
          <text
            x="240"
            y="64"
            textAnchor="middle"
            fill="var(--landing-cream)"
            fontSize="7.5"
            fontWeight="700"
            letterSpacing="0.08em"
            fontFamily="var(--font-mono)"
          >
            06
          </text>

          {/* Isi baris panduan */}
          <rect
            x="76"
            y="94"
            width="102"
            height="8"
            rx="4"
            fill="var(--landing-ink)"
          />
          <rect
            x="76"
            y="108"
            width="78"
            height="5.5"
            rx="2.75"
            fill="var(--landing-ink)"
            fillOpacity="0.55"
          />
          <line
            x1="76"
            y1="126"
            x2="184"
            y2="126"
            stroke="var(--landing-wood)"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeDasharray="3 4"
          />
          <rect
            x="76"
            y="136"
            width="88"
            height="6"
            rx="3"
            fill="var(--landing-ink)"
            fillOpacity="0.65"
          />
          <rect
            x="76"
            y="148"
            width="64"
            height="5"
            rx="2.5"
            fill="var(--landing-wood)"
            fillOpacity="0.5"
          />
          <rect
            x="76"
            y="162"
            width="52"
            height="5"
            rx="2.5"
            fill="var(--landing-wood)"
            fillOpacity="0.35"
          />
        </g>
      </motion.g>

      {/* Lencana Tanda Tanya Burgundy */}
      <motion.g
        style={{ transformOrigin: "252px 184px" }}
        animate={
          reduced
            ? undefined
            : { scale: [1, 1.07, 1], rotate: [-2, 2, -2] }
        }
        transition={
          reduced
            ? undefined
            : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <circle
          cx="252"
          cy="184"
          r="32"
          fill="var(--landing-burgundy)"
          stroke="var(--landing-ink)"
          strokeWidth="2.6"
        />
        <circle
          cx="252"
          cy="184"
          r="25"
          stroke="var(--landing-cream)"
          strokeOpacity="0.24"
          strokeWidth="1.5"
          strokeDasharray="2 4"
        />
        <text
          x="252"
          y="196"
          textAnchor="middle"
          fill="var(--landing-cream)"
          fontSize="34"
          fontWeight="600"
          fontFamily="var(--font-fraunces)"
        >
          ?
        </text>
      </motion.g>

      {/* Gelembung "sedang bertanya" melayang di kanan atas */}
      <motion.g
        animate={reduced ? undefined : { y: [-3, 2, -3] }}
        transition={
          reduced
            ? undefined
            : { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <path
          d="M264 14H326A14 14 0 0 1 340 28V40A14 14 0 0 1 326 54H292L280 66L282 54H264A14 14 0 0 1 250 40V28A14 14 0 0 1 264 14Z"
          fill="var(--landing-surface)"
          stroke="var(--landing-cream)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {[284, 295, 306].map((cx, idx) => (
          <motion.circle
            key={cx}
            cx={cx}
            cy="34"
            r="3"
            fill="var(--landing-lamp-glow)"
            animate={
              reduced
                ? undefined
                : { opacity: [0.3, 1, 0.3], y: [0, -2, 0] }
            }
            transition={
              reduced
                ? undefined
                : {
                    duration: 1.5,
                    delay: idx * 0.18,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            opacity={reduced ? 0.85 : undefined}
          />
        ))}
      </motion.g>

      {/* Kartu centang kecil melayang di kiri bawah */}
      <motion.g
        animate={reduced ? undefined : { y: [2, -2, 2] }}
        transition={
          reduced
            ? undefined
            : {
                duration: 3.8,
                delay: 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        <rect
          x="16"
          y="174"
          width="92"
          height="34"
          rx="12"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.4"
        />
        <circle
          cx="34"
          cy="191"
          r="8"
          fill="var(--landing-leaf)"
          stroke="var(--landing-ink)"
          strokeWidth="1.8"
        />
        <path
          d="M30.5 191L33 193.5L38 188.5"
          stroke="var(--landing-cream)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="48"
          y="184"
          width="44"
          height="5.5"
          rx="2.75"
          fill="var(--landing-ink)"
        />
        <rect
          x="48"
          y="194"
          width="30"
          height="4.5"
          rx="2.25"
          fill="var(--landing-wood)"
          fillOpacity="0.5"
        />
      </motion.g>

      {/* Bintang sparkle berkelip */}
      <motion.path
        d="M306 82L308.6 88.9L315.5 91.5L308.6 94.1L306 101L303.4 94.1L296.5 91.5L303.4 88.9Z"
        fill="var(--landing-lamp-glow)"
        style={{ transformOrigin: "306px 91.5px" }}
        animate={
          reduced
            ? undefined
            : { scale: [0.8, 1.15, 0.8], opacity: [0.5, 1, 0.5] }
        }
        transition={
          reduced
            ? undefined
            : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.path
        d="M48 50L50 55L55 57L50 59L48 64L46 59L41 57L46 55Z"
        fill="var(--landing-leaf-light)"
        style={{ transformOrigin: "48px 57px" }}
        animate={
          reduced
            ? undefined
            : { scale: [0.85, 1.12, 0.85], opacity: [0.55, 1, 0.55] }
        }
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
