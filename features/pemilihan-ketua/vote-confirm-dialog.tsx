"use client";

import Image from "next/image";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { editorialTheme } from "@/features/pemilihan-ketua/editorial-theme";
import { mastheadSize, splitName } from "@/features/pemilihan-ketua/poster";
import { cn } from "@/lib/utils";
import kotak from "@/public/pemilihan/pilihan-kotak.webp";
import paku from "@/public/pemilihan/pilihan-paku.webp";
import piringan from "@/public/pemilihan/pilihan-piringan.webp";
import type { TElectionWithCandidates } from "@/types/pemilihan-ketua";
import { candidateAssetUrl, isBlankOption } from "@/utils/pemilihan-ketua";

type TCandidate = TElectionWithCandidates["candidates"][number];

const BUTTON = "w-full rounded-none font-sampul! leading-none uppercase";

/**
 * Pemeriksaan terakhir sebelum suara dikirim: surat suara yang sudah tercoblos.
 * Susunan, ukuran, dan geraknya sama untuk semua pilihan.
 */
export function VoteConfirmDialog({
  picked,
  sent,
  isPending,
  onConfirm,
}: {
  picked: TCandidate | undefined;
  sent: boolean;
  isPending: boolean;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button
            className="h-16 w-full font-poster font-sampul! leading-none uppercase sm:h-20"
            disabled={!picked || sent || isPending}
          />
        }
      >
        {isPending ? "Memproses..." : sent ? "Terkirim" : picked ? "Kirim suara" : "Pilih satu dulu"}
      </AlertDialogTrigger>
      <AlertDialogContent
        className={cn(
          editorialTheme,
          "block max-h-dvh max-w-full rounded-none border-0 bg-transparent! p-4 font-profil text-ink ring-0 duration-300 sm:max-w-md",
        )}
      >
        {picked && <PunchedBallot candidate={picked} onConfirm={onConfirm} />}
      </AlertDialogContent>
    </AlertDialog>
  );
}

function PunchedBallot({ candidate: c, onConfirm }: { candidate: TCandidate; onConfirm: () => void }) {
  const blank = isBlankOption(c.name);
  const lines = splitName(c.name);
  const nameSize = Math.min(...lines.map((line) => mastheadSize(line, 12)));

  return (
    <div className="@container relative isolate">
      <span aria-hidden className="lembar absolute inset-0 -z-10" />

      <div aria-hidden data-tercoblos className="relative px-[4.5cqw] pt-[4.5cqw]">
        <div className="relative h-[74cqw] overflow-hidden border-[3px] border-ink bg-red-main">
          <span className="raster-merah absolute inset-0" />
          <Image src={piringan} alt="" sizes={PICTURE_SIZES} className="absolute top-[24cqw] left-[13cqw] h-auto w-[64cqw]" />
          <span
            className="cetak-geser absolute inset-x-0 top-[2cqw] text-center font-sampul leading-[1.12] whitespace-nowrap text-cream uppercase"
            style={{ fontSize: `${mastheadSize("Yakin?", 27).toFixed(2)}cqw` }}
          >
            Yakin?
          </span>
          {blank ? (
            <Image
              src={kotak}
              alt=""
              sizes={PICTURE_SIZES}
              className="gambar-cetak tempel absolute top-[27cqw] left-[15cqw] h-auto w-[60cqw]"
            />
          ) : (
            c.imageKey && (
              <Image
                src={candidateAssetUrl(c.imageKey)}
                alt=""
                width={842}
                height={1380}
                sizes={PICTURE_SIZES}
                className="gambar-cetak tempel absolute top-[23cqw] left-[13cqw] h-auto w-[64cqw]"
              />
            )
          )}
        </div>
        {/* Lubang dan ujung paku bertemu di 66cqw, 66cqw. */}
        <svg
          viewBox="0 0 20 20"
          style={{ animationDelay: "480ms" }}
          className="tempel absolute top-[61.5cqw] left-[61.5cqw] w-[9cqw] overflow-visible fill-ink stroke-cream stroke-2"
        >
          <path d="M10 1L13 3L17 3L17 7L19 10L17 13L17 17L13 16L10 19L7 17L3 17L3 13L1 10L4 7L3 3L7 4Z" />
        </svg>
        <Image
          src={paku}
          alt=""
          sizes="160px"
          style={{ animationDelay: "280ms", animationFillMode: "backwards" }}
          className="paku absolute top-[19cqw] left-[65cqw] h-auto w-[34cqw] max-w-none"
        />
      </div>

      <div className="px-[4.5cqw] pt-[4cqw] pb-[4.5cqw]">
        <p aria-hidden className="text-base font-bold">
          Pilihanmu
        </p>
        <AlertDialogTitle className="text-ink">
          <span className="sr-only">Kirim suara untuk {c.name}?</span>
          {lines.map((line) => (
            <span
              key={line}
              aria-hidden
              className="block font-sampul leading-[1.15] whitespace-nowrap uppercase"
              style={{ fontSize: `${nameSize.toFixed(2)}cqw` }}
            >
              {line}
            </span>
          ))}
        </AlertDialogTitle>
        <AlertDialogDescription className="mt-1 leading-snug text-ink">
          Setelah dikirim, tidak bisa diubah.
        </AlertDialogDescription>

        {/* "Kembali" lebih dulu di DOM, supaya fokus awal jatuh ke pilihan yang aman. */}
        <div className="mt-4 flex flex-col-reverse gap-2">
          <AlertDialogCancel
            className={cn(
              BUTTON,
              "h-12 border-0 bg-transparent text-xl text-ink underline decoration-2 underline-offset-4 hover:bg-transparent hover:decoration-4 sm:h-12",
            )}
          >
            Kembali
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className={cn(BUTTON, "h-16 border-0 bg-red-main text-3xl text-paper hover:bg-red-deep sm:h-16")}
          >
            Ya, kirim suara
          </AlertDialogAction>
        </div>
      </div>
    </div>
  );
}

const PICTURE_SIZES = "(min-width: 640px) 280px, 64vw";
