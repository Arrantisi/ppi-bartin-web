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
    <div className="relative flex min-h-[calc(100svh-3.5rem)] w-full flex-col items-center justify-between pb-5 sm:pb-7">
      {/* Warm wash latar yang bereaksi terhadap tombol lampu */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: lampOn ? 1 : 0.16,
          background:
            "radial-gradient(ellipse 66% 48% at 50% 18%, color-mix(in srgb, var(--landing-lamp-glow) 18%, transparent) 0%, color-mix(in srgb, var(--landing-burgundy-deep) 24%, transparent) 48%, transparent 80%)",
        }}
      />

      {/* Partikel debu halus di latar */}
      <DustParticles dimmed={!lampOn} reduced={reduced} />

      {/* Bagian atas: Lampu 2D + Teks Tengah Fraunces & CTA */}
      <div className="flex w-full flex-col items-center">
        <VectorLamp
          on={lampOn}
          reduced={reduced}
          onToggle={() => setLampOn((prev) => !prev)}
        />
        <HeroCopy />
      </div>

      {/* Bagian bawah: Panggung Ilustrasi Vektor 2D Beranimasi */}
      <ProductFlowIllustration reduced={reduced} />
    </div>
  );
}
