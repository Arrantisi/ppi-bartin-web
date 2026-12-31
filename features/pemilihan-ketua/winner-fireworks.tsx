"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  radius: number;
  color: string;
};

const PALETTE = ["#e7bd7f", "#fff0d9", "#a3342b", "#a7d5b7", "#f5d49c"];

/**
 * Animasi mercon/kembang api ringan berbasis Canvas untuk merayakan pemenang.
 * Berjalan otomatis saat komponen tampil dan menghormati prefers-reduced-motion.
 */
export function WinnerFireworks({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    const particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const spawnBurst = (cx: number, cy: number, count = 28) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.4 + Math.random() * 2.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.014,
          radius: 1.6 + Math.random() * 2.1,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        });
      }
    };

    // Ledakan pembuka langsung terasa meriah
    spawnBurst(width * 0.22, height * 0.35, 26);
    spawnBurst(width * 0.78, height * 0.32, 26);
    const introTimer = window.setTimeout(() => {
      spawnBurst(width * 0.5, height * 0.28, 34);
    }, 350);

    // Ledakan berkala lembut agar tetap hidup tanpa mengganggu teks
    const loopTimer = window.setInterval(() => {
      const x = width * (0.16 + Math.random() * 0.68);
      const y = height * (0.18 + Math.random() * 0.42);
      spawnBurst(x, y, 22);
    }, 2200);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.038; // gravitasi halus
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(introTimer);
      window.clearInterval(loopTimer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        className,
      )}
    />
  );
}
