"use client";

import { motion, useReducedMotion } from "motion/react";

export function ContactPostcardVector() {
  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 200 96"
      fill="none"
      aria-hidden="true"
      className="block h-auto w-full select-none"
    >
      {/* Halo cahaya hangat */}
      <motion.circle
        cx="104"
        cy="52"
        r="42"
        fill="var(--landing-lamp-glow)"
        animate={reduced ? undefined : { opacity: [0.07, 0.12, 0.07] }}
        transition={
          reduced
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Jalur terbang putus-putus */}
      <motion.path
        d="M12 74C40 26 86 14 138 28"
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

      {/* Amplop butter cream */}
      <motion.g
        animate={reduced ? undefined : { y: [-2, 2, -2] }}
        transition={
          reduced
            ? undefined
            : { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <rect
          x="50"
          y="34"
          width="82"
          height="52"
          rx="10"
          fill="var(--landing-cream)"
          stroke="var(--landing-ink)"
          strokeWidth="2.4"
        />
        <path
          d="M51.5 41L91 65L130.5 41"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Segel lilin burgundy */}
        <circle
          cx="91"
          cy="65"
          r="11"
          fill="var(--landing-burgundy)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />
        <path
          d="M86.5 65L89.5 68L95.5 61.5"
          stroke="var(--landing-cream)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Pesawat kertas melayang di ujung jalur */}
      <motion.g
        animate={reduced ? undefined : { y: [-2.5, 2, -2.5] }}
        transition={
          reduced
            ? undefined
            : {
                duration: 3.6,
                delay: 0.35,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        <path
          d="M134 28L166 18L156 46L147 34L134 28Z"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M147 34L166 18"
          stroke="var(--landing-ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Sparkle berkelip */}
      <motion.path
        d="M30 22L32.2 27.8L38 30L32.2 32.2L30 38L27.8 32.2L22 30L27.8 27.8Z"
        fill="var(--landing-lamp-glow)"
        style={{ transformOrigin: "30px 30px" }}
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
        cx="172"
        cy="64"
        r="3"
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
