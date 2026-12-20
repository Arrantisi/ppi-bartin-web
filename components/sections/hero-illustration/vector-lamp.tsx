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
    ? { opacity: 0.03 }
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
        animate={reduced ? undefined : { rotate: [-1.2, 1.2, -1.2] }}
        transition={
          reduced
            ? undefined
            : { duration: 6.8, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative flex flex-col items-center"
      >
        {/* Wrapper blur di luar clip-path agar tepi kerucut cahaya memudar lembut tanpa garis tajam */}
        <motion.div
          aria-hidden
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={coneAnimate}
          transition={coneTransition}
          onAnimationComplete={() => {
            if (!hasBooted) setHasBooted(true);
          }}
          className="pointer-events-none absolute top-[62px] left-1/2 h-[600px] w-[640px] -translate-x-1/2 mix-blend-multiply blur-[36px] dark:mix-blend-screen sm:w-[940px]"
        >
          <div
            className="h-full w-full"
            style={{
              clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)",
              background:
                "linear-gradient(to bottom, color-mix(in srgb, var(--landing-lamp-bright) 36%, transparent) 0%, color-mix(in srgb, var(--landing-lamp-bright) 15%, transparent) 44%, transparent 82%)",
            }}
          />
        </motion.div>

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
          className="pointer-events-none absolute top-[64px] left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-multiply blur-xl dark:mix-blend-screen"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--landing-lamp-bright) 78%, transparent) 0%, transparent 72%)",
          }}
        />

        {/* Lampu Gantung Vektor 2D Flat (proporsi ringkas, interaktif klik) */}
        <button
          type="button"
          onClick={onToggle}
          aria-label="Nyalakan atau matikan lampu sorot"
          aria-pressed={on}
          title={on ? "Klik untuk mematikan lampu" : "Klik untuk menyalakan lampu"}
          className="group relative cursor-pointer rounded-b-3xl px-2 pb-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
        >
          <svg
            width="140"
            height="82"
            viewBox="0 0 140 82"
            fill="none"
            aria-hidden="true"
            className="h-[66px] w-auto transition-transform duration-300 group-hover:scale-[1.03] sm:h-[74px]"
          >
            {/* Dudukan plafon */}
            <path
              d="M57 0H83V6C83 8.76142 80.7614 11 78 11H62C59.2386 11 57 8.76142 57 6V0Z"
              fill="var(--landing-surface)"
              stroke="var(--landing-fg)"
              strokeOpacity="0.28"
              strokeWidth="2.2"
            />

            {/* Kabel lampu */}
            <line
              x1="70"
              y1="11"
              x2="70"
              y2="31"
              stroke="var(--landing-fg)"
              strokeOpacity="0.45"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Leher kayu/kuningan kap */}
            <rect
              x="61"
              y="29"
              width="18"
              height="10"
              rx="3.5"
              fill="var(--landing-wood)"
              stroke="var(--landing-ink)"
              strokeWidth="2.3"
            />
            <rect
              x="56"
              y="37"
              width="28"
              height="5"
              rx="2.5"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
            />

            {/* Bohlam berpijar di bawah kap */}
            <circle
              cx="70"
              cy="68"
              r="9.5"
              fill={on ? "var(--landing-lamp-bright)" : "var(--landing-surface)"}
              stroke="var(--landing-ink)"
              strokeWidth="2.3"
              style={{ transition: "fill 350ms ease" }}
            />

            {/* Kubah kap lampu burgundy 2D */}
            <path
              d="M22 66C24 47 45 40 70 40C95 40 116 47 118 66H22Z"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Highlight lengkung vektor di sisi kiri kap */}
            <path
              d="M35 60C39 51 50 46.5 62 45.5"
              stroke="var(--landing-cream)"
              strokeOpacity="0.35"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* Rim bawah kap butter cream */}
            <rect
              x="18"
              y="63"
              width="104"
              height="7"
              rx="3.5"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="2.3"
            />
          </svg>
        </button>
      </motion.div>
    </div>
  );
}
