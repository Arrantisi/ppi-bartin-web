import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { candidateAssetUrl } from "@/utils/pemilihan-ketua";

/** Elemen grafis tema editorial: kepala dan kaki halaman, judul, dan foto calon. */

// Lebar huruf judul (per em), untuk menaksir ukuran nama tanpa mengukur DOM.
const GLYPH: Record<string, number> = {
  A: 0.664, B: 0.604, C: 0.604, D: 0.689, E: 0.507, F: 0.471, G: 0.671, H: 0.7,
  I: 0.282, J: 0.443, K: 0.668, L: 0.471, M: 0.854, N: 0.686, O: 0.707, P: 0.575,
  Q: 0.696, R: 0.639, S: 0.525, T: 0.586, U: 0.686, V: 0.65, W: 0.943, X: 0.65,
  Y: 0.629, Z: 0.579, "0": 0.657, "1": 0.436, "2": 0.586, "3": 0.586, "4": 0.643, "5": 0.586,
  "6": 0.607, "9": 0.607, "7": 0.564, "8": 0.607, "%": 1.0, "/": 0.4, ".": 0.25, ",": 0.25,
  "-": 0.329, ":": 0.25, "!": 0.257, "?": 0.529, "'": 0.214, "(": 0.314, ")": 0.314, "&": 0.714,
  "Ö": 0.707, "Ü": 0.686, "İ": 0.282, "Ğ": 0.671, "Ç": 0.604, "Ş": 0.525, " ": 0.193,
};

export const textWidth = (text: string) =>
  [...text].reduce((sum, ch) => sum + (GLYPH[ch.toUpperCase()] ?? 0.62), 0);

/** Ukuran huruf terbesar (cqw) supaya baris terpanjang muat di `width` cqw. */
export const fitSize = (lines: string[], width: number, max = Infinity) =>
  Math.min(max, width / Math.max(...lines.map((l) => textWidth(l.toUpperCase()))));

/** Bagi kata-kata menjadi paling banyak `count` baris yang panjangnya seimbang. */
export function splitName(name: string, count = 2): string[] {
  const words = name.split(/\s+/).filter(Boolean);
  if (count < 2 || words.length < 2) return [words.join(" ")];
  if (words.length <= count) return count > 2 ? words : [words.join(" ")];
  const longest = (lines: string[]) =>
    Math.max(...lines.map((l) => textWidth(l.toUpperCase())));
  return words
    .slice(count - 1)
    .map((_, i) => {
      const cut = words.length - i - 1;
      return [
        ...splitName(words.slice(0, cut).join(" "), count - 1),
        words.slice(cut).join(" "),
      ];
    })
    .reduce((best, next) => (longest(next) < longest(best) ? next : best));
}

/** Siku kecil di kepala halaman dengan nama rubriknya di bawah garis. */
export function RunningHead({
  children,
  onRed,
  className,
}: {
  children: ReactNode;
  onRed?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-fit min-w-28 border-t-[3px] border-r-[3px] pt-1 pr-3 pb-0.5 text-xs leading-tight font-bold uppercase",
        onRed ? "border-paper text-paper" : "border-red-main text-ink",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Judul dua warna, seperti "SNEAKER CULTURE". Tiap barisnya dibentang selebar
 * kolom; separuh kata pertama memakai warna aksen.
 */
export function WideHeading({
  children,
  on,
  as: Tag = "h2",
  id,
  max,
}: {
  children: string | string[];
  /** Warna latarnya bila bukan putih. */
  on?: "merah" | "hitam";
  as?: "h2" | "h3";
  id?: string;
  /** Batas ukuran huruf, dalam cqw. */
  max?: number;
}) {
  const lines = [children].flat().map((line) => line.split(/\s+/).filter(Boolean));
  const words = lines.flat().length;
  const starts = lines.map((_, i) => lines.slice(0, i).flat().length);
  return (
    <Tag id={id} className="@container block w-full font-poster uppercase">
      {lines.map((line, i) => (
        <span
          key={i}
          className="mb-[2cqw] block leading-[0.78] whitespace-nowrap last:mb-0"
          style={{ fontSize: `${fitSize([line.join(" ")], 100, max).toFixed(2)}cqw` }}
        >
          {line.map((word, j) => {
            const accent = starts[i] + j < Math.ceil(words / 2);
            return (
              <span
                key={j}
                className={
                  accent
                    ? on === "merah" ? "text-ink" : "text-red-main"
                    : on ? "text-paper" : "text-ink"
                }
              >
                {word}{" "}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

// Lebar huruf Anton (per em), supaya judul pas selebar halaman.
const ANTON: Record<string, number> = {
  E: 0.412, F: 0.399, I: 0.227, L: 0.397, M: 0.746, T: 0.396, W: 0.712, Y: 0.446, Z: 0.41, " ": 0.234,
};
export const mastheadSize = (text: string, max = 44) =>
  Math.min(max, 91 / [...text.toUpperCase()].reduce((sum, ch) => sum + (ANTON[ch] ?? 0.482), 0));

/** Jarak supaya bagian yang dituju tautan tidak tertutup kepala halaman desktop. */
export const SECTION_OFFSET = "md:scroll-mt-16";

/**
 * Judul bagian selebar halaman, sehuruf dengan judul sampul; satu butir per baris.
 * Wadahnya `@container`.
 */
export function SectionTitle({
  children,
  id,
  glide,
}: {
  children: string | string[];
  id?: string;
  /** Tiap baris masuk dari sisi yang bergantian; butuh `MotionStage`. */
  glide?: boolean;
}) {
  return (
    <h2
      id={id}
      className="-ml-[0.03em] font-sampul leading-[1.12] whitespace-nowrap text-red-main uppercase"
    >
      {[children].flat().map((line, i) => (
        <span
          key={line}
          className="block"
          data-gerak={glide ? (i % 2 ? "kanan" : "kiri") : undefined}
          data-tunda={i * 90}
          style={{ fontSize: `${mastheadSize(line, 21).toFixed(2)}cqw` }}
        >
          {line}{" "}
        </span>
      ))}
    </h2>
  );
}

/** Satu baris yang hurufnya naik satu per satu; butuh `MotionStage`. Hiasan saja. */
export function RisingLetters({ children, delay = 0 }: { children: string; delay?: number }) {
  return (
    <span aria-hidden className="block whitespace-pre">
      {[...children].map((letter, i) => (
        <span key={i} data-gerak="huruf" data-tunda={delay + i * 50} className="inline-block">
          {letter}
        </span>
      ))}
    </span>
  );
}

/** Lengkungan krem yang menyambung dua bagian halaman. */
export function Wave({ viewBox, d, className }: { viewBox: string; d: string; className: string }) {
  return (
    <svg
      aria-hidden
      viewBox={viewBox}
      className={cn("absolute inset-x-0 w-full overflow-visible fill-cream", className)}
    >
      <path d={d} />
    </svg>
  );
}

/** Subjudul di badan halaman. */
export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-poster text-3xl leading-none text-red-main uppercase">{children}</h3>
  );
}

/** Foto calon, berdiri di dasar bidangnya. Induknya `relative`. */
export function CandidatePhoto({
  imageKey,
  alt = "",
  sizes,
  className,
}: {
  imageKey: string;
  alt?: string;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      src={candidateAssetUrl(imageKey)}
      alt={alt}
      fill
      sizes={sizes}
      className={cn("object-contain object-bottom", className)}
    />
  );
}

/**
 * Halaman pembuka calon seperti "STREET VISION": nama hitam putih di latar merah
 * yang menggelap ke bawah, orangnya besar di depan, keterangan di kotak hitam.
 */
export function PersonFeature({
  name,
  imageKey,
  kicker,
  caption = [],
  as = "h2",
}: {
  name: string;
  imageKey?: string | null;
  kicker: string;
  /** Baris tambahan di kotak keterangan. */
  caption?: string[];
  as?: "h2" | "h3";
}) {
  return (
    <div className="@container h-full overflow-hidden bg-red-main">
      <div className="relative flex h-full flex-col bg-linear-to-b from-transparent from-45% to-ink/70 px-[4cqw] pt-[7cqw]">
        <WideHeading as={as} on="merah">
          {splitName(name, 2)}
        </WideHeading>
        {imageKey ? (
          <div className="relative mx-auto mt-auto h-[128cqw] w-[86cqw]">
            <div className="absolute inset-x-0 -top-[3.5cqw] bottom-0">
              <CandidatePhoto
                imageKey={imageKey}
                alt={`Foto ${name}`}
                sizes="(min-width: 1024px) 620px, 90vw"
              />
            </div>
          </div>
        ) : (
          <div className="h-[40cqw]" />
        )}
        <p className="teks-tebal absolute bottom-[5cqw] left-[4cqw] max-w-[70cqw] rounded-xl bg-ink/85 px-4 py-3 text-sm leading-snug text-paper uppercase">
          {[kicker, ...caption].map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
