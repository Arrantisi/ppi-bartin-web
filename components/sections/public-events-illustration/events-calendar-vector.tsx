"use client";

import { motion, useReducedMotion } from "motion/react";

export function EventsCalendarVector() {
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
        r="46"
        fill="var(--landing-lamp-glow)"
        animate={reduced ? undefined : { opacity: [0.07, 0.11, 0.07] }}
        transition={
          reduced
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Jalur waktu putus-putus */}
      <motion.path
        d="M12 94C40 50 88 24 148 28"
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

      {/* Kalender belakang */}
      <g transform="rotate(-5 110 66)">
        <rect
          x="58"
          y="30"
          width="100"
          height="74"
          rx="8"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />
        <rect
          x="68"
          y="42"
          width="46"
          height="6"
          rx="3"
          fill="var(--landing-ink)"
          fillOpacity="0.2"
        />
        <rect
          x="68"
          y="54"
          width="32"
          height="5"
          rx="2.5"
          fill="var(--landing-wood)"
          fillOpacity="0.35"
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
        <g transform="rotate(2 114 62)">
          <rect
            x="62"
            y="24"
            width="102"
            height="78"
            rx="10"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <path
            d="M62 34C62 28.4772 66.4772 24 72 24H154C159.523 24 164 28.4772 164 34V42H62V34Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <line
            x1="84"
            y1="18"
            x2="84"
            y2="29"
            stroke="var(--landing-cream)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="142"
            y1="18"
            x2="142"
            y2="29"
            stroke="var(--landing-cream)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Grid tanggal */}
          <rect
            x="74"
            y="52"
            width="16"
            height="12"
            rx="3"
            fill="var(--landing-ink)"
            fillOpacity="0.14"
          />
          <rect
            x="96"
            y="52"
            width="16"
            height="12"
            rx="3"
            fill="var(--landing-ink)"
            fillOpacity="0.14"
          />
          <rect
            x="118"
            y="52"
            width="16"
            height="12"
            rx="3"
            fill="var(--landing-ink)"
            fillOpacity="0.14"
          />
          <rect
            x="140"
            y="52"
            width="14"
            height="12"
            rx="3"
            fill="var(--landing-ink)"
            fillOpacity="0.14"
          />

          <rect
            x="74"
            y="70"
            width="16"
            height="12"
            rx="3"
            fill="var(--landing-ink)"
            fillOpacity="0.14"
          />
          <motion.rect
            x="96"
            y="70"
            width="16"
            height="12"
            rx="3"
            fill="var(--landing-leaf)"
            animate={reduced ? undefined : { opacity: [0.65, 1, 0.65] }}
            transition={
              reduced
                ? undefined
                : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <rect
            x="118"
            y="70"
            width="16"
            height="12"
            rx="3"
            fill="var(--landing-ink)"
            fillOpacity="0.14"
          />
          <rect
            x="140"
            y="70"
            width="14"
            height="12"
            rx="3"
            fill="var(--landing-wood)"
            fillOpacity="0.5"
          />

          <rect
            x="74"
            y="88"
            width="48"
            height="5"
            rx="2.5"
            fill="var(--landing-wood)"
            fillOpacity="0.4"
          />
          <rect
            x="128"
            y="88"
            width="26"
            height="5"
            rx="2.5"
            fill="var(--landing-wood)"
            fillOpacity="0.28"
          />
        </g>
      </motion.g>

      {/* Pin lokasi melayang */}
      <motion.g
        animate={reduced ? undefined : { y: [-2, 2, -2] }}
        transition={
          reduced
            ? undefined
            : {
                duration: 3.8,
                delay: 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        <path
          d="M170 62C170 54.268 176.268 48 184 48C191.732 48 198 54.268 198 62C198 72.5 184 86 184 86C184 86 170 72.5 170 62Z"
          fill="var(--landing-lamp-glow)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle
          cx="184"
          cy="61.5"
          r="4.5"
          fill="var(--landing-burgundy)"
          stroke="var(--landing-ink)"
          strokeWidth="1.6"
        />
      </motion.g>

      {/* Sparkle berkelip */}
      <motion.path
        d="M32 22L34.2 27.8L40 30L34.2 32.2L32 38L29.8 32.2L24 30L29.8 27.8Z"
        fill="var(--landing-lamp-glow)"
        style={{ transformOrigin: "32px 30px" }}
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
        cx="20"
        cy="46"
        r="2.8"
        fill="var(--landing-leaf-light)"
        animate={reduced ? undefined : { opacity: [0.45, 1, 0.45] }}
        transition={
          reduced
            ? undefined
            : {
                duration: 2.8,
                delay: 0.45,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      />
    </svg>
  );
}
