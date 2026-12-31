import { IconArrowDown, IconDownload } from "@tabler/icons-react";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { RichTextContent } from "@/components/ui/rich-text-content";
import { PaperCut } from "@/features/pemilihan-ketua/paper-cut";
import {
  mastheadSize,
  RisingLetters,
  SECTION_OFFSET,
  SectionTitle,
  splitName,
  Wave,
} from "@/features/pemilihan-ketua/poster";
import { PaperSeam } from "@/features/pemilihan-ketua/rules-poster";
import { cn } from "@/lib/utils";
import kusut from "@/public/pemilihan/kertas-kusut.webp";
import kotak from "@/public/pemilihan/pilihan-kotak.webp";
import mata from "@/public/pemilihan/pilihan-mata.webp";
import kertas1Kanan from "@/public/pemilihan/pilihan-kertas-1-kanan.webp";
import kertas1Kiri from "@/public/pemilihan/pilihan-kertas-1-kiri.webp";
import kertas2Kanan from "@/public/pemilihan/pilihan-kertas-2-kanan.webp";
import kertas2Kiri from "@/public/pemilihan/pilihan-kertas-2-kiri.webp";
import piringan from "@/public/pemilihan/pilihan-piringan.webp";
import type { TElectionWithCandidates } from "@/types/pemilihan-ketua";
import { candidateAssetUrl, isBlankOption, soleCandidate } from "@/utils/pemilihan-ketua";
import { isRichTextEmpty, toRichTextHtml } from "@/utils/rich-text";

type TCandidate = TElectionWithCandidates["candidates"][number];

const FIGURE_SIZES = "(min-width: 768px) 530px, 78vw";
const DISC_SIZES = "(min-width: 768px) 540px, 80vw";
const SCRAP_SIZES = "(min-width: 768px) 236px, 35vw";

/** Jauh lapisan `.dalam` condong ke arah kursor, dalam piksel. */
const depth = (d: number) => ({ "--d": d }) as CSSProperties;

/** Arti sebuah pilihan dalam satu kata; nomor urut bila calonnya lebih dari satu. */
export function optionWord(c: TCandidate, candidates: TCandidate[]) {
  if (!soleCandidate(candidates)) return `No. ${c.number}`;
  return isBlankOption(c.name) ? "Tidak" : "Setuju";
}

/**
 * Panduan pemilih: tiap pilihan mendapat satu bidang selebar halaman yang ukuran,
 * warna, latar, dan besar hurufnya sama, lalu satu lembar bacaan yang bentuknya sama.
 */
export function OptionsGuide({
  candidates,
  period,
  voted = false,
  joined = false,
}: {
  candidates: TCandidate[];
  period: string | null;
  /** Pembacanya sudah memilih, jadi ajakannya membaca ulang. */
  voted?: boolean;
  /** Bagian sesudahnya juga hitam, jadi bacaannya tidak ditutup gelombang krem. */
  joined?: boolean;
}) {
  const versusBlank = !!soleCandidate(candidates);
  const term = period ? ` periode ${period}` : "";
  const wordFor = (c: TCandidate) => optionWord(c, candidates);
  // Satu ukuran huruf untuk semua pilihan, supaya tidak ada yang lebih menonjol.
  const wordSize = Math.min(...candidates.map((c) => mastheadSize(wordFor(c))));
  const nameSize = Math.min(
    ...candidates.flatMap((c) => splitName(c.name)).map((line) => mastheadSize(line, 15) * 0.86),
  );

  return (
    <section id="pilihan" className={cn("@container font-profil text-ink", SECTION_OFFSET)}>
      <div className="px-[4.5cqw] pt-[7cqw]">
        <SectionTitle glide>{voted ? ["Baca lagi", "pilihannya"] : ["Kenali", "pilihanmu"]}</SectionTitle>
        <p className="mt-[2cqw] text-[max(1.0625rem,3.6cqw)] leading-snug font-bold text-pretty">
          {versusBlank
            ? "Ada dua pilihan di surat suara: satu calon dan kotak kosong. Suara untuk keduanya dihitung sama."
            : `Ada ${candidates.length} pilihan di surat suara.${voted ? "" : " Baca profilnya sebelum memilih."}`}
        </p>
      </div>

      <ul className="relative mt-[5cqw] overflow-x-clip">
        {candidates.map((c, i) => (
          <OptionPanel key={c.id} candidate={c} word={wordFor(c)} wordSize={wordSize} nameSize={nameSize} flipped={i % 2 === 1}>
            {isBlankOption(c.name)
              ? "Untuk pemilih yang tidak setuju dengan calonnya."
              : [
                  `Calon ketua PPI Bartin${term}.`,
                  !versusBlank && `Nomor ${c.number}.`,
                  c.wakilName && `Bersama ${c.wakilName}.`,
                ]
                  .filter(Boolean)
                  .join(" ")}
          </OptionPanel>
        ))}
      </ul>

      <div className="relative z-1 -mt-[4cqw] -mb-[9cqw]">
        <PaperSeam flipped />
      </div>
      <VoterReading candidates={candidates} joined={joined} />
    </section>
  );
}

/** Permukaan kertas kusut di atas bidang berwarna. */
function Crumple() {
  return (
    <span
      aria-hidden
      className="absolute inset-0 bg-cover opacity-30 mix-blend-hard-light"
      style={{ backgroundImage: `url("${kusut.src}")` }}
    />
  );
}

/**
 * Satu pilihan sebagai poster: artinya ditulis raksasa di belakang gambar, dikelilingi
 * kertas suara, lalu lembar nama di dasarnya. Poster berikutnya dicerminkan.
 */
function OptionPanel({
  candidate: c,
  word,
  wordSize,
  nameSize,
  flipped,
  children,
}: {
  candidate: TCandidate;
  /** Kata raksasa di belakang gambar. */
  word: string;
  /** Ukuran huruf kata itu dan nama, dalam cqw lebar halaman. */
  wordSize: number;
  nameSize: number;
  flipped: boolean;
  children: ReactNode;
}) {
  const blank = isBlankOption(c.name);

  return (
    <li className="relative">
      {/* Hitamnya masuk ke bawah poster: tanpa itu, layar HP memperlihatkan garis di sambungannya. */}
      {flipped && (
        <p
          aria-hidden
          className="relative -mb-2 bg-ink pt-[2cqw] pb-2 text-center font-sampul text-[27cqw] leading-[1.12] text-cream uppercase"
        >
          <span data-gerak="kanan" className="block">Atau</span>
        </p>
      )}
      <div data-poster className="relative isolate overflow-x-clip bg-red-main pt-[100cqw] pb-[17cqw]">
        <span aria-hidden className="raster-merah absolute inset-0" />
        <Crumple />
        <div className="dalam absolute top-[42cqw] left-[10cqw] w-[80cqw]" style={depth(5)}>
          <div data-gerak="mekar">
            <Image
              src={piringan}
              alt=""
              sizes={DISC_SIZES}
              className={cn("h-auto w-full", flipped && "-scale-x-100")}
            />
          </div>
        </div>
        <div className="dalam absolute top-[31cqw] left-0 w-[35cqw]" style={depth(12)}>
          <Image
            src={flipped ? kertas2Kiri : kertas1Kiri}
            alt=""
            data-gerak="sebar-kiri"
            data-tunda={180}
            sizes={SCRAP_SIZES}
            className="h-auto w-full"
          />
        </div>
        <div className="dalam absolute top-[31cqw] right-0 w-[35cqw]" style={depth(12)}>
          <Image
            src={flipped ? kertas2Kanan : kertas1Kanan}
            alt=""
            data-gerak="sebar-kanan"
            data-tunda={180}
            sizes={SCRAP_SIZES}
            className="h-auto w-full"
          />
        </div>
        <p
          aria-hidden
          className="cetak-geser dalam melayang absolute inset-x-0 top-[9cqw] text-center font-sampul leading-[1.12] text-cream uppercase"
          style={{ ...depth(-8), fontSize: `${wordSize.toFixed(2)}cqw` }}
        >
          <RisingLetters>{word}</RisingLetters>
        </p>
        <div className="absolute inset-0 [clip-path:inset(0)]">
          {blank ? (
            <Figure top="top-[43cqw]">
              <Image
                src={kotak}
                alt="Kardus terbuka yang kosong"
                sizes={FIGURE_SIZES}
                className="h-auto w-full"
              />
            </Figure>
          ) : (
            c.imageKey && (
              <Figure top="top-[36cqw]">
                {/* Potongan setengah badan tanpa latar, 842 x 1380. */}
                <Image
                  src={candidateAssetUrl(c.imageKey)}
                  alt={`Foto ${c.name}`}
                  width={842}
                  height={1380}
                  sizes={FIGURE_SIZES}
                    className="h-auto w-full"
                />
              </Figure>
            )
          )}
        </div>
        <Wave
          viewBox="0 0 100 9"
          d={flipped ? "M0-1H100V4C86 8 70 9 52 5C34 1 16 1 0 6Z" : "M0-1H100V6C84 1 66 1 48 5C30 9 14 8 0 4Z"}
          className={cn("lapis-atas top-0", flipped && "fill-ink")}
        />
        <div className="relative mx-[4.5cqw] text-ink">
          <div data-gerak="naik" data-tunda={120} className="relative px-[5cqw] pt-[4cqw] pb-[5cqw]">
          <span
            aria-hidden
            className={cn("lembar absolute inset-0", flipped ? "rotate-[1.2deg]" : "-rotate-[1.2deg]")}
          />
          <div className="relative">
            <h3
              className="font-sampul leading-[1.12] uppercase"
              style={{ fontSize: `${nameSize.toFixed(2)}cqw` }}
            >
              <span className="sr-only">{c.name}</span>
              {splitName(c.name).map((line) => (
                <span key={line} aria-hidden className="block whitespace-nowrap">
                  {line}
                </span>
              ))}
            </h3>
            <p className="mt-[1.5cqw] text-[max(1rem,3.4cqw)] leading-snug font-bold text-pretty">
              {children}
            </p>
            <a
              href={`#lembar-${c.id}`}
              aria-label={`Baca dulu penjelasan ${c.name}`}
              className="group/baca mt-[3cqw] flex min-h-12 items-center justify-between gap-3 bg-ink px-4 py-2 text-[max(1.0625rem,3.4cqw)] font-bold text-cream outline-offset-3 transition-[background-color,scale] duration-300 ease-out hover:bg-red-main active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-ink"
            >
              Baca dulu
              <IconArrowDown
                className="size-6 transition-[translate] duration-300 ease-out group-hover/baca:translate-y-1"
                stroke={2.5}
                aria-hidden
              />
            </a>
          </div>
          </div>
        </div>
        <Wave
          viewBox="0 0 100 9"
          d={flipped ? "M0 5C18-1 36 0 54 4C72 8 88 7 100 2V10H0Z" : "M0 2C16 7 34 8 52 4C70 0 86 0 100 5V10H0Z"}
          className={cn("lapis-bawah bottom-0", !flipped && "fill-ink")}
        />
      </div>
    </li>
  );
}

/** Gambar pilihan di tengah poster: naik dari balik lembar nama, lapisan paling depan. */
function Figure({ top, children }: { top: string; children: ReactNode }) {
  return (
    <div className={cn("dalam absolute left-[11cqw] w-[78cqw]", top)} style={depth(18)}>
      <div data-gerak="naik" data-tunda={60}>
        <PaperCut>{children}</PaperCut>
      </div>
    </div>
  );
}

/**
 * Bacaan pemilih dari sisi panitia: setiap pilihan, termasuk kotak kosong, mendapat
 * lembar kertas dengan kepala, huruf, dan warna yang sama. Isinya milik calon.
 */
function VoterReading({ candidates, joined }: { candidates: TCandidate[]; joined: boolean }) {
  return (
    <div id="visi-misi" className={cn("pt-[4cqw]", !joined && "pb-[4cqw]", SECTION_OFFSET)}>
      <Band joined={joined}>
        <h3 className="-ml-[0.03em] font-sampul text-[19cqw] leading-[1.12] text-cream uppercase">
          <span data-gerak="kiri" className="block">Baca dulu,</span>{" "}
          <span data-gerak="kanan" data-tunda={90} className="block">baru pilih</span>
        </h3>
        <p className="mt-[2cqw] max-w-[34rem] text-[max(1.0625rem,3.6cqw)] leading-snug font-bold text-pretty text-cream">
          Visi dan misi ditulis oleh calon, bukan dari panitia.
        </p>
        <div className="mt-[2cqw] -mr-[8cqw] -mb-[4cqw] ml-auto w-[78cqw]">
          <Image
            src={mata}
            alt=""
            data-gerak="kanan"
            sizes={FIGURE_SIZES}
            className="h-auto w-full rotate-2"
          />
        </div>
        <ul className="relative space-y-[5cqw]">
          {candidates.map((c, i) => (
            <li
              key={c.id}
              id={`lembar-${c.id}`}
              className={cn("relative px-[5.5cqw] py-[6cqw]", SECTION_OFFSET)}
            >
              <span
                aria-hidden
                className={cn("lembar absolute inset-0", i % 2 ? "rotate-[0.5deg]" : "-rotate-[0.25deg]")}
              />
              <div className="relative">
                <h4 className="border-b-[3px] border-ink pb-[2.5cqw] font-sampul text-[max(1.625rem,7cqw)] leading-[1.15] text-balance uppercase">
                  {c.name}
                </h4>
                {isBlankOption(c.name) ? <BlankSheet /> : <CandidateSheet candidate={c} />}
              </div>
            </li>
          ))}
        </ul>
      </Band>
    </div>
  );
}

const PROSE = "text-[max(1rem,3.2cqw)] leading-relaxed text-ink";
const LEAD = "text-[max(1.1875rem,4.4cqw)] leading-snug font-bold text-pretty text-ink";

function BlankSheet() {
  return (
    <>
      <SheetTitle>Artinya</SheetTitle>
      <p className={LEAD}>Kamu tidak setuju dengan calonnya.</p>
      <p className={cn(PROSE, "mt-[2cqw]")}>
        Kotak kosong tidak punya visi dan misi. Suaranya dihitung sama dengan suara untuk calon.
      </p>
    </>
  );
}

function CandidateSheet({ candidate: c }: { candidate: TCandidate }) {
  const filled = (html: string | null) => (isRichTextEmpty(html) ? null : html);
  const bio = filled(c.bio);
  const mission = filled(c.mission);
  const program = filled(c.program);

  return (
    <>
      {bio && <RichTextContent html={toRichTextHtml(bio)} className={cn(PROSE, "mt-[3cqw]")} />}

      <SheetTitle>Visi</SheetTitle>
      <p className={cn(LEAD, "whitespace-pre-wrap")}>{c.vision || "Belum diisi."}</p>

      <SheetTitle>Misi</SheetTitle>
      {mission ? (
        <RichTextContent html={toRichTextHtml(mission)} className={cn(PROSE, "daftar-misi")} />
      ) : (
        <p className={PROSE}>Belum diisi.</p>
      )}

      {program && (
        <>
          <SheetTitle>Program kerja</SheetTitle>
          <RichTextContent html={toRichTextHtml(program)} className={cn(PROSE, "daftar-program")} />
        </>
      )}

      {c.proposalFileKey && (
        <a
          href={candidateAssetUrl(c.proposalFileKey)}
          target="_blank"
          rel="noreferrer"
          aria-label={`Buka proposal ${c.name} (PDF, tab baru)`}
          className="mt-[4cqw] inline-flex min-h-11 items-center gap-2 text-base font-bold underline underline-offset-4"
        >
          <IconDownload className="size-5" aria-hidden />
          Proposal (PDF)
        </a>
      )}
    </>
  );
}

function SheetTitle({ children }: { children: string }) {
  return (
    <h5 className="mt-[5cqw] mb-[1.5cqw] font-sampul text-[max(2.25rem,11cqw)] leading-[1.12] text-red-main uppercase">
      {children}
    </h5>
  );
}

/** Bidang hitam selebar halaman di antara dua gelombang krem; `joined` tanpa gelombang bawah, disambung `SeamOver`. */
function Band({ joined, children }: { joined: boolean; children: ReactNode }) {
  return (
    <div className="relative isolate overflow-x-clip bg-ink">
      <Crumple />
      <Wave viewBox="0 0 100 9" d="M0-1H100V4C86 8 70 9 52 5C34 1 16 1 0 6Z" className="lapis-atas top-0" />
      <div className={cn("relative px-[4.5cqw] pt-[13cqw]", joined ? "pb-[31cqw]" : "pb-[16cqw]")}>{children}</div>
      {!joined && (
        <Wave viewBox="0 0 100 9" d="M0 2C16 7 34 8 52 4C70 0 86 0 100 5V10H0Z" className="lapis-bawah bottom-0" />
      )}
    </div>
  );
}
