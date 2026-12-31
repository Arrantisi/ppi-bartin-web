import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";

import { PinnedPoster, scrub, Torn } from "@/features/pemilihan-ketua/pinned-poster";
import kusut from "@/public/pemilihan/kertas-kusut.webp";
import tangga1 from "@/public/pemilihan/tangga-1.webp";
import tangga10 from "@/public/pemilihan/tangga-10.webp";
import tangga11 from "@/public/pemilihan/tangga-11.webp";
import tangga2 from "@/public/pemilihan/tangga-2.webp";
import tangga3 from "@/public/pemilihan/tangga-3.webp";
import tangga4 from "@/public/pemilihan/tangga-4.webp";
import tangga5 from "@/public/pemilihan/tangga-5.webp";
import tangga6 from "@/public/pemilihan/tangga-6.webp";
import tangga7 from "@/public/pemilihan/tangga-7.webp";
import tangga8 from "@/public/pemilihan/tangga-8.webp";
import tangga9 from "@/public/pemilihan/tangga-9.webp";
import judul from "@/public/pemilihan/tangga-judul.webp";
import garis from "@/public/pemilihan/tangga-judul-garis.webp";
import sketsa from "@/public/pemilihan/tangga-sketsa.webp";

/**
 * Anak tangga dari yang terdekat, dalam persen panggung 100 x 175; dicetak oleh
 * scripts/tangga-pemilu.py.
 */
const STEPS: { src: StaticImageData; left: number; top: number; width: number }[] = [
  { src: tangga1, left: -38.17, top: 84.81, width: 114.25 },
  { src: tangga2, left: -23.67, top: 66.38, width: 92.92 },
  { src: tangga3, left: 1.67, top: 54.67, width: 74.67 },
  { src: tangga4, left: 26.83, top: 41.38, width: 62.83 },
  { src: tangga5, left: 44.08, top: 31.71, width: 52.67 },
  { src: tangga6, left: 54.83, top: 26.10, width: 44.17 },
  { src: tangga7, left: 60.25, top: 22.00, width: 36.92 },
  { src: tangga8, left: 61.75, top: 18.90, width: 30.92 },
  { src: tangga9, left: 60.75, top: 14.10, width: 28.08 },
  { src: tangga10, left: 61.58, top: 6.62, width: 21.00 },
  { src: tangga11, left: 72.75, top: 0, width: 20.75 },
];

/** Panggungnya selebar poster di HP, dan dibatasi tinggi layar di layar yang lebar. */
const STAGE = { "--w": "min(100cqw, 57cqh)" } as CSSProperties;
const w = (size: number) => `calc(var(--w) * ${size / 100})`;

/** Letak judulnya, sama untuk yang di belakang tangga dan garis tepinya di depan. */
const TITLE = { left: "2.5%", top: "3.4%", width: "62%" };

/** Satu suara satu anak tangga: tangganya tersusun dari bawah ke atas mengikuti guliran. */
export function StairsPoster({ period }: { period: string | null }) {
  return (
    <PinnedPoster
      id="naik-bersama"
      labelledBy="judul-naik-bersama"
      hold={130}
      last
      className="bg-red-main text-cream"
      torn={<Torn seed={16} className="fill-red-main" />}
    >
      <h2 id="judul-naik-bersama" className="sr-only">
        Naik bersama
      </h2>
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 -bottom-[15svh] bg-red-main bg-cover bg-blend-soft-light"
        style={{ backgroundImage: `url("${kusut.src}")` }}
      />
      {/* Lebih panjang dari posternya: Safari memperlihatkan bawahnya saat bilah alamatnya mengecil. */}
      <div className="absolute inset-x-0 top-0 -bottom-[15svh] overflow-clip">
        <div
          className="absolute bottom-[15svh] aspect-[100/175]"
          style={{ ...STAGE, width: "var(--w)", left: "calc(50cqw - var(--w) / 2)" }}
        >
          <div aria-hidden className="absolute" style={TITLE}>
            <Image
              src={judul}
              alt=""
              sizes="(min-width: 768px) 440px, 65vw"
              className="gulir h-auto w-full"
              style={scrub({ x: "-60% 0", from: "entry 20%", to: "entry 90%" })}
            />
          </div>
          {/* Yang jauh di belakang, jadi urutannya dibalik. */}
          {STEPS.map(({ src, left, top, width }, i) => (
            <div
              key={src.src}
              aria-hidden
              className="absolute"
              style={{ left: `${left}%`, top: `${top}%`, width: `${width}%` }}
            >
              <Image
                src={src}
                alt=""
                sizes={`(min-width: 768px) ${Math.round(width * 6)}px, ${Math.round(width)}vw`}
                className="gulir h-auto w-full"
                style={scrub({
                  x: `${i % 2 ? 70 : -70}% ${60 + i * 25}%`,
                  turn: i % 2 ? "16deg" : "-16deg",
                  fade: "0",
                  from: i < 3 ? `entry ${22 + i * 20}%` : `contain ${(i - 3) * 6}%`,
                  to: i < 3 ? `entry ${62 + i * 19}%` : `contain ${(i - 3) * 6 + 16}%`,
                })}
              />
            </div>
          )).reverse()}
          <div aria-hidden className="absolute" style={TITLE}>
            <Image
              src={garis}
              alt=""
              sizes="(min-width: 768px) 440px, 65vw"
              className="gulir h-auto w-full"
              style={scrub({ fade: "0", from: "contain 58%", to: "contain 74%" })}
            />
          </div>
          <div className="absolute" style={{ left: "71%", top: "52%", width: "27%" }}>
            <Image
              src={sketsa}
              alt=""
              sizes="(min-width: 768px) 180px, 27vw"
              className="gulir-buka h-auto w-full"
              style={{ "--mulai": "contain 30%", "--akhir": "contain 70%", "--tutup": "100% 0 0 0" } as CSSProperties}
            />
            <p className="mt-[6%] leading-tight font-bold" style={{ fontSize: `max(0.9375rem, ${w(4.2)})` }}>
              <span
                className="gulir block"
                style={scrub({ x: "0 60%", fade: "0", from: "contain 20%", to: "contain 36%" })}
              >
                Satu suara, satu anak tangga.
              </span>
            </p>
            {period && (
              <p className="mt-[5%] font-bold" style={{ fontSize: `max(0.8125rem, ${w(3)})` }}>
                <span className="gulir block" style={scrub({ fade: "0", from: "contain 26%", to: "contain 42%" })}>
                  {period}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </PinnedPoster>
  );
}
