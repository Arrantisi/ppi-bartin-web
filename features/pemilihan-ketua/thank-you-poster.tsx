import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { MotionStage } from "@/features/pemilihan-ketua/motion-stage";
import { mastheadSize, RisingLetters } from "@/features/pemilihan-ketua/poster";
import { cn } from "@/lib/utils";
import kertasKanan from "@/public/pemilihan/pilihan-kertas-1-kanan.webp";
import kertasKiri from "@/public/pemilihan/pilihan-kertas-1-kiri.webp";
import piringan from "@/public/pemilihan/pilihan-piringan.webp";
import latar from "@/public/pemilihan/sampul-latar.webp";
import huruf1 from "@/public/pemilihan/terima-kasih-huruf-1.webp";
import huruf2 from "@/public/pemilihan/terima-kasih-huruf-2.webp";
import huruf3 from "@/public/pemilihan/terima-kasih-huruf-3.webp";
import huruf4 from "@/public/pemilihan/terima-kasih-huruf-4.webp";
import huruf5 from "@/public/pemilihan/terima-kasih-huruf-5.webp";
import kartu from "@/public/pemilihan/terima-kasih-kartu.webp";
import orang1 from "@/public/pemilihan/terima-kasih-orang-1.webp";
import orang2 from "@/public/pemilihan/terima-kasih-orang-2.webp";
import orang3 from "@/public/pemilihan/terima-kasih-orang-3.webp";
import orang4 from "@/public/pemilihan/terima-kasih-orang-4.webp";
import orang5 from "@/public/pemilihan/terima-kasih-orang-5.webp";

/**
 * Urut dari belakang ke depan. `x` dan `y` tengah wajahnya, dalam cqw dari sudut kiri
 * atas kerumunan; `turn` urutan hurufnya. Dibuat dengan scripts/terima-kasih-pemilu.py.
 */
const CROWD = [
  { person: orang2, letter: huruf2, x: 30, y: 17, depth: 4, turn: 1 },
  { person: orang4, letter: huruf4, x: 70.5, y: 17, depth: 4, turn: 3 },
  { person: orang1, letter: huruf1, x: 11.5, y: 37, depth: 9, turn: 0 },
  { person: orang5, letter: huruf5, x: 88.5, y: 37, depth: 9, turn: 4 },
  { person: orang3, letter: huruf3, x: 50, y: 48, depth: 14, turn: 2 },
];
// Lebar gambar orang dan letak wajah di dalamnya, dalam cqw.
const PERSON = { width: 84, faceX: 42, faceY: 18.9 };
const LETTER = { width: 25, height: 27.3 };

const PERSON_SIZES = "(min-width: 768px) 700px, 84vw";
const LETTER_SIZES = "(min-width: 768px) 210px, 25vw";

/**
 * Serpihan surat suara yang turun pelan di belakang judul: letak mendatar dan lebar
 * (cqw), lama turun dan mulainya (detik), lalu warnanya.
 */
const SCRAPS = [
  [4, 3.4, 13, 1, "bg-cream"], [13, 2.2, 10, 6, "bg-ink"], [22, 4.2, 15, 11, "bg-red-deep"],
  [33, 2.6, 11, 3, "bg-cream"], [41, 3.6, 14, 8, "bg-ink"], [52, 2.4, 12, 0, "bg-cream"],
  [60, 4, 16, 5, "bg-red-deep"], [68, 2.8, 11, 9, "bg-cream"], [77, 3.4, 14, 2, "bg-ink"],
  [85, 2.4, 10, 7, "bg-cream"], [92, 3.8, 15, 12, "bg-cream"], [-9, 3.2, 12, 4, "bg-ink"],
  [106, 3, 13, 10, "bg-cream"], [-22, 3.8, 15, 8, "bg-cream"], [120, 3.6, 14, 3, "bg-ink"],
] as const;

const at = (left: number, top: number, width: number, depth: number) =>
  ({ left: `${left}cqw`, top: `${top}cqw`, width: `${width}cqw`, "--d": depth }) as CSSProperties;

/**
 * Penutup setelah memilih, dibangun seperti sampul halaman pemilihan: judul raksasa
 * di atas merah, lalu satu gambar sampai ke dasar. Kerumunannya guntingan foto yang
 * wajahnya ditempeli S-U-A-R-A dan menimpa judul; pesannya dicetak di atas bagian
 * bawahnya yang gelap. Orangnya model foto. Tidak menunjukkan pilihan siapa pun.
 *
 * `VoteCurtain` membuka halaman ini setelah gambar `data-tirai` termuat.
 */
export function ThankYouPoster({ period, action }: { period: string | null; action: ReactNode }) {
  return (
    <MotionStage
      atOnce
      data-halaman="gelap"
      className="relative isolate -mx-4 -mt-4 -mb-28 flex flex-1 flex-col overflow-clip bg-red-main font-profil md:mx-[calc(50%-50vw)] md:-mt-6 md:-mb-12"
    >
      <Image src={latar} alt="" aria-hidden loading="eager" sizes="100vw" className="absolute inset-0 -z-10 size-full object-cover" />
      <span aria-hidden className="kilap pointer-events-none absolute inset-0 -z-10" />

      <section
        data-poster
        aria-labelledby="judul-terima-kasih"
        // Lebarnya mengikuti tinggi layar, supaya posternya selalu utuh sampai tombolnya.
        className="@container relative mx-auto flex w-full max-w-[max(17rem,calc((100svh-4rem-env(safe-area-inset-bottom))/1.98))] flex-1 flex-col text-cream md:max-w-[clamp(26rem,calc((100dvh-8rem)/1.42),52rem)] lg:max-w-[clamp(26rem,calc((100dvh-8rem)/1.27),52rem)]"
      >
        <div aria-hidden className="absolute inset-0">
          {SCRAPS.map(([x, size, seconds, start, color]) => (
            <span
              key={x}
              className={cn("serpih absolute top-0 aspect-4/5", color)}
              style={{ left: `${x}cqw`, width: `${size}cqw`, animationDuration: `${seconds}s`, animationDelay: `${-start}s` }}
            />
          ))}
        </div>
        <div className="relative px-[4.5cqw] pt-[max(3.5cqw,0.875rem)]">
          <p aria-hidden className="flex justify-between gap-2 text-[max(0.75rem,2.4cqw)] leading-tight font-bold whitespace-nowrap uppercase">
            <span>Ketua PPI Bartin</span>
            {period && <span>Periode {period}</span>}
          </p>
          <h1 id="judul-terima-kasih" className="-ml-[0.03em] font-sampul leading-[1.12] uppercase">
            <span className="sr-only">Terima kasih sudah ikut memilih</span>
            <span className="block md:hidden">
              <span className="cetak-geser block" style={{ fontSize: `${mastheadSize("Terima").toFixed(2)}cqw` }}>
                <RisingLetters>Terima</RisingLetters>
              </span>
              <span className="cetak-geser -mt-[0.14em] block" style={{ fontSize: `${mastheadSize("Kasih").toFixed(2)}cqw` }}>
                <RisingLetters delay={250}>Kasih</RisingLetters>
              </span>
            </span>
            <span className="cetak-geser hidden md:block" style={{ fontSize: `${mastheadSize("Terima kasih").toFixed(2)}cqw` }}>
              <RisingLetters>Terima kasih</RisingLetters>
            </span>
          </h1>
          {period && (
            <p className="sr-only">Suaramu untuk Pemilihan Ketua PPI Bartin periode {period} sudah tercatat.</p>
          )}
        </div>

        <div className="relative -mt-[7cqw] flex min-h-[104cqw] flex-1 flex-col justify-end">
          <div aria-hidden className="absolute inset-0">
            <div className="absolute top-[2cqw] left-[2cqw] w-[96cqw]">
              <Image src={piringan} alt="" data-gerak="mekar" data-tunda={150} loading="eager" sizes="(min-width: 768px) 780px, 96vw" className="h-auto w-full" />
            </div>
            {/* Dipotong di dasar poster; sisi dan kepalanya boleh melewati wadah. */}
            <div className="absolute inset-0 [clip-path:inset(-30cqw_-100vw_0)]">
              <div className="absolute top-[14cqw] -left-[38cqw] hidden w-[46cqw] md:block">
                <Image src={kertasKanan} alt="" data-gerak="sebar-kiri" data-tunda={500} sizes="380px" className="h-auto w-full" />
              </div>
              <div className="absolute top-[14cqw] -right-[38cqw] hidden w-[46cqw] md:block">
                <Image src={kertasKiri} alt="" data-gerak="sebar-kanan" data-tunda={500} sizes="380px" className="h-auto w-full" />
              </div>
              {CROWD.map(({ person, x, y, depth }, i) => (
                <div key={person.src} className="dalam absolute" style={at(x - PERSON.faceX, y - PERSON.faceY, PERSON.width, depth)}>
                  <Image
                    src={person}
                    alt=""
                    data-gerak="naik"
                    data-tirai
                    data-tunda={300 + i * 130}
                    loading="eager"
                    sizes={PERSON_SIZES}
                    className="h-auto w-full"
                  />
                </div>
              ))}
              <span className="absolute inset-x-[calc(50%-52vw)] bottom-0 h-[62cqw] bg-linear-to-t from-ink from-38% via-ink/75 via-62% to-transparent" />
            </div>
            {CROWD.map(({ letter, x, y, depth, turn }) => (
              <div
                key={letter.src}
                className="dalam absolute"
                style={at(x - LETTER.width / 2, y - LETTER.height / 2, LETTER.width, depth + 3)}
              >
                <Image
                  src={letter}
                  alt=""
                  data-gerak="tempel"
                  data-tirai
                  data-tunda={1200 + turn * 170}
                  loading="eager"
                  sizes={LETTER_SIZES}
                  className="h-auto w-full transition-[rotate,scale] duration-500 ease-out hover:scale-108 hover:-rotate-6 motion-reduce:transition-none"
                />
              </div>
            ))}
          </div>

          <div data-gerak="naik" data-tunda={700} className="relative px-[4.5cqw] pt-[4cqw] pb-[4cqw]">
            <p>
              <span
                className="block font-sampul leading-[1.12] whitespace-nowrap uppercase"
                style={{ fontSize: `${mastheadSize("Satu suaramu").toFixed(2)}cqw` }}
              >
                Satu suaramu{" "}
              </span>
              <span className="block text-[max(1rem,5.4cqw)] leading-tight font-bold text-balance">
                sangat berdampak pada keberlangsungan&nbsp;PPI
              </span>
            </p>
          </div>
          <div aria-hidden className="dalam absolute right-0 bottom-[33cqw] w-[29cqw] lg:-right-[27cqw] lg:bottom-[12cqw] lg:w-[34cqw]" style={{ "--d": 20 } as CSSProperties}>
            <Image src={kartu} alt="" data-gerak="cap" data-tirai data-tunda={2150} loading="eager" sizes="(min-width: 768px) 250px, 29vw" className="h-auto w-full" />
          </div>
        </div>
        <div className="relative z-10 mx-[calc(50%-50vw)]">{action}</div>
      </section>
    </MotionStage>
  );
}
