import { HeroCopy } from "@/components/sections/hero-copy";
import { HeroSceneLoader } from "@/components/sections/hero-scene/hero-scene-loader";

export const Hero = () => {
  return (
    <section
      aria-labelledby="hero-title"
      className="landing-grain relative isolate flex min-h-[calc(100svh-3.5rem)] w-full items-center justify-center overflow-hidden bg-landing-bg py-20"
    >
      {/* Layer 1: CSS fallback radial glow saat canvas 3D sedang dimuat */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 14%, color-mix(in srgb, var(--landing-lamp-glow) 16%, transparent) 0%, color-mix(in srgb, var(--landing-burgundy-deep) 20%, transparent) 44%, var(--landing-bg) 78%)",
        }}
      />

      {/* Layer 2: Scene 3D interaktif */}
      <div aria-hidden className="absolute inset-0 z-0">
        <HeroSceneLoader />
      </div>

      {/* Layer 3: Sorotan hangat halus di belakang judul & CTA */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse 46% 38% at 50% 42%, color-mix(in srgb, var(--landing-lamp-glow) 18%, transparent) 0%, transparent 72%)",
        }}
      />

      {/* Layer 4: Judul, deskripsi, dan CTA di tengah */}
      <HeroCopy />
    </section>
  );
};
