"use client";

import { type PointerEvent, type ReactNode, useRef } from "react";

/** Pegas kertas: lewat sedikit dari tempatnya, lalu diam. */
const SPRING =
  "linear(0, 0.32 9%, 0.72 18%, 1.02 27%, 1.1 34%, 1.08 42%, 1 54%, 0.985 63%, 1 78%, 1)";

/**
 * Selembar kertas yang bisa digeser jari ke samping, lalu kembali saat dilepas. Hiasan
 * saja: tanpa geseran, isinya tetap lengkap. Gerak naik turun tetap milik halaman.
 */
export function LoosePaper({ children }: { children: ReactNode }) {
  const startX = useRef<number | null>(null);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const moved = e.clientX - startX.current;
    e.currentTarget.style.translate = `${moved}px 0`;
    e.currentTarget.style.rotate = `${(moved / 14).toFixed(2)}deg`;
  };

  const release = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    startX.current = null;
    const { style } = e.currentTarget;
    const { translate, rotate } = style;
    style.removeProperty("translate");
    style.removeProperty("rotate");
    if (!translate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.currentTarget.animate([{ translate, rotate }, { translate: "0 0", rotate: "0deg" }], {
      duration: 900,
      easing: SPRING,
    });
  };

  return (
    <div
      onPointerDown={(e) => {
        if (e.button) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        startX.current = e.clientX;
      }}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      className="cursor-grab touch-pan-y select-none [-webkit-touch-callout:none] active:cursor-grabbing"
    >
      {children}
    </div>
  );
}
