"use client";

import { useState } from "react";
import { motion } from "motion/react";

type VectorLampProps = {
  on: boolean;
  reduced: boolean;
  onToggle: () => void;
};

export function VectorLamp({ on, reduced, onToggle }: VectorLampProps) {
  const [hasBooted, setHasBooted] = useState(false);

  const coneAnimate = !on
    ? { opacity: 0.04 }
    : reduced || hasBooted
      ? { opacity: 1 }
      : { opacity: [0, 0.72, 0.18, 0.92, 0.48, 1] };

  const coneTransition =
    !on || reduced || hasBooted
      ? { duration: 0.45, ease: "easeOut" as const }
      : { duration: 1.1, delay: 0.2, ease: "easeInOut" as const };

  return (
    <div className="relative z-10 flex w-full justify-center">
      <motion.div
        style={{ transformOrigin: "top center" }}
        animate={reduced ? undefined : { rotate: [-1.3, 1.3, -1.3] }}
        transition={
          reduced
            ? undefined
            : { duration: 6.8, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative flex flex-col items-center"
      >
        {/* Kerucut sorotan cahaya lampu 2D */}
        <motion.div
          aria-hidden
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={coneAnimate}
          transition={coneTransition}
          onAnimationComplete={() => {
            if (!hasBooted) setHasBooted(true);
          }}
          className="pointer-events-none absolute top-[84px] left-1/2 h-[540px] w-[620px] -translate-x-1/2 mix-blend-screen blur-[22px] sm:w-[860px]"
          style={{
            clipPath: "polygon(43% 0, 57% 0, 100% 100%, 0 100%)",
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--landing-lamp-glow) 34%, transparent) 0%, color-mix(in srgb, var(--landing-lamp-glow) 12%, transparent) 48%, transparent 92%)",
          }}
        />

        {/* Halo bohlam */}
        <motion.div
          aria-hidden
          initial={reduced ? { opacity: 0.9 } : { opacity: 0 }}
          animate={
            !on
              ? { opacity: 0.05 }
              : reduced
                ? { opacity: 0.9 }
                : hasBooted
                  ? { opacity: [0.8, 1, 0.8] }
                  : { opacity: [0, 0.75, 0.2, 1] }
          }
          transition={
            !on
              ? { duration: 0.4, ease: "easeOut" }
              : hasBooted && !reduced
                ? { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
                : { duration: 1.0, delay: 0.2, ease: "easeInOut" }
          }
          className="pointer-events-none absolute top-[82px] left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen blur-lg"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--landing-lamp-glow) 75%, transparent) 0%, transparent 70%)",
          }}
        />

        {/* Lampu Gantung Vektor 2D Flat (interaktif klik) */}
        <button
          type="button"
          onClick={onToggle}
          aria-label="Nyalakan atau matikan lampu sorot"
          aria-pressed={on}
          title={on ? "Klik untuk mematikan lampu" : "Klik untuk menyalakan lampu"}
          className="group relative cursor-pointer rounded-b-3xl px-2 pb-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
        >
          <svg
            width="156"
            height="104"
            viewBox="0 0 156 104"
            fill="none"
            aria-hidden="true"
            className="h-[88px] w-auto transition-transform duration-300 group-hover:scale-[1.03] sm:h-[100px]"
          >
            {/* Dudukan plafon */}
            <path
              d="M64 0H92V8C92 11.3137 89.3137 14 86 14H70C66.6863 14 64 11.3137 64 8V0Z"
              fill="var(--landing-surface)"
              stroke="var(--landing-cream)"
              strokeOpacity="0.28"
              strokeWidth="2.5"
            />

            {/* Kabel lampu */}
            <line
              x1="78"
              y1="14"
              x2="78"
              y2="44"
              stroke="var(--landing-cream)"
              strokeOpacity="0.45"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Leher kayu/kuningan kap */}
            <rect
              x="68"
              y="42"
              width="20"
              height="12"
              rx="4"
              fill="var(--landing-wood)"
              stroke="var(--landing-ink)"
              strokeWidth="2.5"
            />
            <rect
              x="63"
              y="51"
              width="30"
              height="6"
              rx="3"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
            />

            {/* Bohlam berpijar di bawah kap */}
            <circle
              cx="78"
              cy="86"
              r="11"
              fill={on ? "var(--landing-lamp-glow)" : "var(--landing-surface)"}
              stroke="var(--landing-ink)"
              strokeWidth="2.5"
              style={{ transition: "fill 350ms ease" }}
            />

            {/* Kubah kap lampu burgundy 2D */}
            <path
              d="M24 84C26 62 50 54 78 54C106 54 130 62 132 84H24Z"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Highlight lengkung vektor di sisi kiri kap */}
            <path
              d="M38 77C42 66 55 61 68 60"
              stroke="var(--landing-cream)"
              strokeOpacity="0.35"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Rim bawah kap butter cream */}
            <rect
              x="20"
              y="81"
              width="116"
              height="8"
              rx="4"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="2.5"
            />
          </svg>
        </button>
      </motion.div>
    </div>
  );
}
