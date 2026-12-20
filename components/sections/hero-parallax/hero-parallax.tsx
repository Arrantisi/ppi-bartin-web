"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { DustParticles } from "./dust-particles";
import { HangingLamp } from "./hanging-lamp";
import { ParallaxProvider } from "./parallax-context";
import { ParallaxLayer } from "./parallax-layer";

export function HeroParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lampOn, setLampOn] = useState(true);

  return (
    <div
      ref={containerRef}
      data-lamp={lampOn ? "on" : "off"}
      className="absolute inset-0 z-0 overflow-hidden"
    >
      <ParallaxProvider targetRef={containerRef}>
        {/* Layer 1: Latar ruangan penuh */}
        <ParallaxLayer
          depth={6}
          from="fade"
          delay={0}
          className="pointer-events-none absolute inset-[-3%] z-0"
        >
          <div className="relative h-full w-full">
            <Image
              src="/landing/hero-room.webp"
              alt=""
              fill
              priority
              draggable={false}
              sizes="100vw"
              className="select-none object-cover object-center"
            />
          </div>
        </ParallaxLayer>

        {/* Layer 2: Warm wash dari sorotan lampu */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-800"
          style={{
            opacity: lampOn ? 1 : 0.15,
            background:
              "radial-gradient(ellipse 50% 45% at 50% 32%, color-mix(in srgb, var(--landing-lamp-glow) 22%, transparent), transparent 70%)",
          }}
        />

        {/* Layer 3: Pohon indoor kanan belakang */}
        <ParallaxLayer
          depth={18}
          from="bottom"
          delay={0.25}
          className="pointer-events-none absolute right-[-22vw] bottom-0 z-[2] h-[58%] w-auto sm:right-[-10vw] sm:h-[70%] lg:right-[-2vw] lg:h-[82%]"
        >
          <Image
            src="/landing/hero-plant.png"
            alt=""
            width={613}
            height={1127}
            draggable={false}
            sizes="(max-width: 640px) 45vw, 35vw"
            className="h-full w-auto select-none object-contain object-bottom"
          />
        </ParallaxLayer>

        {/* Layer 4: Armchair butter cream + side table kanan (sembunyi di mobile) */}
        <ParallaxLayer
          depth={26}
          from="bottom"
          delay={0.45}
          className="pointer-events-none absolute right-[4vw] bottom-[-2%] z-[3] hidden w-[29vw] max-w-[460px] sm:block lg:right-[7vw] lg:w-[27vw]"
        >
          <Image
            src="/landing/hero-armchair.png"
            alt=""
            width={767}
            height={581}
            draggable={false}
            sizes="(max-width: 1024px) 29vw, 460px"
            className="h-auto w-full select-none object-contain object-bottom"
          />
        </ParallaxLayer>

        {/* Layer 5: Sofa burgundy kiri */}
        <ParallaxLayer
          depth={30}
          from="bottom"
          delay={0.35}
          className="pointer-events-none absolute bottom-[-3%] left-[-28vw] z-[4] w-[88vw] max-w-[820px] sm:left-[-14vw] sm:w-[56vw] lg:left-[-5vw] lg:w-[46vw]"
        >
          <Image
            src="/landing/hero-sofa.png"
            alt=""
            width={998}
            height={478}
            priority
            draggable={false}
            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 56vw, 820px"
            className="h-auto w-full select-none object-contain object-bottom"
          />
        </ParallaxLayer>

        {/* Layer 6: Lampu gantung interaktif di atas tengah */}
        <HangingLamp on={lampOn} onToggle={() => setLampOn((prev) => !prev)} />

        {/* Layer 7: Partikel debu halus di canvas */}
        <DustParticles dimmed={!lampOn} />

        {/* Layer 8: Daun monstera foreground blur */}
        <ParallaxLayer
          depth={48}
          from="bottom"
          delay={0.55}
          className="pointer-events-none absolute bottom-[-6vw] left-[-4vw] z-[8] w-[38vw] opacity-90 blur-[3px] sm:w-[26vw] lg:w-[22vw]"
        >
          <Image
            src="/landing/hero-leaf.png"
            alt=""
            width={804}
            height={871}
            draggable={false}
            sizes="(max-width: 640px) 38vw, 22vw"
            className="h-auto w-full select-none object-contain object-bottom"
          />
        </ParallaxLayer>

        {/* Layer 9: Vignette bawah & tepi */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[9]"
          style={{
            background:
              "linear-gradient(to top, var(--landing-bg), transparent 28%), radial-gradient(ellipse at center, transparent 55%, color-mix(in srgb, var(--landing-bg) 85%, transparent) 100%)",
          }}
        />
      </ParallaxProvider>
    </div>
  );
}
