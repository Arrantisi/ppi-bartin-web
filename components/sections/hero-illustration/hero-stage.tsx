"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { HeroCopy } from "@/components/sections/hero-copy";
import { DustParticles } from "./dust-particles";
import { ProductFlowIllustration } from "./product-flow-illustration";
import { VectorLamp } from "./vector-lamp";

export function HeroStage() {
  const [lampOn, setLampOn] = useState(true);
  const reduced = Boolean(useReducedMotion());

  return (
    <div className="relative flex min-h-[calc(100svh-3.5rem)] w-full flex-col items-center pb-8 sm:pb-10">
      {/* Warm wash latar yang bereaksi terhadap tombol lampu */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: lampOn ? 1 : 0.16,
          background:
            "radial-gradient(ellipse 68% 54% at 50% 22%, color-mix(in srgb, var(--landing-lamp-glow) 19%, transparent) 0%, color-mix(in srgb, var(--landing-burgundy-deep) 24%, transparent) 50%, transparent 82%)",
        }}
      />

      {/* Partikel debu halus di latar */}
      <DustParticles dimmed={!lampOn} reduced={reduced} />

      {/* Lampu 2D di plafon */}
      <VectorLamp
        on={lampOn}
        reduced={reduced}
        onToggle={() => setLampOn((prev) => !prev)}
      />

      {/* Konten utama terpusat rapat (teks + CTA langsung disambung panggung ilustrasi 2D) */}
      <div className="my-auto flex w-full flex-col items-center pt-1">
        <HeroCopy />
        <ProductFlowIllustration reduced={reduced} />
      </div>
    </div>
  );
}
