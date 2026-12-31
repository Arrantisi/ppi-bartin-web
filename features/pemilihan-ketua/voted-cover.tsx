import Image, { type StaticImageData } from "next/image";

import { CoverJump } from "@/features/pemilihan-ketua/editorial-cover";
import { PortalExit } from "@/features/pemilihan-ketua/portal-exit";
import { cn } from "@/lib/utils";
import dasar from "@/public/pemilihan/sudah-memilih-dasar.webp";
import huruf1 from "@/public/pemilihan/sudah-memilih-huruf-1.webp";
import huruf2 from "@/public/pemilihan/sudah-memilih-huruf-2.webp";
import huruf3 from "@/public/pemilihan/sudah-memilih-huruf-3.webp";
import huruf4 from "@/public/pemilihan/sudah-memilih-huruf-4.webp";
import huruf5 from "@/public/pemilihan/sudah-memilih-huruf-5.webp";
import huruf6 from "@/public/pemilihan/sudah-memilih-huruf-6.webp";
import huruf7 from "@/public/pemilihan/sudah-memilih-huruf-7.webp";
import jembatan from "@/public/pemilihan/sudah-memilih-jembatan.webp";
import kabut from "@/public/pemilihan/sudah-memilih-kabut.webp";
import matahari from "@/public/pemilihan/sudah-memilih-matahari.webp";
import merah from "@/public/pemilihan/sudah-memilih-merah.webp";
import orang from "@/public/pemilihan/sudah-memilih-orang.webp";
import tebing from "@/public/pemilihan/sudah-memilih-tebing.webp";

type TLayer = { name: string; src: StaticImageData; left: number; top: number; width: number };

/**
 * Lapisan pemandangan dari belakang ke depan. Letaknya dalam cqw di kanvas 100 x 125,
 * dicetak oleh scripts/sudah-memilih-pemilu.py.
 */
const LAYERS: TLayer[] = [
  { name: "matahari", src: matahari, left: 48.08, top: 7, width: 51.92 },
  { name: "kabut", src: kabut, left: 0, top: 43.5, width: 100 },
  { name: "jembatan", src: jembatan, left: 39.67, top: 12.08, width: 60.33 },
  { name: "tebing", src: tebing, left: 0, top: 50.67, width: 100 },
  { name: "orang", src: orang, left: 0, top: 58.33, width: 51.92 },
  { name: "merah", src: merah, left: 0, top: 75.58, width: 100 },
  { name: "dasar", src: dasar, left: 0, top: 89.25, width: 100 },
];

/** S-U-A-R-A-M-U, digunting dari kertas kusut oleh scripts/judul-sudah-memilih.py. */
const LETTERS = [huruf1, huruf2, huruf3, huruf4, huruf5, huruf6, huruf7];

const LINE = "block w-max overflow-clip font-sampul leading-[1.13] uppercase";
/** Dua baris bawah berhenti sebelum tepi mataharinya. */
const SMALL = "text-[12.4cqw] max-md:[@media(min-aspect-ratio:3/5)]:text-[11.4cqw]";

/**
 * Sampul untuk yang sudah memilih: sosok bermantel berdiri di balok beton, menatap
 * matahari kertas merah dan jembatan air batu, dengan tebing kertas sobek di depannya.
 *
 * `reopen-link.tsx` merakit sampul ini dari potongan halaman terima kasih: kertas
 * merahnya menjadi tebing `merah`, piringannya `matahari`, dan S-U-A-R-A kata pertama
 * judulnya. Penandanya `data-lapis`, `data-suara`, `data-susul`, `data-naik`, dan `data-depan`.
 */
export function VotedCover({ title, period }: { title: string; period: string | null }) {
  return (
    <header
      data-poster
      className="@container relative flex flex-col overflow-clip bg-cream font-profil text-ink max-md:min-h-svh"
    >
      <h1 className="sr-only">
        Suaramu sudah tercatat di {title}
        {period && !title.includes(period) && ` ${period}`}
      </h1>
      <PortalExit />

      <div className="relative min-h-[150cqw] flex-1 max-md:min-h-[122cqw]">
        <div
          aria-hidden
          className="absolute bottom-0 left-0 h-[125cqw] w-full max-md:[@media(min-aspect-ratio:3/5)]:-bottom-[17cqw]"
        >
          {LAYERS.map(({ name, src, left, top, width }) => (
            <div
              key={name}
              data-lapis={name}
              data-depan={name === "dasar" || name === "merah" ? "" : undefined}
              className="absolute"
              style={{ left: `${left}cqw`, top: `${top}cqw`, width: `${width}cqw` }}
            >
              <Image
                src={src}
                alt=""
                loading="eager"
                sizes={`(min-width: 768px) ${Math.round(width * 6.8)}px, ${Math.ceil(width)}vw`}
                className="h-auto w-full"
              />
            </div>
          ))}
        </div>

        <div aria-hidden className="relative px-[4.5cqw] pt-[3.5cqw]">
          <p
            data-muncul
            className="flex justify-between gap-4 text-[max(0.8125rem,3.2cqw)] leading-tight font-bold whitespace-nowrap uppercase"
          >
            <span>Ketua PPI Bartin</span>
            {period && <span>Periode {period}</span>}
          </p>

          {/* Satu em seratus piksel gambarnya, jadi ketujuh hurufnya pas selebar halaman. */}
          <div className="-mx-[1.8cqw] mt-[0.8cqw] -mb-[0.4cqw] flex text-[5.97cqw] max-md:[@media(min-aspect-ratio:3/5)]:text-[4.7cqw]">
            {LETTERS.map((src, i) => (
              <Image
                key={src.src}
                src={src}
                alt=""
                data-suara={i < 5 ? "" : undefined}
                data-susul={i < 5 ? undefined : ""}
                loading="eager"
                sizes="(min-width: 768px) 144px, 22vw"
                className="tempel h-auto max-w-none shrink-0 -mr-[0.46em]"
                style={{
                  width: `${src.width / 100}em`,
                  rotate: `${i % 2 ? 1.1 : -1.1}deg`,
                  animationDelay: `${i * 80}ms`,
                }}
              />
            ))}
          </div>
          <p>
            <span className={cn(SMALL, LINE)}>
              <span data-naik className="block">Sudah</span>
            </span>
            <span className={cn(SMALL, LINE, "-mt-[1cqw] text-red-main")}>
              <span data-naik className="block">Tercatat</span>
            </span>
          </p>
          <span data-muncul className="mt-[2cqw] block h-[1.1cqw] w-[11cqw] bg-red-main" />
          <p
            data-muncul
            className="mt-[3cqw] w-[35cqw] text-[max(1rem,3.4cqw)] leading-snug font-bold text-balance max-md:[@media(min-aspect-ratio:3/5)]:hidden"
          >
            Satu orang, satu suara.
          </p>
        </div>
      </div>

      <div data-depan className="relative -mt-px">
        <span aria-hidden className="absolute inset-x-0 bottom-full h-[5cqw] bg-linear-to-t from-ink to-transparent" />
        <CoverJump href="#suara-aman" className="bg-ink text-cream hover:bg-cream hover:text-ink">
          Lalu bagaimana?
        </CoverJump>
      </div>
    </header>
  );
}
