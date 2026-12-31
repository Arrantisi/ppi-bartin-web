import { IconCircle, IconCircleCheckFilled, IconQrcode } from "@tabler/icons-react";
import Image from "next/image";
import type { ReactNode } from "react";

import { mastheadSize, RisingLetters, splitName, Wave } from "@/features/pemilihan-ketua/poster";
import { cn } from "@/lib/utils";
import kertasKanan from "@/public/pemilihan/pilihan-kertas-1-kanan.webp";
import kertasKiri from "@/public/pemilihan/pilihan-kertas-1-kiri.webp";
import kotak from "@/public/pemilihan/pilihan-kotak.webp";
import paku from "@/public/pemilihan/pilihan-paku.webp";
import piringan from "@/public/pemilihan/pilihan-piringan.webp";
import type { TElectionWithCandidates } from "@/types/pemilihan-ketua";
import { candidateAssetUrl, isBlankOption } from "@/utils/pemilihan-ketua";

type TCandidate = TElectionWithCandidates["candidates"][number];

/**
 * Surat suara raksasa yang ujungnya sudah masuk ke celah kotak suara. Setelah ada
 * pilihan, lembarnya turun sedikit.
 */
export function BallotBox({
  title,
  titleId,
  intro,
  period,
  ready,
  options,
  children,
}: {
  title: string;
  titleId: string;
  intro: ReactNode;
  period: string | null;
  /** Sudah ada pilihan. */
  ready: boolean;
  options: ReactNode;
  /** Isi muka kotak suara: status dan tombol kirim. */
  children: ReactNode;
}) {
  return (
    <div className="relative isolate overflow-x-clip bg-red-main">
      <span aria-hidden className="raster-merah absolute inset-0" />
      <Wave viewBox="0 0 100 9" d="M0-1H100V4C86 8 70 9 52 5C34 1 16 1 0 6Z" className="lapis-atas top-0" />

      <div className="relative px-[4.5cqw] pt-[13cqw] text-cream">
        <h2
          id={titleId}
          className="cetak-geser -ml-[0.03em] font-sampul leading-[1.12] uppercase"
          style={{ fontSize: `${mastheadSize(title).toFixed(2)}cqw` }}
        >
          <span className="sr-only">{title}</span>
          <RisingLetters>{title}</RisingLetters>
        </h2>
        {intro}
      </div>

      <div className="relative mt-[7cqw]">
        <div aria-hidden className="absolute -top-[9cqw] left-0 w-[35cqw]">
          <Image src={kertasKiri} alt="" data-gerak="sebar-kiri" sizes={SCRAP_SIZES} className="h-auto w-full" />
        </div>
        <div aria-hidden className="absolute -top-[9cqw] right-0 w-[35cqw]">
          <Image src={kertasKanan} alt="" data-gerak="sebar-kanan" sizes={SCRAP_SIZES} className="h-auto w-full" />
        </div>

        <BoxLidBack />
        {/* Dipotong di celah, supaya lembarnya hilang ke dalam kotak saat suara terkirim. */}
        <div className="relative [clip-path:inset(-100vh_-100vw_0)]">
          <div
            data-kotak="lembar"
            className={cn(
              "relative mx-[6cqw] transition-[translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
              ready && "translate-y-[2.5cqw]",
            )}
          >
            <span aria-hidden className="lembar absolute inset-0" />
            <div className="relative px-[4cqw] pt-[4cqw] pb-[13cqw] text-ink">
              <div
                aria-hidden
                className="mb-[4cqw] flex items-end justify-between gap-3 border-b-[3px] border-ink pb-[2.5cqw]"
              >
                <span className="font-sampul text-[max(1.625rem,8cqw)] leading-[1.12] uppercase">Surat suara</span>
                <span className="text-right text-[max(0.8125rem,2.6cqw)] leading-tight font-bold">
                  Ketua PPI Bartin
                  {period && <span className="block">Periode {period}</span>}
                </span>
              </div>
              {options}
            </div>
          </div>
        </div>
        <BoxLidFront />
      </div>

      <div data-kotak="muka" className="muka-kotak relative bg-ink px-[4.5cqw] pt-[6cqw] pb-[10cqw] text-cream">
        <p
          aria-hidden
          className="mx-auto mb-[5cqw] w-fit -rotate-2 bg-cream px-[4cqw] py-[1cqw] font-sampul text-[max(1.5rem,8cqw)] leading-[1.15] text-red-main uppercase"
        >
          Kotak suara
        </p>
        {children}
      </div>
    </div>
  );
}

/** Tutup kotak suara dengan celahnya, di belakang lembar yang dimasukkan. */
function BoxLidBack() {
  return (
    <svg aria-hidden viewBox="0 0 100 12" className="absolute inset-x-0 bottom-0 w-full overflow-visible">
      <path d="M5 0H95L100 12.2H0Z" className="kotak-tutup" />
      <path d="M5.5 5H94.5L96 9H4Z" className="fill-ink" />
    </svg>
  );
}

/** Bibir depan celah, menutupi ujung lembar. */
function BoxLidFront() {
  return (
    <svg aria-hidden viewBox="0 0 100 3.2" className="absolute inset-x-0 bottom-0 w-full overflow-visible">
      <path d="M3.7 0H96.3L100 3.4H0Z" className="kotak-tutup" />
    </svg>
  );
}

/** Pengganti pilihan selama surat suara menunggu QR: kolom coblos kosong di balik bingkai pindai. */
export function LockedBallot() {
  return (
    <div aria-hidden className="relative mx-auto my-[6cqw] w-[56cqw]">
      <IconQrcode className="h-auto w-full text-ink" stroke={1.4} />
      <svg viewBox="0 0 100 100" className="absolute -inset-[5cqw] size-[66cqw] fill-none stroke-red-main stroke-[5]">
        <path d="M3 24V3H24M76 3H97V24M97 76V97H76M24 97H3V76" />
      </svg>
    </div>
  );
}

const SCRAP_SIZES = "(min-width: 768px) 236px, 35vw";
const PICTURE_SIZES = "(min-width: 768px) 270px, 40vw";

/** Satu pilihan di surat suara: poster kecil, nama, lalu tombol pilih. */
export function BallotOption({
  candidate: c,
  word,
  wordSize,
  picked,
  dimmed,
  showNumber,
  onToggle,
}: {
  candidate: TCandidate;
  /** Kata di belakang gambar, sama dengan di poster pengenalan. */
  word: string;
  /** Ukuran kata itu, dalam cqw lebar pilihan; sama untuk semua. */
  wordSize: number;
  picked: boolean;
  /** Pilihan lain yang sedang dipilih. */
  dimmed: boolean;
  showNumber: boolean;
  onToggle: () => void;
}) {
  const blank = isBlankOption(c.name);
  const lines = splitName(c.name);
  const note = blank
    ? "Pilih ini kalau kamu tidak setuju dengan calonnya."
    : showNumber
      ? `Nomor ${c.number}`
      : "Pilih ini kalau kamu setuju dengan calonnya.";

  return (
    <label
      data-gerak="naik"
      className="group/opsi @container flex cursor-pointer touch-manipulation flex-col outline-offset-4 select-none has-[input:focus-visible]:outline-4 has-[input:focus-visible]:outline-ink"
    >
      <input
        type="radio"
        name="calon"
        value={c.id}
        checked={picked}
        onChange={onToggle}
        // Radio terpilih tidak memicu onChange, jadi batal lewat onClick.
        onClick={() => picked && onToggle()}
        onKeyDown={(e) => {
          if (e.key !== " " || !picked) return;
          e.preventDefault();
          onToggle();
        }}
        className="sr-only"
      />

      <span aria-hidden data-tercoblos={picked} className="relative block aspect-4/5">
        <span
          className={cn(
            "bilah absolute inset-0 block overflow-hidden bg-red-main transition-opacity duration-300",
            dimmed && "opacity-45",
          )}
        >
          <span className="raster-merah absolute inset-0" />
          <Image src={piringan} alt="" sizes={PICTURE_SIZES} className="absolute top-[32cqw] left-[6cqw] h-auto w-[88cqw]" />
          <span
            className="cetak-geser absolute inset-x-0 top-[3cqw] text-center font-sampul leading-[1.12] whitespace-nowrap text-cream uppercase"
            style={{ fontSize: `${wordSize.toFixed(2)}cqw` }}
          >
            {word}
          </span>
          <span className="absolute inset-0 origin-bottom transition-[scale] duration-500 ease-out group-hover/opsi:scale-104 motion-reduce:transition-none">
            {blank ? (
              <Image
                src={kotak}
                alt=""
                sizes={PICTURE_SIZES}
                className="gambar-cetak absolute top-[38cqw] left-[4cqw] h-auto w-[92cqw]"
              />
            ) : (
              c.imageKey && (
                <Image
                  src={candidateAssetUrl(c.imageKey)}
                  alt=""
                  width={842}
                  height={1380}
                  sizes={PICTURE_SIZES}
                  className="gambar-cetak absolute top-[29cqw] left-[2cqw] h-auto w-[96cqw]"
                />
              )
            )}
          </span>
        </span>
        <span
          className={cn(
            "absolute inset-0 border-ink transition-[border-width] duration-200",
            picked ? "border-[6px]" : "border-[3px]",
          )}
        />
        {/* Lubang dan ujung paku bertemu di 62cqw, 101cqw. */}
        <svg
          viewBox="0 0 20 20"
          className="lubang absolute top-[95cqw] left-[56cqw] w-[12cqw] overflow-visible fill-ink stroke-cream stroke-2"
        >
          <path d="M10 1L13 3L17 3L17 7L19 10L17 13L17 17L13 16L10 19L7 17L3 17L3 13L1 10L4 7L3 3L7 4Z" />
        </svg>
        <Image
          src={paku}
          alt=""
          sizes="(min-width: 768px) 180px, 26vw"
          className="paku absolute bottom-[24cqw] left-[61cqw] h-auto w-[46cqw] max-w-none"
        />
      </span>

      <span className="mt-[5cqw] font-sampul leading-[1.15] text-ink uppercase">
        <span className="sr-only">{c.name}</span>
        {lines.map((line) => (
          <span
            key={line}
            aria-hidden
            className="block whitespace-nowrap"
            style={{ fontSize: `${Math.min(...lines.map((l) => mastheadSize(l, 14))).toFixed(2)}cqw` }}
          >
            {line}
          </span>
        ))}
      </span>
      <span className="mt-2 mb-4 block text-sm leading-snug text-ink lg:text-base">{note}</span>
      <span
        className={cn(
          "mt-auto flex min-h-13 items-center justify-center gap-2 px-3 text-lg font-bold text-paper transition-[background-color,scale] duration-200 group-active/opsi:scale-95",
          picked ? "bg-ink" : "bg-red-main group-hover/opsi:bg-red-deep",
        )}
      >
        {picked ? (
          <IconCircleCheckFilled className="denyut size-6 shrink-0" aria-hidden />
        ) : (
          <IconCircle className="size-6 shrink-0" stroke={2.5} aria-hidden />
        )}
        {picked ? "Dipilih" : "Pilih"}
      </span>
    </label>
  );
}
