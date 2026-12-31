import { IconArrowDown } from "@tabler/icons-react";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { MotionStage } from "@/features/pemilihan-ketua/motion-stage";
import { PortalExit } from "@/features/pemilihan-ketua/portal-exit";
import { mastheadSize } from "@/features/pemilihan-ketua/poster";
import { cn } from "@/lib/utils";
import kertas1 from "@/public/pemilihan/sampul-kertas-1.webp";
import kertas2 from "@/public/pemilihan/sampul-kertas-2.webp";
import kertas3 from "@/public/pemilihan/sampul-kertas-3.webp";
import latar from "@/public/pemilihan/sampul-latar.webp";
import orang from "@/public/pemilihan/sampul-orang.webp";

/** Lapisan kolase, dari belakang ke depan; yang depan condong lebih jauh. Dibuat dengan scripts/sampul-pemilu.py. */
const LAYERS = [
  { src: orang, motion: "", depth: 0 },
  { src: kertas1, motion: "tempel", depth: 6 },
  { src: kertas2, motion: "tempel [animation-delay:180ms]", depth: 12 },
  { src: kertas3, motion: "tempel [animation-delay:360ms]", depth: 18 },
];
const COVER_SIZES = "(min-width: 1024px) 640px, 100vw";

/**
 * Sampul seperti majalah: kata pertama judul selebar halaman, lalu orang yang
 * wajahnya tertutup sobekan kertas. Rambutnya menimpa huruf judul. Orangnya model,
 * bukan calon. `children` mengisi sudut-sudutnya.
 */
export function EditorialCover({
  title,
  period,
  children,
  lead,
  action,
  full = false,
}: {
  title: string;
  period?: string | null;
  /** Keterangan di sudut sampul, diposisikan sendiri dengan `CoverNote`. */
  children?: ReactNode;
  /** Kalimat pembuka tebal di dasar sampul. */
  lead?: string | null;
  /** Tombol selebar halaman di dasar sampul. */
  action?: ReactNode;
  /** Di HP tingginya pas satu layar, sampai ke dasar. */
  full?: boolean;
}) {
  const name = title.replace(period ?? "", "").trim();
  // Judul pendek seperti "Terima kasih" dibiarkan utuh dalam satu baris.
  const [first, ...rest] = name.length <= 12 ? [name] : name.split(/\s+/);
  const second = rest.join(" ");

  return (
    <header
      data-poster
      className={cn(
        "@container relative overflow-clip bg-red-main font-profil text-paper",
        full ? "flex flex-col max-md:min-h-svh" : "h-full",
      )}
    >
      <Image
        src={latar}
        alt=""
        loading="eager"
        sizes={COVER_SIZES}
        className="absolute inset-0 size-full object-cover"
      />
      <div className={cn("relative flex flex-col", full ? "flex-1" : "h-full")}>
        <h1 className="sr-only">
          {title}
          {period && !title.includes(period) && ` ${period}`}
        </h1>

        <PortalExit />

        <div aria-hidden className="relative px-[4.5cqw] pt-[3.5cqw]">
          <p className="flex justify-between gap-4 text-[max(0.8125rem,3.2cqw)] leading-tight font-bold uppercase">
            <span>{second || "PPI Bartin"}</span>
            {period && <span className="whitespace-nowrap">Periode {period}</span>}
          </p>
          <p
            data-judul
            className="-ml-[0.03em] font-sampul leading-[1.12] whitespace-nowrap uppercase"
            style={{ fontSize: `${mastheadSize(first).toFixed(2)}cqw` }}
          >
            {first}
          </p>
        </div>

        <div className="tertinggal relative min-h-[107cqw] flex-1 @min-[30rem]:min-h-[101cqw] max-md:[@media(min-aspect-ratio:3/5)]:min-h-[88cqw]">
          <div aria-hidden className="[container-type:size] absolute inset-x-0 -top-[8cqw] bottom-0 overflow-hidden">
            {/* Gambarnya 1200 x 1900; di layar tinggi ikut membesar supaya sampai ke dasar. */}
            <div className="absolute top-0 left-1/2 w-[max(100cqw,63.2cqh)] -translate-x-1/2">
            {LAYERS.map(({ src, motion, depth }, i) => (
              <Image
                key={src.src}
                src={src}
                alt=""
                preload={i === 0}
                loading={i === 0 ? undefined : "eager"}
                sizes={COVER_SIZES}
                className={cn("dalam absolute inset-x-0 top-0 h-auto w-full", motion)}
                style={{ "--d": depth } as CSSProperties}
              />
            ))}
            </div>
          </div>
          {children}
          {lead && (
            <p className="absolute inset-x-[4.5cqw] bottom-[4.5cqw] text-[max(1.0625rem,4cqw)] leading-snug font-bold text-pretty">
              {lead}
            </p>
          )}
        </div>
        {action && <div className="relative">{action}</div>}
      </div>
      <span aria-hidden className="kilap pointer-events-none absolute inset-0" />
    </header>
  );
}

/**
 * Keterangan di sudut sampul: judul tebal, lalu satu kalimat. Di HP pendek (3:5 ke
 * atas) kalimatnya disembunyikan dan baris raksasanya mengecil, supaya sampulnya tetap muat satu layar.
 */
export function CoverNote({
  title,
  big,
  href,
  className,
  children,
}: {
  title: ReactNode;
  /** Baris raksasa di bawah judul, misalnya tanggal. */
  big?: string;
  /** Menjadikan keterangan ini tautan ke bagian halaman. */
  href?: string;
  className?: string;
  children?: ReactNode;
}) {
  const Box = href ? "a" : "div";
  return (
    <Box
      href={href}
      className={cn(
        "absolute",
        href && "group/catatan outline-offset-4 focus-visible:outline-3 focus-visible:outline-current",
        className,
      )}
    >
      <p
        className={cn(
          "text-[max(1.0625rem,4.1cqw)] leading-[1.12] font-bold text-balance",
          href && "underline decoration-2 underline-offset-4 group-hover/catatan:decoration-4",
        )}
      >
        {title}
      </p>
      {big && (
        <p className="font-sampul text-[15cqw] leading-[1.1] whitespace-nowrap uppercase max-md:[@media(min-aspect-ratio:3/5)]:text-[11cqw]">{big}</p>
      )}
      {children && (
        <p
          className={cn(
            "text-[max(0.875rem,3.1cqw)] leading-snug text-pretty max-md:[@media(min-aspect-ratio:3/5)]:hidden",
            !big && "mt-1.5",
          )}
        >
          {children}
        </p>
      )}
    </Box>
  );
}

/** Status pemilih, seperti label hitam yang ditempel miring. */
export function CoverSticker({ children }: { children: ReactNode }) {
  return (
    <p className="tempel absolute top-[2cqw] left-[3cqw] max-w-[34cqw] -rotate-4 bg-ink px-[2.4cqw] py-[1.4cqw] text-[max(1.0625rem,4.3cqw)] leading-[1.1] font-bold text-balance [animation-delay:560ms]">
      {children}
    </p>
  );
}

/** Satu halaman majalah: sampul menyentuh tepi, isinya diberi jarak. */
export function PaperSheet({ cover, children }: { cover: ReactNode; children: ReactNode }) {
  return (
    <div className="-mx-4 -mt-4 bg-paper md:mx-auto md:mt-0 md:w-full md:max-w-2xl">
      {cover}
      <div className="space-y-6 px-4 pt-4 pb-10 md:px-8">{children}</div>
    </div>
  );
}

/**
 * Satu halaman panjang yang bersambung ke bawah: sampul, aturan, pilihan, surat
 * suara. Lebarnya satu kolom di semua layar, supaya gambar bisa melewati batas bagian.
 */
export function EditorialSpread({
  aside,
  article,
  children,
}: {
  aside: ReactNode;
  article?: ReactNode;
  children: ReactNode;
}) {
  return (
    <MotionStage data-halaman="panjang" className="@container -mx-4 -mt-4 -mb-16 overflow-x-clip bg-cream md:mx-auto md:my-0 md:w-full md:max-w-2xl">
      {aside}
      {article}
      {children}
    </MotionStage>
  );
}

/** Tombol selebar sampul yang melompat ke bagian lain halaman. */
export function CoverJump({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className={cn("group/lompat flex min-h-14 items-center justify-between gap-3 bg-cream px-[4.5cqw] py-3 text-ink -outline-offset-6 max-md:[@media(min-aspect-ratio:3/5)]:min-h-12 max-md:[@media(min-aspect-ratio:3/5)]:py-1 transition-colors duration-300 hover:bg-ink hover:text-paper focus-visible:outline-3 focus-visible:outline-current", className)}
    >
      <span className="font-sampul text-[max(1.5rem,6cqw)] leading-tight uppercase">
        {children}
      </span>
      <IconArrowDown className="size-8 transition-[translate] duration-300 ease-out group-hover/lompat:translate-y-1 group-active/lompat:translate-y-2" stroke={2.5} aria-hidden />
    </a>
  );
}
