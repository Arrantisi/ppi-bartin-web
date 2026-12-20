"use client";

import { useEffect, useRef } from "react";
import { useCssVarColors } from "@/hooks/use-css-var-colors";
import { useParallax } from "./parallax-context";

type DustParticlesProps = {
  dimmed: boolean;
};

type Particle = {
  x: number;
  y: number;
  radius: number;
  vy: number;
  vx: number;
  phase: number;
  baseAlpha: number;
};

function parseCssColorToRgb(color: string): [number, number, number] {
  const clean = color.trim();
  if (clean.startsWith("#")) {
    const hex = clean.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length >= 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
  }
  const rgbMatch = clean.match(/\d+/g);
  if (rgbMatch && rgbMatch.length >= 3) {
    return [Number(rgbMatch[0]), Number(rgbMatch[1]), Number(rgbMatch[2])];
  }
  return [243, 233, 198];
}

export function DustParticles({ dimmed }: DustParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dimmedRef = useRef(dimmed);
  const colors = useCssVarColors();
  const { reduced } = useParallax();

  useEffect(() => {
    dimmedRef.current = dimmed;
  }, [dimmed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const creamRgb = parseCssColorToRgb(colors.cream);
    const glowRgb = parseCssColorToRgb(colors.lampGlow);

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let visible = true;
    let rafId = 0;

    const createParticles = (w: number, h: number) => {
      const count = w < 640 ? 35 : 70;
      const list: Particle[] = [];
      for (let i = 0; i < count; i++) {
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius: 0.6 + Math.random() * 1.4,
          vy: -(0.08 + Math.random() * 0.22),
          vx: (Math.random() - 0.5) * 0.14,
          phase: Math.random() * Math.PI * 2,
          baseAlpha: 0.55 + Math.random() * 0.45,
        });
      }
      return list;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.001;
      const dimFactor = dimmedRef.current ? 0.35 : 1;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reduced) {
          p.y += p.vy;
          p.x += p.vx + Math.sin(t * 0.5 + p.phase) * 0.12;

          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
        }

        const inConeX = Math.abs(p.x - width * 0.5) <= width * 0.25;
        const inConeY = p.y <= height * 0.75;
        const inCone = inConeX && inConeY;

        const [r, g, b] = inCone ? glowRgb : creamRgb;
        const maxAlpha = inCone ? 0.8 : 0.25;
        const alpha = maxAlpha * p.baseAlpha * dimFactor;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduced) drawFrame(0);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible && !reduced && !rafId) {
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(canvas);

    const tick = (now: number) => {
      if (!visible) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      rafId = window.requestAnimationFrame(tick);
    };

    if (reduced) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [colors.cream, colors.lampGlow, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[7] h-full w-full"
    />
  );
}
