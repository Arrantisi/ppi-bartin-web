"use client";

import { useLayoutEffect, useRef } from "react";
import type { ComponentProps, MouseEvent, PointerEvent } from "react";

import { picturesReady } from "@/features/pemilihan-ketua/paper-cut";
import { glideTo } from "@/features/pemilihan-ketua/glide";
import { pause } from "@/features/pemilihan-ketua/paper-screen";
import { curtainOpening } from "@/features/pemilihan-ketua/vote-curtain";

// Cepat menjadi padat, supaya lapisan yang bertumpuk tidak tembus pandang.
const SOLID: Keyframe = { opacity: 1, offset: 0.5 };

/** Paling lama menunggu gambar sebelum geraknya tetap dimulai. */
const PATIENCE = 2500;

/** Titik mulai tiap gerak masuk; akhirnya selalu keadaan asli elemen. */
const ENTRANCES: Record<string, Keyframe[]> = {
  kiri: [{ translate: "-24% 0", opacity: 0, offset: 0 }, SOLID],
  kanan: [{ translate: "24% 0", opacity: 0, offset: 0 }, SOLID],
  naik: [{ translate: "0 28%", opacity: 0, offset: 0 }, SOLID],
  huruf: [{ translate: "0 55%", rotate: "9deg", opacity: 0, offset: 0 }, SOLID],
  tempel: [{ translate: "0 -5%", rotate: "-5deg", scale: "1.1", opacity: 0, offset: 0 }, SOLID],
  // Cap tinta: turun dari dekat mata, lalu menempel.
  cap: [{ scale: "1.9", rotate: "10deg", opacity: 0, offset: 0 }, SOLID],
  mekar: [{ scale: "0.6", opacity: 0, offset: 0 }, SOLID],
  // Lembar di kiri dan kanan poster menyebar keluar dari balik gambar.
  "sebar-kiri": [{ translate: "85% 6%", rotate: "14deg", opacity: 0, offset: 0 }, SOLID],
  "sebar-kanan": [{ translate: "-85% 6%", rotate: "-14deg", opacity: 0, offset: 0 }, SOLID],
  coret: [
    { clipPath: "inset(-100% 100% -100% -5%)" },
    { clipPath: "inset(-100% -5% -100% -5%)" },
  ],
};

/**
 * Panggung gerak halaman pemilihan.
 *
 * `data-gerak="kiri"` membuat elemen masuk satu kali saat induknya terlihat;
 * `data-tunda` menundanya sekian milidetik. `data-poster` mencondongkan lapisan
 * `.dalam` di dalamnya ke arah kursor atau jari. Tautan ke bagian lain di halaman
 * ini digulir mulus. Tanpa JavaScript, atau bila pengguna
 * memilih gerak minimal, semua elemen langsung tampil di tempatnya.
 */
export function MotionStage({
  atOnce = false,
  ...props
}: Omit<ComponentProps<"div">, "ref"> & {
  /** Yang sudah terlihat saat halaman dibuka ikut bergerak masuk. */
  atOnce?: boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const leaning = useRef<HTMLElement | null>(null);

  // Sebelum halaman dilukis, supaya elemennya tidak sempat berkedip.
  useLayoutEffect(() => {
    const root = stage.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = new Map<Element, Animation[]>();
    // Di balik tirai, gerak masuknya menunggu sampai tirainya terbuka.
    const curtain = curtainOpening();
    let left = false;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          const animations = waiting.get(target) ?? [];
          waiting.delete(target);
          observer.unobserve(target);
          for (const animation of animations) {
            // Menunggu gambarnya siap, supaya geraknya tidak habis sebelum gambarnya tampil.
            const el = (animation.effect as KeyframeEffect).target!;
            void Promise.race([picturesReady(el), pause(PATIENCE)]).then(() => {
              if (left) animation.cancel();
              else animation.play();
            });
          }
        }
      },
      { rootMargin: atOnce ? "0px" : "0px 0px -20% 0px" },
    );

    // Gambarnya dimuat dan diurai dua layar sebelumnya, selagi belum ada yang bergerak.
    const ahead = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          ahead.unobserve(target);
          void picturesReady(target);
        }
      },
      { rootMargin: "200% 0px" },
    );

    const prepare = (scope: Element) => {
      const below = [...scope.querySelectorAll<HTMLElement | SVGElement>("[data-gerak]")].filter(
        // Yang sudah terlihat dibiarkan, supaya tidak hilang lalu muncul lagi.
        (el) => atOnce || el.parentElement!.getBoundingClientRect().top >= window.innerHeight * 0.8,
      );
      for (const el of below) {
        const frames = ENTRANCES[el.dataset.gerak ?? ""];
        if (!frames) continue;
        const animation = el.animate(frames, {
          duration: 1100,
          delay: Number(el.dataset.tunda ?? 0),
          easing: "cubic-bezier(0.22, 0.9, 0.32, 1)",
          fill: "backwards",
        });
        animation.pause();
        // Yang diamati induknya, karena elemennya sendiri sedang tergeser.
        const parent = el.parentElement!;
        ahead.observe(el);
        waiting.set(parent, [...(waiting.get(parent) ?? []), animation]);
        if (curtain) void curtain.then(() => !left && observer.observe(parent));
        else observer.observe(parent);
      }
    };

    prepare(root);
    // Calon dan surat suara datang menyusul dari server.
    const arrivals = new MutationObserver((records) => {
      for (const { addedNodes } of records) {
        addedNodes.forEach((node) => node instanceof Element && prepare(node));
      }
    });
    arrivals.observe(root, { childList: true, subtree: true });

    return () => {
      left = true;
      arrivals.disconnect();
      observer.disconnect();
      ahead.disconnect();
      waiting.forEach((animations) => animations.forEach((animation) => animation.cancel()));
    };
  }, [atOnce]);

  const release = () => {
    leaning.current?.style.removeProperty("--x");
    leaning.current?.style.removeProperty("--y");
    leaning.current = null;
  };

  const lean = (e: PointerEvent) => {
    const poster = (e.target as Element).closest<HTMLElement>("[data-poster]");
    if (poster !== leaning.current) release();
    if (!poster) return;
    leaning.current = poster;
    const box = poster.getBoundingClientRect();
    poster.style.setProperty("--x", (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    poster.style.setProperty("--y", (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
  };

  const follow = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const target = link && document.getElementById(link.hash.slice(1));
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    window.history.pushState(null, "", link.hash);
    // Tab berikutnya lanjut dari bagian yang dituju, sama seperti tautan biasa.
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    glideTo(target);
  };

  return (
    <div
      {...props}
      ref={stage}
      onClick={follow}
      onPointerDown={lean}
      onPointerMove={lean}
      onPointerLeave={release}
      onPointerCancel={release}
      onPointerUp={(e) => e.pointerType !== "mouse" && release()}
    />
  );
}
