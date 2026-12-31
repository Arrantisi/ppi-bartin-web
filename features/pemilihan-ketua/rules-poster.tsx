import Image from "next/image";

import { SECTION_OFFSET, SectionTitle, Wave } from "@/features/pemilihan-ketua/poster";
import { StepCarousel } from "@/features/pemilihan-ketua/step-carousel";
import { cn } from "@/lib/utils";
import arus from "@/public/pemilihan/aturan-arus.webp";
import mekar from "@/public/pemilihan/aturan-mekar.webp";
import orang from "@/public/pemilihan/aturan-orang.webp";
import paku from "@/public/pemilihan/aturan-paku.webp";
import sambung from "@/public/pemilihan/aturan-sambung.webp";

/** Satu keterangan: judul, angka raksasa bila ada, lalu kalimat pendek. */
export type TFact = { title: string; big?: string; note: string };

const HERO_SIZES = "(min-width: 768px) 430px, 64vw";

/**
 * Aturan main sebagai poster merah bergelombang: pemilih yang wajahnya
 * tertutup surat suara, sungai kertas yang membelah halaman, lalu paku pencoblos yang
 * menyeberang ke bagian berikutnya. Orangnya model, bukan calon. Gambarnya dibuat
 * dengan scripts/aturan-pemilu.py.
 */
export function RulesPoster({
  lead,
  schedule,
  voting: [motto, ...rights],
  eligibility,
  help,
  steps,
  record,
  result,
}: {
  lead: string;
  /** Jadwal, di sebelah pemilih. */
  schedule: TFact[];
  /** Hak pemilih, di dalam lekukan arus. Yang pertama menjadi semboyan besar. */
  voting: TFact[];
  /** Syarat pemilih. */
  eligibility: string;
  /** Langkah bila surat suara tidak muncul. */
  help: string;
  /** Urutan memilih, dari membaca sampai mengirim. */
  steps: [TFact, TFact, TFact];
  /** Apa yang disimpan sistem tentang pemilih. */
  record: TFact;
  /** Penentuan hasil. Yang terakhir berada di sebelah paku. */
  result: TFact[];
}) {
  const [mottoStart, mottoEnd] = motto.title.split(", ");

  return (
    <section
      id="aturan"
      className={cn("@container relative z-1 bg-red-main font-profil text-paper", SECTION_OFFSET)}
    >
      <span aria-hidden className="raster-merah absolute inset-0" />

      <div className="relative -mt-px bg-cream px-[4.5cqw] pt-[3cqw] pb-[2cqw]">
        <SectionTitle>Aturan main</SectionTitle>
        <p className="mt-[1cqw] max-w-[78cqw] text-[max(1.0625rem,3.6cqw)] leading-snug font-bold text-pretty text-ink">
          {lead}
        </p>
      </div>

      <div className="relative min-h-[97cqw]">
        <Wave
          viewBox="0 0 100 97"
          d="M0-1H100V10C86 3 68 8 61 24C54 41 63 56 52 72C41 88 18 92 0 82Z"
          className="top-0"
        />
        <div className="absolute bottom-[-13cqw] left-0 w-[63cqw]">
          <Image src={orang} alt="" sizes={HERO_SIZES} className="h-auto w-full" />
          <Image
            src={mekar}
            alt=""
            sizes={HERO_SIZES}
            className="mekar absolute inset-0 size-full"
          />
        </div>
        <dl className="relative ml-[61cqw] space-y-[6cqw] pt-[25cqw] pr-[3cqw]">
          {schedule.map((fact) => (
            <BigFact key={fact.title} fact={fact} className="text-[13.5cqw]" />
          ))}
        </dl>
      </div>

      <div className="relative min-h-[176cqw] overflow-x-clip @min-[30rem]:min-h-[147cqw]">
        <Image
          src={arus}
          alt=""
          sizes="(min-width: 768px) 730px, 130vw"
          className="arus absolute top-0 left-0 h-auto w-[128cqw] max-w-none @min-[30rem]:w-[108cqw]"
        />
        <dl className="relative w-[78cqw] pt-[47.5cqw] pl-[4.5cqw] @min-[30rem]:w-[72cqw] @min-[30rem]:pt-[39.5cqw]">
          <div>
            <dt className="font-sampul text-[13.5cqw] leading-[1.12] whitespace-nowrap uppercase @min-[30rem]:text-[13cqw]">
              {mottoStart}
              {mottoEnd && (
                <>
                  ,{" "}
                  <span className="relative block w-fit">
                    {mottoEnd}
                    <Underline />
                  </span>
                </>
              )}
            </dt>
            <dd className={cn(NOTE, "mt-[3.5cqw]")}>{motto.note}</dd>
          </div>
          {rights.map((fact) => (
            <div key={fact.title} className="mt-[4cqw] max-w-[62cqw]">
              <dt className={TITLE}>{fact.title}</dt>
              <dd className={cn(NOTE, "mt-1")}>{fact.note}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative px-[4.5cqw] pt-[4cqw] pb-[21cqw]">
        <h3 className={HEADING}>
          Siapa boleh{" "}
          <span className="relative block w-fit">
            memilih
            <Underline />
          </span>
        </h3>
        <div className="mt-[5cqw] grid gap-x-[5cqw] gap-y-3 @min-[30rem]:grid-cols-2">
          <p className={LEAD}>{eligibility}</p>
          <p className={NOTE}>{help}</p>
        </div>
        <Wave
          viewBox="0 0 100 14"
          d="M0 9C18 1 36 0 54 6C70 11 86 11 100 4V15H0Z"
          className="-bottom-px"
        />
      </div>

      <div className="relative bg-cream pt-[2cqw] pb-[3cqw] text-ink">
        <h3
          data-gerak="kiri"
          className={cn(HEADING, "mb-[2cqw] px-[4.5cqw] text-[16.8cqw] leading-[1.12] text-red-main")}
        >
          Cara memilih
        </h3>
        <StepCarousel steps={steps} />
      </div>

      <div className="relative pt-[21cqw] pb-[27cqw]">
        <Wave
          viewBox="0 0 100 14"
          d="M0-1H100V5C84 12 68 13 50 8C32 3 16 4 0 10Z"
          className="-top-px"
        />
        <Wave
          viewBox="0 0 100 30"
          d="M0 14C22 2 40 6 58 16C74 25 88 22 100 12V31H0Z"
          className="bottom-0"
        />
        <dl className="relative px-[4.5cqw]">
          {[record, ...result.slice(0, -1)].map((fact) => (
            <div
              key={fact.title}
              className="grid gap-x-[4cqw] gap-y-1 border-t-[3px] border-paper py-[4cqw] @min-[30rem]:grid-cols-[36cqw_1fr]"
            >
              <dt className={TITLE}>{fact.title}</dt>
              <dd className={cn(NOTE, "@min-[30rem]:pt-[1cqw]")}>{fact.note}</dd>
            </div>
          ))}
          {result.slice(-1).map((fact) => (
            <div key={fact.title} className="border-t-[3px] border-paper pt-[4cqw]">
              <div className="max-w-[44cqw]">
                <BigFact fact={fact} className="text-[25cqw] leading-[1.15]" />
              </div>
            </div>
          ))}
        </dl>
        <div className="absolute right-[1cqw] bottom-[-5cqw] w-[53cqw]">
          <Image
            src={paku}
            alt=""
            data-gerak="tempel"
            sizes="(min-width: 768px) 370px, 54vw"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}

const HEADING = "font-sampul text-[15cqw] leading-[1.12] whitespace-nowrap uppercase";
const LEAD = "text-[max(1.0625rem,3.6cqw)] leading-snug font-bold text-pretty";
const TITLE = "font-sampul text-[max(1.625rem,7.4cqw)] leading-[1.15] text-balance uppercase";
const NOTE = "text-[max(1rem,3cqw)] leading-snug text-pretty";

function BigFact({ fact, className }: { fact: TFact; className?: string }) {
  if (!fact.big) {
    return (
      <div>
        <dt className={TITLE}>{fact.title}</dt>
        <dd className={cn(NOTE, "mt-1")}>{fact.note}</dd>
      </div>
    );
  }
  return (
    <div>
      <dt className="text-[max(1.0625rem,3.6cqw)] leading-tight font-bold">{fact.title}</dt>
      <dd>
        <span className={cn("block font-sampul leading-[1.02] whitespace-nowrap uppercase", className)}>
          {fact.big}
        </span>
        <span className={cn(NOTE, "block")}>{fact.note}</span>
      </dd>
    </div>
  );
}

/** Coretan spidol di bawah kata. */
function Underline() {
  return (
    <svg
      aria-hidden
      data-gerak="coret"
      data-tunda={250}
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      className="absolute -inset-x-[2%] -bottom-[0.12em] h-[0.2em] w-[104%] fill-none stroke-ink"
    >
      <path
        d="M1 3.5C30 1.5 66 1 99 2.2C70 3 38 4 14 6.6"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Pita kertas mendatar yang menyambung dua bagian. `flipped`: diputar setengah putaran, tidak dicerminkan supaya hurufnya tetap wajar. */
export function PaperSeam({ flipped }: { flipped?: boolean }) {
  return (
    <div aria-hidden className={cn("@container overflow-x-clip", flipped && "rotate-180")}>
      <Image
        src={sambung}
        alt=""
        sizes="(min-width: 768px) 730px, 108vw"
        className="arus h-auto w-[108cqw] max-w-none"
      />
    </div>
  );
}

/** Pita kertas yang menimpa batas dua bagian sewarna, setengah di atas dan setengah di bawahnya. */
export function SeamOver() {
  return (
    <div className="relative z-1 h-0">
      <div className="absolute inset-x-0 -translate-y-1/2">
        <PaperSeam flipped />
      </div>
    </div>
  );
}
