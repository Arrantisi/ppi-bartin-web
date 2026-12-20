"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { useParallax } from "./parallax-context";
import { ParallaxLayer } from "./parallax-layer";

type HangingLampProps = {
  on: boolean;
  onToggle: () => void;
};

export function HangingLamp({ on, onToggle }: HangingLampProps) {
  const { reduced } = useParallax();
  const [hasBooted, setHasBooted] = useState(false);

  const coneAnimate = !on
    ? { opacity: 0.05 }
    : reduced || hasBooted
      ? { opacity: 1 }
      : { opacity: [0, 0.7, 0.15, 0.9, 0.4, 1] };

  const coneTransition =
    !on || reduced || hasBooted
      ? { duration: 0.55, ease: "easeOut" as const }
      : { duration: 1.2, delay: 0.4, ease: "easeInOut" as const };

  return (
    <ParallaxLayer
      depth={10}
      from="top"
      delay={0.1}
      className="pointer-events-none absolute top-0 left-1/2 z-[6] w-[110px] -translate-x-1/2 sm:w-[clamp(120px,13vw,210px)]"
    >
      <motion.div
        style={{ transformOrigin: "top center" }}
        animate={reduced ? undefined : { rotate: [-1.2, 1.2, -1.2] }}
        transition={
          reduced
            ? undefined
            : { duration: 7, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative w-full"
      >
        {/* Kerucut cahaya lampu di belakang kap */}
        <motion.div
          aria-hidden
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={coneAnimate}
          transition={coneTransition}
          onAnimationComplete={() => {
            if (!hasBooted) setHasBooted(true);
          }}
          className="pointer-events-none absolute top-[86%] left-1/2 h-[70vh] w-[520%] -translate-x-1/2 mix-blend-screen blur-[18px]"
          style={{
            clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)",
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--landing-lamp-glow) 38%, transparent), transparent 85%)",
          }}
        />

        {/* Halo bohlam yang berdenyut halus */}
        <motion.div
          aria-hidden
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={
            !on
              ? { opacity: 0.05 }
              : reduced
                ? { opacity: 0.9 }
                : hasBooted
                  ? { opacity: [0.85, 1, 0.85] }
                  : { opacity: [0, 0.7, 0.15, 0.9, 0.4, 1] }
          }
          transition={
            !on
              ? { duration: 0.55, ease: "easeOut" }
              : hasBooted && !reduced
                ? { duration: 4, repeat: Infinity, ease: "easeInOut" }
                : { duration: 1.2, delay: 0.4, ease: "easeInOut" }
          }
          className="pointer-events-none absolute top-[88%] left-1/2 size-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen blur-md"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--landing-lamp-glow) 75%, transparent) 0%, transparent 70%)",
          }}
        />

        {/* Kap lampu interaktif (klik untuk toggle nyala/mati) */}
        <button
          type="button"
          aria-label="Nyalakan/matikan lampu"
          aria-pressed={on}
          onClick={onToggle}
          className="pointer-events-auto relative block w-full cursor-pointer rounded-b-full transition-opacity duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
        >
          <Image
            src="/landing/hero-lamp.png"
            alt=""
            width={565}
            height={887}
            priority
            draggable={false}
            sizes="(max-width: 640px) 110px, 210px"
            className="h-auto w-full select-none"
            style={{
              filter: on
                ? "brightness(1)"
                : "brightness(0.55) saturate(0.8)",
              transition: "filter 500ms ease",
            }}
          />
        </button>
      </motion.div>
    </ParallaxLayer>
  );
}
