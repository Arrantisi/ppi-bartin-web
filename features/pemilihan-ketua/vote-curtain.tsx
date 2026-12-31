"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import { glideTo } from "@/features/pemilihan-ketua/glide";
import { watchDetour } from "@/features/pemilihan-ketua/paper-screen";
import { cn } from "@/lib/utils";
import cap from "@/public/pemilihan/terima-kasih-cap.webp";

/**
 * Peralihan dari surat suara ke halaman terima kasih: surat suara turun ke celahnya,
 * hitam muka kotak suara melebar memenuhi layar, lalu dicap "Sudah memilih". Layar
 * hitam itu kemudian sobek seperti kertas dan membuka halaman terima kasih, yang
 * dipasang di baliknya selama capnya terlihat.
 *
 * Dipasang di layout, supaya tetap hidup saat halamannya berganti. Bagian kotaknya
 * ditandai `data-kotak` di ballot-paper.tsx.
 */

type TRun = { covered: () => void; opened: () => void };

let start: (() => Promise<void>) | null = null;
let opening: Promise<void> | null = null;

/** Mulai peralihannya. Selesai begitu layar tertutup, saat halaman aman diganti. */
export const dropCurtain = () => start?.() ?? Promise.resolve();

/** Janji yang selesai saat tirai mulai terbuka; `null` bila tidak ada tirai. */
export const curtainOpening = () => opening;

const FULL = "inset(0px 0px 0px 0px)";
/** Batas menunggu halaman berikutnya, supaya layar tidak pernah tertutup terus. */
const PATIENCE = 6000;

// Garis sobeknya, dalam persen belahan yang sedikit lebih besar dari layar; kedua belahan memakai garis yang sama.
const TEAR = [
  [0, 53.4], [4, 52.6], [9, 53.3], [13, 52.1], [19, 52.7], [24, 51.4], [30, 52], [35, 50.8], [41, 51.3],
  [46, 50.1], [52, 50.7], [57, 49.4], [63, 50], [68, 48.8], [74, 49.3], [80, 48], [86, 48.7], [92, 47.5], [100, 47.9],
].map(([x, y]) => `${x}% ${y}%`);
const HALVES = [
  { side: "atas", cut: `polygon(0% 0%, ${TEAR.join(", ")}, 100% 0%)`, rim: "drop-shadow(0 7px 0 var(--cream))" },
  { side: "bawah", cut: `polygon(${TEAR.join(", ")}, 100% 100%, 0% 100%)`, rim: "drop-shadow(0 -4px 0 var(--cream))" },
];

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Potongan layar yang tersisa seukuran `el`. */
function cutTo(el: Element, screen: DOMRect) {
  const box = el.getBoundingClientRect();
  return `inset(${box.top - screen.top}px ${screen.right - box.right}px ${screen.bottom - box.bottom}px ${box.left - screen.left}px)`;
}

/** Tunggu halaman terima kasih terpasang dan gambarnya siap. */
async function nextPage() {
  const until = performance.now() + PATIENCE;
  const detoured = watchDetour();
  let otherSince = Infinity;
  while (performance.now() < until) {
    await pause(50);
    if (detoured()) return;
    const poster = document.getElementById("judul-terima-kasih")?.closest("[data-poster]");
    if (poster) {
      const images = [...poster.querySelectorAll<HTMLImageElement>("img[data-tirai]")];
      if (images.every((img) => img.complete)) return;
      continue;
    }
    // Halamannya sudah berganti, tapi isinya pesan lain; halaman lama butuh sesaat untuk pergi.
    const other = location.pathname.endsWith("/terima-kasih") && document.querySelector("main h1");
    otherSince = other ? Math.min(otherSince, performance.now()) : Infinity;
    if (performance.now() - otherSince > 1200) return;
  }
}

async function perform(stage: HTMLElement, { covered, opened }: TRun) {
  const sheet = document.querySelector<HTMLElement>("[data-kotak='lembar']")!;
  const face = document.querySelector<HTMLElement>("[data-kotak='muka']")!;
  const [night, seal, torn, upper, lower] = ["malam", "cap", "sobek", "atas", "bawah"].map(
    (name) => stage.querySelector<HTMLElement>(`[data-tirai-bagian="${name}"]`)!,
  );
  const move = (el: Element, frames: Keyframe[], duration: number, easing: string, delay = 0) =>
    el.animate(frames, { duration, easing, delay, fill: "both" }).finished;

  // Celahnya digeser ke tengah layar sambil lembarnya mulai turun, lurus dan pelan.
  glideTo(face, window.innerHeight * 0.56);
  const depth = sheet.offsetHeight * 1.05;
  const slide = Math.min(1900, 1100 + depth * 0.7);
  void move(
    sheet,
    [{ transform: "none" }, { transform: `translateY(${depth}px)` }],
    slide,
    "cubic-bezier(0.5, 0, 0.3, 1)",
    300,
  );
  await pause(300 + slide * 0.78);

  // Muka kotak yang hitam melebar sampai memenuhi layar.
  const screen = night.getBoundingClientRect();
  void move(night, [{ opacity: 0 }, { opacity: 1 }], 380, "ease-out");
  const filled = move(
    night,
    [{ clipPath: cutTo(face, screen) }, { clipPath: FULL }],
    1000,
    "cubic-bezier(0.65, 0, 0.15, 1)",
  ).then(covered);
  await pause(720);

  // Capnya turun dan menempel; halaman berikutnya disiapkan di baliknya.
  const ready = nextPage();
  await move(
    seal,
    [
      { opacity: 0, transform: "scale(1.7) rotate(9deg)" },
      { opacity: 1, offset: 0.55 },
      { opacity: 1, transform: "none" },
    ],
    620,
    "cubic-bezier(0.3, 0, 0.1, 1)",
  );
  await Promise.all([filled, ready, pause(600)]);

  // Garis sobek menjalar dari kiri ke kanan, lalu kedua belahannya membuka.
  // Isi halamannya mulai bergerak saat itu juga, supaya celahnya tidak sempat kosong.
  opened();
  await move(
    torn,
    [
      { visibility: "visible", clipPath: "inset(0 100% 0 0)" },
      { visibility: "visible", clipPath: "inset(0 0% 0 0)" },
    ],
    520,
    "cubic-bezier(0.6, 0, 0.3, 1)",
  );
  night.style.visibility = "hidden";
  const part = "cubic-bezier(0.7, 0, 0.2, 1)";
  await Promise.all([
    move(upper, [{ transform: "none" }, { transform: "translateY(-62%) rotate(-3deg)" }], 1350, part),
    move(lower, [{ transform: "none" }, { transform: "translateY(62%) rotate(-2deg)" }], 1350, part),
  ]);
}

/** Cap krem di tengah layar hitam; tiap belahan membawa potongannya sendiri. */
function Seal({ part }: { part?: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <span
        data-tirai-bagian={part}
        className={cn("block size-[min(68vw,46svh)]", part && "opacity-0")}
      >
        <span
          className="block size-full -rotate-12 bg-cream mask-(--cap) mask-contain mask-center mask-no-repeat"
          style={{ "--cap": `url(${cap.src})` } as CSSProperties}
        />
      </span>
    </div>
  );
}

export function VoteCurtain() {
  const stage = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState<TRun | null>(null);

  useEffect(() => {
    start = () => {
      if (opening || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve();
      return new Promise((covered) => {
        opening = new Promise((opened) => setRun({ covered, opened }));
      });
    };
    return () => {
      start = null;
    };
  }, []);

  useLayoutEffect(() => {
    if (!run || !stage.current) return;
    // Apa pun yang terjadi, halamannya tetap berganti dan tirainya hilang.
    void perform(stage.current, run)
      .catch(() => {})
      .finally(() => {
        run.covered();
        run.opened();
        opening = null;
        setRun(null);
      });
  }, [run]);

  if (!run) return null;

  // Pembungkusnya menahan ketukan selama peralihan.
  return (
    <div ref={stage} className="fixed inset-0 z-100 overflow-clip">
      <p role="status" className="sr-only">
        Suaramu terkirim.
      </p>
      <div data-tirai-bagian="malam" aria-hidden className="absolute inset-0 bg-ink opacity-0">
        <Seal part="cap" />
      </div>
      <div data-tirai-bagian="sobek" aria-hidden className="invisible absolute inset-0">
        {HALVES.map(({ side, cut, rim }) => (
          <div key={side} data-tirai-bagian={side} className="absolute -inset-[12%] will-change-transform" style={{ filter: rim }}>
            <div className="absolute inset-0 bg-ink" style={{ clipPath: cut }}>
              <Seal />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
