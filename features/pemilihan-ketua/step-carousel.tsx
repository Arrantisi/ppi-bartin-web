"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import Image from "next/image";
import { useRef, useState } from "react";

import type { TFact } from "@/features/pemilihan-ketua/rules-poster";
import { cn } from "@/lib/utils";
import pita from "@/public/pemilihan/langkah-pita.webp";

const COLORS = ["bg-ink", "bg-red-main", "bg-red-deep"];

/**
 * Cara memilih sebagai carousel yang digeser ke samping. Satu gambar panjang
 * menyeberangi ketiga slide, jadi tiap slide memancing ke slide berikutnya.
 * Gambarnya dibuat scripts/langkah-pemilu.py untuk tepat tiga langkah.
 */
export function StepCarousel({ steps }: { steps: [TFact, TFact, TFact] }) {
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const last = steps.length - 1;

  const handleScroll = () => {
    const el = track.current;
    if (!el) return;
    const at = (el.scrollLeft / (el.scrollWidth - el.clientWidth)) * last;
    // Garis kemajuan mengikuti jari langsung, tanpa render ulang.
    progress.current?.style.setProperty("--maju", at.toFixed(3));
    setCurrent(Math.round(at));
  };

  const goTo = (index: number) => {
    const el = track.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: ((el.scrollWidth - el.clientWidth) * index) / last,
      behavior: calm ? "auto" : "smooth",
    });
  };

  return (
    <div>
      <div
        ref={track}
        role="region"
        aria-label="Cara memilih, geser ke samping"
        tabIndex={0}
        onScroll={handleScroll}
        className="snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] -outline-offset-6 focus-visible:outline-3 focus-visible:outline-paper [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative w-[252cqw]">
          <ol className="flex text-paper">
            {steps.map((step, i) => (
              <li
                key={step.title}
                // Slide yang mengintip bisa diketuk; keyboard memakai tombol panah.
                onClick={() => i !== current && goTo(i)}
                className={cn(
                  "relative w-[84cqw] shrink-0 px-[7cqw] pt-[5cqw] pb-[8cqw]",
                  COLORS[i],
                  i !== current && "cursor-pointer",
                  i === 0 && "snap-start pl-[4.5cqw]",
                  i === 1 && "z-1 snap-center",
                  i === last && "snap-end",
                )}
              >
                {i === 1 && (
                  <>
                    <WavyEdge className="right-full -mr-px" />
                    <WavyEdge className="left-full -ml-px -scale-x-100" />
                  </>
                )}
                <div
                  className={cn(
                    "flex origin-left items-center gap-[4cqw] font-sampul uppercase transition-[scale] duration-500 ease-out motion-reduce:transition-none",
                    i !== current && "scale-80",
                  )}
                >
                  <span aria-hidden className="text-[30cqw] leading-[1.12]">
                    {i + 1}
                  </span>
                  <h4 className="text-[19cqw] leading-[1.12]">{step.title}</h4>
                </div>
                <p className="mt-[70cqw] text-[max(1.0625rem,3.6cqw)] leading-snug font-bold text-pretty">
                  {step.note}
                </p>
              </li>
            ))}
          </ol>
          <Image
            src={pita}
            alt=""
            sizes="(min-width: 768px) 1700px, 252vw"
            className="pointer-events-none absolute top-[37cqw] left-0 z-2 h-auto w-full max-w-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 px-[4.5cqw] pt-4">
        <div ref={progress} aria-hidden className="flex flex-1 gap-1.5">
          {steps.map((step, i) => (
            <span
              key={step.title}
              className="h-1.5 flex-1 overflow-hidden bg-ink/20"
            >
              <span
                className="block h-full origin-left bg-red-main"
                style={{ transform: `scaleX(clamp(0, var(--maju, 0) - ${i - 1}, 1))` }}
              />
            </span>
          ))}
        </div>
        <ArrowButton label="Langkah sebelumnya" disabled={current === 0} onClick={() => goTo(current - 1)}>
          <IconArrowLeft className="size-7" stroke={2.5} aria-hidden />
        </ArrowButton>
        <ArrowButton label="Langkah berikutnya" disabled={current === last} onClick={() => goTo(current + 1)}>
          <IconArrowRight className="size-7" stroke={2.5} aria-hidden />
        </ArrowButton>
      </div>
    </div>
  );
}

function ArrowButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      // Tetap bisa difokus di ujung, supaya fokus keyboard tidak hilang.
      aria-disabled={disabled}
      onClick={() => !disabled && onClick()}
      className="grid size-13 cursor-pointer place-items-center bg-ink text-cream outline-offset-3 transition-[background-color,scale] duration-200 active:scale-92 aria-disabled:active:scale-100 hover:bg-red-main focus-visible:outline-3 focus-visible:outline-ink aria-disabled:cursor-default aria-disabled:bg-ink/25 aria-disabled:hover:bg-ink/25"
    >
      {children}
    </button>
  );
}

/** Tepi slide yang bergelombang, menjorok ke slide sebelahnya. */
function WavyEdge({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 6 100"
      preserveAspectRatio="none"
      className={cn("absolute inset-y-0 h-full w-[5cqw] fill-red-main", className)}
    >
      <path d="M6 0H3C0 14 0 26 3 40C6 54 5 66 2 78C1 86 1 93 3 100H6Z" />
    </svg>
  );
}
