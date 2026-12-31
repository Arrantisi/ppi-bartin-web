"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

/**
 * Ilustrasi skyline Istanbul/Bartın dengan animasi JS (requestAnimationFrame):
 * - halo matahari/bulan bernapas lembut
 * - burung & awan melayang perlahan
 * - riak air bergeser halus
 * - parallax tipis saat kursor bergerak di layar desktop
 */
export function IstanbulSkyline({ className }: Props) {
  const moonRef = useRef<SVGCircleElement>(null);
  const skyGroupRef = useRef<SVGGElement>(null);
  const birdsRef = useRef<SVGGElement>(null);
  const waterRef = useRef<SVGPathElement>(null);
  const treesRef = useRef<SVGPathElement>(null);
  const townRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    const start = performance.now();

    const handleMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerX = (e.clientX / w - 0.5) * 2;
      pointerY = (e.clientY / h - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMove, { passive: true });

    const animate = (now: number) => {
      const t = (now - start) / 1000;

      // Lerp posisi kursor agar parallax halus.
      smoothX += (pointerX - smoothX) * 0.04;
      smoothY += (pointerY - smoothY) * 0.04;

      if (moonRef.current) {
        const pulse = 1 + Math.sin(t * 0.9) * 0.045;
        const glow = 0.1 + (Math.sin(t * 0.9) * 0.5 + 0.5) * 0.07;
        moonRef.current.setAttribute(
          "transform",
          `translate(${235 + smoothX * -6}, ${71 + smoothY * -4}) scale(${pulse}) translate(-235, -71)`,
        );
        moonRef.current.setAttribute("opacity", glow.toFixed(3));
      }

      if (skyGroupRef.current) {
        const driftX = Math.sin(t * 0.25) * 6 + smoothX * -4;
        skyGroupRef.current.setAttribute(
          "transform",
          `translate(${driftX.toFixed(2)}, ${(smoothY * -2).toFixed(2)})`,
        );
      }

      if (birdsRef.current) {
        const birdX = Math.sin(t * 0.42) * 14 + smoothX * -8;
        const birdY = Math.sin(t * 1.1) * 3.2;
        birdsRef.current.setAttribute(
          "transform",
          `translate(${birdX.toFixed(2)}, ${birdY.toFixed(2)})`,
        );
      }

      if (townRef.current) {
        townRef.current.setAttribute(
          "transform",
          `translate(${(smoothX * 3).toFixed(2)}, ${(smoothY * 1.5).toFixed(2)})`,
        );
      }

      if (waterRef.current) {
        const rippleX = Math.sin(t * 0.75) * 5.5;
        waterRef.current.setAttribute(
          "transform",
          `translate(${rippleX.toFixed(2)}, 0)`,
        );
      }

      if (treesRef.current) {
        const sway = Math.sin(t * 1.2) * 0.55;
        treesRef.current.setAttribute(
          "transform",
          `translate(${(smoothX * 4).toFixed(2)}, 0) skewX(${sway.toFixed(2)})`,
        );
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <svg
      viewBox="0 0 366 166"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none text-landing-lamp-glow/85",
        className,
      )}
    >
      <circle
        ref={moonRef}
        cx="235"
        cy="71"
        r="50"
        fill="currentColor"
        stroke="none"
        opacity=".12"
      />
      <g ref={skyGroupRef} opacity=".47">
        <path d="M5 117Q47 116 101 81T175 74L218 95L272 74L342 42L381 35M70 113Q128 64 225 93M292 85L369 56" />
        <g ref={birdsRef}>
          <path d="M80 66Q89 63 93 68Q95 62 103 61M114 48Q120 46 124 50Q126 45 132 45M154 31L163 34L170 28" />
        </g>
      </g>
      <g ref={townRef} strokeWidth="1.35">
        <path
          fill="var(--landing-bg)"
          d="M108 124V101L130 89L145 96V93L165 81L184 91H202V80H207V38L210 17L213 38V80H220Q222 65 239 62L241 56L243 62Q260 65 262 80H272V93H289V75L303 66L322 77L349 62L369 74V135Z"
        />
        <path d="M101 102L130 87L146 96M111 103H143M128 90V122M117 107V112M122 107V112M133 107V112M138 107V112M145 118V93H184V119M142 94L165 79L187 93M166 84V89M150 98V106H178V98ZM156 98V106M164 98V106M172 98V106M152 111V116M159 111V116M173 111V116M185 100H201M189 104V112M195 104V112" />
        <path d="M204 54H216L213 58H207ZM207 41H213M210 17V12M203 80H271M214 80V118M267 80V114M220 86H261M226 110V97Q230 87 234 97V110M246 110V97Q250 87 254 97V110M241 56V51M220 112H261M289 116V75H322V118M298 79V86M304 79V86M310 79V86M316 79V86M289 91H322M297 98V108M312 98V108M322 77H366M331 85V95M342 85V95M353 85V95M330 101H366" />
        <path
          ref={waterRef}
          d="M18 128Q73 115 143 122M230 120L366 113M65 138Q117 134 142 138M299 137L357 135M186 146L270 147M55 150H115M236 155H311M130 143H168"
        />
        <path
          fill="var(--landing-bg)"
          d="M74 129Q182 101 318 121V133L296 132C292 113 255 116 250 136H239C231 113 189 112 185 136H173C162 116 131 119 124 137H112C108 126 89 127 87 134H74Z"
        />
        <path d="M75 125Q190 97 318 117M95 120V124M112 117V121M127 115V119M145 113V117M162 112V116M180 111V115M198 110V114M217 110V114M237 110V114M255 111V115M274 112V116M293 114V117M309 116V120" />
      </g>
      <path
        ref={treesRef}
        fill="currentColor"
        stroke="none"
        d="M88 124Q76 114 89 74Q99 114 91 124ZM98 123Q92 111 101 89Q109 112 101 123ZM278 115Q267 93 281 50Q294 99 282 115ZM327 117Q318 104 327 68Q339 104 330 117ZM362 114Q348 87 363 35Q375 77 366 114Z"
      />
    </svg>
  );
}
