import { HeroCopy } from "@/components/sections/hero-copy";
import { HeroParallax } from "@/components/sections/hero-parallax/hero-parallax";

export const Hero = () => {
  return (
    <section
      aria-labelledby="hero-title"
      className="landing-grain relative isolate flex min-h-[calc(100svh-3.5rem)] w-full items-center justify-center overflow-hidden bg-landing-bg py-20"
    >
      <HeroParallax />

      {/* Scrim halus di belakang teks agar kontras tetap tinggi */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "radial-gradient(ellipse 38% 30% at 50% 50%, color-mix(in srgb, var(--landing-bg) 55%, transparent), transparent 75%)",
        }}
      />

      <HeroCopy />
    </section>
  );
};
