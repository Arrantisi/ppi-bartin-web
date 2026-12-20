import { HeroStage } from "@/components/sections/hero-illustration/hero-stage";

export const Hero = () => {
  return (
    <section
      aria-labelledby="hero-title"
      className="landing-grain relative isolate min-h-[calc(100svh-3.5rem)] w-full overflow-hidden border-b border-border bg-landing-bg"
    >
      <HeroStage />

      {/* Vignette halus di tepi panggung */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 58%, color-mix(in srgb, var(--landing-bg) 78%, transparent) 100%)",
        }}
      />
    </section>
  );
};
