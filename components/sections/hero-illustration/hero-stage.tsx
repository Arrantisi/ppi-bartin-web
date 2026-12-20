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
    <div className="relative flex w-full flex-col items-center pb-16 sm:pb-20">
      {/* Warm wash latar yang bereaksi terhadap tombol lampu */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: lampOn ? 1 : 0.16,
          background:
            "radial-gradient(ellipse 64% 46% at 50% 16%, color-mix(in srgb, var(--landing-lamp-glow) 18%, transparent) 0%, color-mix(in srgb, var(--landing-burgundy-deep) 24%, transparent) 46%, transparent 78%)",
        }}
      />

      {/* Partikel debu halus di latar */}
      <DustParticles dimmed={!lampOn} reduced={reduced} />

      {/* Lampu gantung vektor 2D tepat di atas judul */}
      <VectorLamp
        on={lampOn}
        reduced={reduced}
        onToggle={() => setLampOn((prev) => !prev)}
      />

      {/* Judul Fraunces, deskripsi, dan CTA di tengah */}
      <HeroCopy />

      {/* Ilustrasi Vektor 2D Beranimasi: Chat Tercecer -> Garis Putus-putus -> Mockup HP */}
      <ProductFlowIllustration reduced={reduced} />
    </div>
  );
}
