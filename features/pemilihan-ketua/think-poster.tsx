import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";

import { LoosePaper } from "@/features/pemilihan-ketua/loose-papers";
import { PaperCut } from "@/features/pemilihan-ketua/paper-cut";
import { PinnedPoster, scrub, u } from "@/features/pemilihan-ketua/pinned-poster";
import { mastheadSize } from "@/features/pemilihan-ketua/poster";
import { cn } from "@/lib/utils";
import kusut from "@/public/pemilihan/kertas-kusut.webp";
import kertas1 from "@/public/pemilihan/pikir-kertas-1.webp";
import kertas2 from "@/public/pemilihan/pikir-kertas-2.webp";
import kertas3 from "@/public/pemilihan/pikir-kertas-3.webp";
import kertas4 from "@/public/pemilihan/pikir-kertas-4.webp";
import kertas5 from "@/public/pemilihan/pikir-kertas-5.webp";
import kertas6 from "@/public/pemilihan/pikir-kertas-6.webp";
import patung from "@/public/pemilihan/pikir-patung.webp";
import piringan from "@/public/pemilihan/pilihan-piringan.webp";
import lingkar from "@/public/pemilihan/sesudah-lingkar.webp";

const sizes = (width: number) => `(min-width: 768px) ${Math.round(width * 4.4)}px, ${Math.round(width)}vw`;

/** Semua letak di poster ini dalam satuan `u`, dari kiri dan dari bawah panggung selebar 100. */
const DISC = { x: 52, y: 95, width: 96 };
const STATUE = { left: 7, bottom: 35.6, width: 105.6 };
const EYE = { x: 50.6, y: 102.8, width: 32 };

type TScrap = {
  src: StaticImageData;
  width: number;
  /** Tengahnya setelah menyingkir ke pinggir. */
  x: number;
  y: number;
  /** Tengahnya saat masih menutupi wajah, dan putarannya. */
  from: [x: number, y: number];
  turn: number;
};

/** Kertas suara yang sama dengan di sampul: dari menutupi wajah, menyingkir ke sekelilingnya. */
const SCRAPS: TScrap[] = [
  { src: kertas1, width: 34, x: 10, y: 113, from: [44, 101], turn: -16 },
  { src: kertas6, width: 27, x: 92, y: 65, from: [66, 78], turn: 22 },
  { src: kertas3, width: 23, x: 9, y: 66, from: [42, 79], turn: 20 },
  { src: kertas5, width: 29, x: 93, y: 88, from: [63, 93], turn: -18 },
  { src: kertas2, width: 25, x: 7, y: 89, from: [51, 89], turn: 14 },
  { src: kertas4, width: 29, x: 92, y: 112, from: [58, 109], turn: 12 },
];

/**
 * Jeda sebelum surat suara, disusun seperti poster pilihan: judul berbayang, piringan hitam,
 * guntingan kertas, lalu lembar krem. Kertas yang menutupi wajahnya menyingkir mengikuti
 * guliran, lalu matanya dilingkari seperti di sampul. Tidak ada pilihan yang disebut.
 */
export function ThinkPoster() {
  return (
    <PinnedPoster
      id="pikir-sendiri"
      labelledBy="judul-pikir-sendiri"
      hold={150}
      last
      className="bg-red-main pt-[min(20vw,8.4rem)] text-ink"
      torn={
        <span aria-hidden className="absolute inset-0">
          <span className="raster-merah absolute inset-0" />
          <span
            className="absolute inset-0 bg-size-[100%_auto] opacity-30 mix-blend-hard-light"
            style={{ backgroundImage: `url("${kusut.src}")` }}
          />
        </span>
      }
    >
      <h2 id="judul-pikir-sendiri" className="sr-only">
        Pikir sendiri
      </h2>

      {/* `--naik`: di layar jangkung semuanya naik bersama, supaya ruang lebihnya terbagi. */}
      <div
        className="absolute inset-0 overflow-x-clip"
        style={{ "--u": "min(1cqw, 0.565cqh)", "--naik": `calc((100cqh - ${u(177)}) * 0.45)` } as CSSProperties}
      >
        <div
          aria-hidden
          className="absolute top-0 bottom-(--naik)"
          style={{ width: u(100), left: `calc(50cqw - ${u(50)})` }}
        >
          <Image
            src={piringan}
            alt=""
            sizes={sizes(DISC.width)}
            className="gulir absolute"
            style={{ ...at(DISC.x, DISC.y, DISC.width, 1), ...scrub({ size: "0.4", from: "entry 25%", to: "contain 4%" }) }}
          />

          <Word
            text="PIKIR"
            bottom={122}
            className="cetak-geser text-cream"
            range={(i) => [`entry ${40 + i * 6}%`, `entry ${76 + i * 6}%`]}
          />

          <div className="absolute" style={{ left: u(STATUE.left), bottom: u(STATUE.bottom), width: u(STATUE.width) }}>
            <PaperCut>
              <Image src={patung} alt="" sizes={sizes(STATUE.width)} className="h-auto w-full" />
            </PaperCut>
          </div>

          <Image
            src={lingkar}
            alt=""
            sizes={sizes(EYE.width)}
            className="gulir-lingkar absolute"
            style={{
              ...at(EYE.x, EYE.y, EYE.width, lingkar.width / lingkar.height),
              ...scrub({ from: "contain 52%", to: "contain 72%" }),
            }}
          />

          {SCRAPS.map((scrap, i) => (
            <Scrap key={scrap.src.src} {...scrap} start={(SCRAPS.length - 1 - i) * 5} />
          ))}
        </div>

        <div
          className="gulir absolute inset-x-[4.5cqw]"
          style={{
            bottom: `calc(${u(7)} + var(--naik))`,
            height: u(45),
            ...scrub({ x: `0 ${u(12)}`, turn: "2.5deg", from: "contain 14%", to: "contain 38%" }),
          }}
        >
          <span aria-hidden className="lembar absolute inset-0 -rotate-[1.2deg]" />
          <div aria-hidden className="absolute inset-0">
            <Word
              text="SENDIRI."
              bottom={12.5}
              width={80}
              className="text-red-main"
              range={(i) => [`contain ${18 + i * 2}%`, `contain ${34 + i * 2}%`]}
            />
          </div>
          <p className="absolute inset-x-0 text-center text-[max(1.0625rem,4.4cqw)] leading-snug font-bold md:text-xl" style={{ bottom: u(6) }}>
            Baca, timbang, lalu putuskan.
          </p>
        </div>
      </div>
    </PinnedPoster>
  );
}

/** Kotak yang tengahnya di (x, y). */
function at(x: number, y: number, width: number, ratio: number): CSSProperties {
  return { left: u(x - width / 2), bottom: u(y - width / ratio / 2), width: u(width), aspectRatio: ratio };
}

/** Satu kata sehuruf dengan judul sampul; hurufnya naik satu per satu. Titiknya hitam. */
function Word({
  text,
  bottom,
  width = 95,
  className,
  range,
}: {
  text: string;
  bottom: number;
  width?: number;
  className?: string;
  /** Mulai dan akhir gerak huruf ke-i. */
  range: (i: number) => [from: string, to: string];
}) {
  return (
    <p
      className={cn("absolute inset-x-0 overflow-clip text-center font-sampul leading-[1.16] whitespace-nowrap", className)}
      style={{ bottom: u(bottom), fontSize: u(mastheadSize(text, width)) }}
    >
      {[...text].map((letter, i) => (
        <span
          key={i}
          className={cn("gulir inline-block", letter === "." && "text-ink")}
          style={scrub({ x: "0 110%", turn: "7deg", from: range(i)[0], to: range(i)[1] })}
        >
          {letter}
        </span>
      ))}
    </p>
  );
}

/** Sobekan yang menyingkir dari wajah; tanpa gerak, langsung di pinggir. */
function Scrap({ src, width, x, y, from, turn, start }: TScrap & { start: number }) {
  return (
    <div
      className="gulir absolute"
      style={{
        ...at(x, y, width, src.width / src.height),
        ...scrub({
          x: `${u(from[0] - x)} ${u(y - from[1])}`,
          turn: `${turn}deg`,
          size: "1.35",
          from: `contain ${start}%`,
          to: `contain ${start + 24}%`,
        }),
      }}
    >
      <LoosePaper>
        <Image src={src} alt="" draggable={false} sizes={sizes(width * 1.35)} className="h-auto w-full" />
      </LoosePaper>
    </div>
  );
}
