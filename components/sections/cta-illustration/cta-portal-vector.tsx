"use client";

import { motion, useReducedMotion } from "motion/react";

export function CtaPortalVector() {
  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      aria-hidden="true"
      className="mx-auto block h-auto w-28 select-none sm:w-32"
    >
      {/* Halo cahaya hangat */}
      <motion.circle
        cx="60"
        cy="48"
        r="38"
        fill="var(--landing-lamp-glow)"
        animate={reduced ? undefined : { opacity: [0.08, 0.13, 0.08] }}
        transition={
          reduced
            ? undefined
            : { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Cincin putus-putus berputar pelan */}
      <motion.circle
        cx="60"
        cy="48"
        r="34"
        stroke="var(--landing-cream)"
        strokeOpacity="0.24"
        strokeWidth="1.6"
        strokeDasharray="3 7"
        strokeLinecap="round"
        style={{ transformOrigin: "60px 48px" }}
        animate={reduced ? undefined : { rotate: 360 }}
        transition={
          reduced
            ? undefined
            : { duration: 22, repeat: Infinity, ease: "linear" }
        }
      />

      {/* Gerbang portal butter cream */}
      <motion.g
        animate={reduced ? undefined : { y: [-1.5, 1.5, -1.5] }}
        transition={
          reduced
            ? undefined
            : { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <path
          d="M40 64V40C40 28.954 48.954 20 60 20C71.046 20 80 28.954 80 40V64H40Z"
          fill="var(--landing-cream)"
          stroke="var(--landing-ink)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M49 64V41C49 34.925 53.925 30 60 30C66.075 30 71 34.925 71 41V64H49Z"
          fill="var(--landing-burgundy)"
          stroke="var(--landing-ink)"
          strokeWidth="2"
        />
        {/* Pilar kecil di kiri-kanan gerbang */}
        <path
          d="M34 64H86"
          stroke="var(--landing-ink)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Panah masuk ke portal */}
      <motion.g
        animate={reduced ? undefined : { x: [-3, 2, -3] }}
        transition={
          reduced
            ? undefined
            : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <path
          d="M18 48H34"
          stroke="var(--landing-lamp-glow)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M29 43L35 48L29 53"
          stroke="var(--landing-lamp-glow)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Sparkle berkelip */}
      <motion.path
        d="M99 22L101 27.5L106.5 29.5L101 31.5L99 37L97 31.5L91.5 29.5L97 27.5Z"
        fill="var(--landing-lamp-glow)"
        style={{ transformOrigin: "99px 29.5px" }}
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
      <motion.circle
        cx="20"
        cy="26"
        r="2.6"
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
