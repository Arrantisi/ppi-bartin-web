"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import { MARGIN } from "@/features/pemilihan-ketua/paper-cut-margin";
import type { TPaperCutJob } from "@/features/pemilihan-ketua/paper-cut.worker";
import kertasFoto from "@/public/pemilihan/kertas-foto.webp";
import gunting from "@/public/pemilihan/kertas-gunting.png";
import kusut from "@/public/pemilihan/kertas-kusut.webp";

const MAX_WIDTH = 900;

/** Guntingan yang sedang dibuat, supaya gerak masuknya bisa menunggu. */
const making = new WeakMap<Element, Promise<void>>();

/** Selesai begitu semua gambar di `el` siap dilukis, termasuk guntingan kertasnya. */
export function picturesReady(el: Element) {
  const images = el instanceof HTMLImageElement ? [el] : [...el.querySelectorAll("img")];
  return Promise.all(
    images.map((img) => {
      img.loading = "eager";
      return making.get(img) ?? img.decode().catch(() => {});
    }),
  );
}

/**
 * Membungkus satu gambar tanpa latar menjadi guntingan kertas kusut: tepi krem patah-patah,
 * permukaan yang pernah diremas, lembar hitam di bawahnya, lalu bayangan. Bentuk gambarnya
 * sendiri tidak diubah.
 *
 * Dilukis satu kali di Web Worker sebelum terlihat, supaya gulir dan animasi tidak
 * tersendat. Filter SVG dengan hasil yang sama membekukan layar HP. Bila gagal, gambarnya
 * tetap tampil sebagai foto hitam putih.
 */
export function PaperCut({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = box.current?.querySelector("img");
    const canvas = box.current?.querySelector("canvas");
    if (!img || !canvas) return;
    let left = false;

    const near = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        near.disconnect();
        img.loading = "eager";
        const work = cut(img).then(
          (picture) => {
            if (left) return picture.close();
            canvas.width = picture.width;
            canvas.height = picture.height;
            canvas.getContext("bitmaprenderer")!.transferFromImageBitmap(picture);
            canvas.hidden = false;
            img.style.opacity = "0";
          },
          () => {},
        );
        making.set(img, work);
      },
      { rootMargin: "200% 0px" },
    );
    near.observe(img);
    return () => {
      left = true;
      near.disconnect();
    };
  }, []);

  return (
    <div ref={box} className="relative [&>img]:grayscale">
      {children}
      <canvas
        hidden
        aria-hidden
        className="pointer-events-none absolute max-w-none"
        style={{
          left: `${-MARGIN.x * 100}%`,
          top: `${-MARGIN.y * 100}%`,
          width: `${(1 + 2 * MARGIN.x) * 100}%`,
          height: `${(1 + 2 * MARGIN.y) * 100}%`,
        }}
      />
    </div>
  );
}

/** Mengirim gambarnya ke worker; hasilnya siap ditaruh di kanvas. */
async function cut(img: HTMLImageElement) {
  await img.decode();
  const token = (name: string) => getComputedStyle(img).getPropertyValue(name).trim();
  const full = img.offsetWidth * (1 + 2 * MARGIN.x);
  const width = Math.round(Math.min(MAX_WIDTH, full * Math.min(2, window.devicePixelRatio)));
  const absolute = (src: string) => new URL(src, window.location.href).href;
  const job: TPaperCutJob = {
    photo: img.currentSrc,
    crumple: absolute(kusut.src),
    photoCrumple: absolute(kertasFoto.src),
    edges: absolute(gunting.src),
    width,
    unit: width / full,
    ratio: img.offsetHeight / img.offsetWidth,
    cream: token("--cream"),
    ink: token("--ink"),
  };

  const worker = new Worker(new URL("./paper-cut.worker.ts", import.meta.url), { type: "module" });
  try {
    return await new Promise<ImageBitmap>((resolve, reject) => {
      worker.onmessage = ({ data }: MessageEvent<ImageBitmap | null>) =>
        data ? resolve(data) : reject(new Error("Guntingan kertas gagal dibuat"));
      worker.onerror = reject;
      worker.postMessage(job);
    });
  } finally {
    worker.terminate();
  }
}
