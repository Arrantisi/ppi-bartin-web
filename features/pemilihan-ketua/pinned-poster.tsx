import type { CSSProperties, ReactNode } from "react";

import { tornEdge } from "@/features/pemilihan-ketua/paper-screen";
import { cn } from "@/lib/utils";

/**
 * Poster setinggi layar yang bertumpuk: diam sebentar sambil gambarnya bergerak
 * mengikuti guliran, lalu ditutup kertas sobek poster berikutnya. Geraknya CSS
 * (`.tumpuk` dan `.gulir` di globals.css), jadi tidak ada JavaScript saat menggulir.
 * Tanpa dukungan browser, atau dengan gerak minimal, posternya berurutan biasa.
 */

/** Ukuran relatif lebar poster; di layar pendek dan lebar dibatasi tingginya. */
export const u = (size: number) => `calc(var(--u) * ${size})`;

/** Tombol selebar poster di dasarnya. */
export const ACTION =
  "flex min-h-16 w-full items-center justify-between gap-3 px-[4.5cqw] py-3 text-left font-sampul text-[max(1.5rem,6cqw)] leading-tight uppercase -outline-offset-6 transition-colors duration-300 focus-visible:outline-3 focus-visible:outline-current";

type TMotion = {
  /** Letak awal atau akhir, misalnya "0 40%". */
  x?: string;
  turn?: string;
  size?: string;
  fade?: string;
  /** Rentangnya, misalnya "entry 30%" dan "contain 20%". */
  from: string;
  to: string;
};

/** Gaya untuk elemen `.gulir`: berangkat dari keadaan ini, berakhir di tempat aslinya. */
export const scrub = ({ x = "0 0", turn = "0deg", size = "1", fade = "1", from, to }: TMotion) =>
  ({ "--x0": x, "--r0": turn, "--s0": size, "--o0": fade, "--mulai": from, "--akhir": to }) as CSSProperties;

/** Pinggir sobekan di atas sebuah bagian, menimpa bagian sebelumnya. */
export function Torn({ seed, className }: { seed: number; className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 4"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-[calc(100%-1px)] h-[6cqw] w-full"
    >
      <path d={tornEdge(seed, 0.6)} className="fill-paper" />
      <path d={tornEdge(seed, 0)} className={className} />
    </svg>
  );
}

export function PinnedPoster({
  id,
  labelledBy,
  hold,
  last,
  torn,
  className,
  children,
}: {
  id: string;
  labelledBy: string;
  /** Lama posternya diam, dalam persen tinggi layar. */
  hold: number;
  /** Tidak ditutup poster lain sesudahnya. */
  last?: boolean;
  torn?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-akhir={last || undefined}
      className={cn("tumpuk font-profil", className)}
      style={{ "--diam": hold } as CSSProperties}
    >
      {torn}
      <div className="tumpuk-isi">
        <div className="tumpuk-bingkai">{children}</div>
        {!last && <span aria-hidden className="tumpuk-redup pointer-events-none absolute inset-0 bg-ink opacity-0" />}
      </div>
    </section>
  );
}
