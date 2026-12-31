"use client";

import { IconShare } from "@tabler/icons-react";
import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { toast } from "sonner";

import { CalendarPoster } from "@/features/pemilihan-ketua/calendar-poster";
import { EditorialSpread } from "@/features/pemilihan-ketua/editorial-cover";
import { OptionsGuide } from "@/features/pemilihan-ketua/options-guide";
import { ACTION, PinnedPoster, scrub, Torn, u } from "@/features/pemilihan-ketua/pinned-poster";
import { PortalExit } from "@/features/pemilihan-ketua/portal-exit";
import { mastheadSize } from "@/features/pemilihan-ketua/poster";
import { StairsPoster } from "@/features/pemilihan-ketua/stairs-poster";
import { VotedCover } from "@/features/pemilihan-ketua/voted-cover";
import { cn } from "@/lib/utils";
import kertasKanan from "@/public/pemilihan/pilihan-kertas-1-kanan.webp";
import kertasKiri from "@/public/pemilihan/pilihan-kertas-1-kiri.webp";
import piringan from "@/public/pemilihan/pilihan-piringan.webp";
import hurufJ from "@/public/pemilihan/sesudah-huruf-j.webp";
import hurufK from "@/public/pemilihan/sesudah-huruf-k.webp";
import hurufSeru from "@/public/pemilihan/sesudah-huruf-seru.webp";
import matahari from "@/public/pemilihan/sesudah-matahari.webp";
import orang from "@/public/pemilihan/sesudah-orang.webp";
import pita1 from "@/public/pemilihan/sesudah-pita-1.webp";
import pita2 from "@/public/pemilihan/sesudah-pita-2.webp";
import satu from "@/public/pemilihan/sesudah-satu.webp";
import sidik from "@/public/pemilihan/sesudah-sidik.webp";
import hurufA2 from "@/public/pemilihan/terima-kasih-huruf-3.webp";
import hurufA1 from "@/public/pemilihan/terima-kasih-huruf-5.webp";
import orang1 from "@/public/pemilihan/terima-kasih-orang-1.webp";
import orang2 from "@/public/pemilihan/terima-kasih-orang-2.webp";
import orang3 from "@/public/pemilihan/terima-kasih-orang-3.webp";
import orang4 from "@/public/pemilihan/terima-kasih-orang-4.webp";
import orang5 from "@/public/pemilihan/terima-kasih-orang-5.webp";
import type { TElectionWithCandidates } from "@/types/pemilihan-ketua";

const FULL = "(min-width: 768px) 672px, 100vw";
const SCRAP = "(min-width: 768px) 236px, 35vw";
/** Dibatasi tinggi layar supaya potongannya tidak sampai ke judul di bawahnya. */
const SCRAP_WIDTH = `min(${u(34)}, 19cqh)`;
const TEXT = "text-[max(1.0625rem,4.4cqw)] leading-snug font-bold text-pretty md:text-xl";

/** Pilihannya tidak bernama: mata orang di sampul ditutup pita kertas. */
function SecretPoster() {
  return (
    <PinnedPoster id="suara-aman" labelledBy="judul-rahasia" hold={90} className="bg-ink text-cream" torn={<Torn seed={5} className="fill-ink" />}>
      <div aria-hidden className="absolute left-1/2 -translate-x-1/2" style={{ top: "9cqh", width: u(96) }}>
        <Image
          src={matahari}
          alt=""
          sizes={FULL}
          className="gulir h-auto w-full"
          style={scrub({ x: "0 60%", size: "0.7", from: "entry 40%", to: "contain 12%" })}
        />
      </div>
      <h2 id="judul-rahasia" className="absolute inset-x-0 text-center font-sampul leading-[1.12] uppercase" style={{ top: "3.5cqh", fontSize: u(mastheadSize("Rahasia")) }}>
        <span className="gulir block" style={scrub({ x: "0 70%", from: "entry 45%", to: "contain 4%" })}>Rahasia</span>
      </h2>
      <div aria-hidden className="absolute" style={{ top: "19cqh", left: `calc(50cqw - ${u(64)})`, width: u(118) }}>
        <Image src={orang} alt="" sizes="(min-width: 768px) 700px, 118vw" className="gulir h-auto w-full" style={scrub({ x: "0 34%", from: "entry 30%", to: "contain 8%" })} />
      </div>
      <span aria-hidden className="absolute inset-x-0 -bottom-[15svh] h-[70cqh] bg-linear-to-t from-ink from-45% to-transparent" />
      <Tape src={pita1} top={`calc(19cqh + ${u(36)})`} turn="-7deg" from="contain 6%" to="contain 26%" side="105%" />
      <Tape src={pita2} top={`min(calc(19cqh + ${u(78)}), 61cqh)`} turn="6deg" from="contain 14%" to="contain 34%" side="-105%" />
      <p className={cn(TEXT, "absolute inset-x-[4.5cqw] bottom-[5cqh]")}>
        <span className="gulir block" style={scrub({ x: "0 60%", fade: "0", from: "contain 18%", to: "contain 32%" })}>
          Pilihanmu disimpan terpisah, tanpa nama. Yang ditampilkan hanya jumlah suara.
        </span>
      </p>
    </PinnedPoster>
  );
}

function Tape({ src, top, turn, side, from, to }: { src: StaticImageData; top: string; turn: string; side: string; from: string; to: string }) {
  return (
    <div aria-hidden className="absolute left-1/2 -translate-x-1/2" style={{ top, width: u(205), transform: `rotate(${turn})` }}>
      <Image src={src} alt="" sizes="(min-width: 768px) 1300px, 205vw" className="gulir h-auto w-full max-w-none" style={scrub({ x: `${side} 0`, from, to })} />
    </div>
  );
}

/** Satu orang satu suara: angka satu yang perlahan terisi sidik jari. */
function OncePoster() {
  const scan = { "--mulai": "contain 8%", "--akhir": "contain 36%" };
  return (
    <PinnedPoster id="satu-kali" labelledBy="judul-satu-kali" hold={80} className="bg-red-main text-cream" torn={<Torn seed={12} className="fill-red-main" />}>
      <span aria-hidden className="raster-merah absolute inset-x-0 top-0 -bottom-[15svh]" />
      <div aria-hidden className="absolute left-1/2 -translate-x-1/2" style={{ top: "8cqh", width: `min(${u(100)}, 62cqh)` }}>
        <Image src={piringan} alt="" sizes={FULL} className="gulir h-auto w-full" style={scrub({ size: "0.55", turn: "-60deg", from: "entry 30%", to: "contain 10%" })} />
      </div>
      <div aria-hidden className="absolute" style={{ top: "9cqh", left: u(-7), width: SCRAP_WIDTH }}>
        <Image src={kertasKiri} alt="" sizes={SCRAP} className="gulir h-auto w-full" style={scrub({ x: "-90% 20%", turn: "-20deg", from: "entry 60%", to: "contain 20%" })} />
      </div>
      <div aria-hidden className="absolute" style={{ top: "13cqh", right: u(-7), width: SCRAP_WIDTH }}>
        <Image src={kertasKanan} alt="" sizes={SCRAP} className="gulir h-auto w-full" style={scrub({ x: "90% 20%", turn: "20deg", from: "entry 60%", to: "contain 20%" })} />
      </div>
      <div aria-hidden className="absolute left-1/2 aspect-[820/1240] h-[68cqh] -translate-x-1/2" style={{ top: "3cqh" }}>
        <div className="gulir relative size-full" style={scrub({ x: "0 -34%", turn: "-16deg", size: "1.2", from: "entry 55%", to: "contain 8%" })}>
          <Image src={satu} alt="" fill sizes={FULL} />
          <Image src={sidik} alt="" fill sizes={FULL} className="gulir-buka" style={{ ...scan, "--tutup": "100% 0 0 0" } as CSSProperties} />
        </div>
      </div>
      <div className="absolute inset-x-[4.5cqw] bottom-[5cqh]">
        <h2 id="judul-satu-kali" className="font-sampul leading-[1.12] whitespace-nowrap uppercase" style={{ fontSize: `min(${u(mastheadSize("Satu kali"))}, 17cqh)` }}>
          <span className="gulir block" style={scrub({ x: "-60% 0", fade: "0", from: "entry 75%", to: "contain 10%" })}>Satu kali</span>
        </h2>
        <p className={TEXT}>
          <span className="gulir block" style={scrub({ x: "0 60%", fade: "0", from: "contain 12%", to: "contain 26%" })}>
            Satu orang, satu suara. Yang sudah dikirim tidak bisa diulang atau diubah.
          </span>
        </p>
      </div>
    </PinnedPoster>
  );
}

async function invite() {
  const url = `${window.location.origin}/home/pemilihan`;
  const text = "Aku sudah memilih di Pemilihan Ketua PPI Bartin. Giliran kamu.";
  try {
    if (navigator.share) {
      await navigator.share({ title: "Pemilihan Ketua PPI Bartin", text, url });
      return;
    }
    await navigator.clipboard.writeText(`${text} ${url}`);
    toast.success("Tautannya sudah disalin");
  } catch (error) {
    // Menutup lembar berbagi bukan kesalahan.
    if (error instanceof DOMException && error.name === "AbortError") return;
    toast.error("Tautan belum bisa dibagikan. Salin dari bilah alamat.");
  }
}

/** Letak wajah kerumunannya sama dengan di halaman terima kasih, dalam satuan `u`. */
const CROWD = [
  { person: orang2, letter: hurufJ, x: 30, y: 17, delay: 0 },
  { person: orang4, letter: hurufK, x: 70.5, y: 17, delay: 4 },
  { person: orang1, letter: hurufA1, x: 11.5, y: 37, delay: 10 },
  { person: orang5, letter: hurufSeru, x: 88.5, y: 37, delay: 14 },
  { person: orang3, letter: hurufA2, x: 50, y: 48, delay: 20 },
];

/** Ajakan untuk anggota lain: kerumunan yang sama, hurufnya kini "AJAK!". Tidak menyebut pilihan siapa pun. */
function InvitePoster() {
  return (
    <section id="ajak" aria-labelledby="judul-ajak" data-lepas className="tumpuk bg-red-main font-profil text-cream">
      <Torn seed={9} className="fill-red-main" />
      <div className="tumpuk-isi overflow-clip [overflow-clip-margin:0px]">
        <div className="tumpuk-bingkai" style={{ height: "calc(var(--layar) - 7rem)", "--u": "min(1cqw, 0.66cqh)" } as CSSProperties}>
          <span aria-hidden className="raster-merah absolute inset-0" />
          <div aria-hidden className="absolute" style={{ top: "7cqh", left: `calc(50cqw - ${u(50)})`, width: u(100) }}>
            <Image src={piringan} alt="" sizes={FULL} className="gulir absolute h-auto" style={{ left: "2%", width: "96%", ...scrub({ size: "0.5", from: "entry 5%", to: "entry 62%" }) }} />
            {CROWD.map(({ person, x, y, delay }) => (
              <div key={person.src} className="absolute" style={{ left: u(x - 42), top: u(y - 1), width: u(84) }}>
                <Image src={person} alt="" sizes="(min-width: 768px) 700px, 84vw" className="gulir h-auto w-full" style={scrub({ x: "0 75%", from: `entry ${8 + delay}%`, to: `entry ${60 + delay}%` })} />
              </div>
            ))}
          </div>
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-[52cqh] bg-linear-to-t from-ink from-42% via-ink/75 via-66% to-transparent" />
          <div aria-hidden className="absolute" style={{ top: "7cqh", left: `calc(50cqw - ${u(50)})`, width: u(100) }}>
            {CROWD.map(({ letter, x, y, delay }, i) => (
              <div key={letter.src} className="absolute" style={{ left: u(x - 12.5), top: u(y + 4.2), width: u(25) }}>
                <Image src={letter} alt="" sizes="(min-width: 768px) 210px, 25vw" className="gulir h-auto w-full" style={scrub({ x: "0 -190%", turn: i % 2 ? "50deg" : "-50deg", size: "1.6", fade: "0", from: `entry ${42 + delay}%`, to: `entry ${74 + delay}%` })} />
              </div>
            ))}
          </div>
          <div className="absolute inset-x-[4.5cqw] bottom-[4cqh]">
            <h2 id="judul-ajak" className="font-sampul leading-[1.12] whitespace-nowrap uppercase" style={{ fontSize: `min(${u(mastheadSize("Yang lain", 25))}, 19cqh)` }}>
              <span className="sr-only">Ajak </span>yang lain
            </h2>
            <p className={TEXT}>Kenal anggota yang belum memilih? Ingatkan. Apa pun pilihannya, suaranya penting.</p>
          </div>
        </div>
        <button type="button" onClick={() => void invite()} className={cn(ACTION, "relative cursor-pointer bg-cream text-ink hover:bg-ink hover:text-cream")}>
          Bagikan tautannya
          <IconShare className="size-8 shrink-0" stroke={2.5} aria-hidden />
        </button>
      </div>
    </section>
  );
}

/** Halaman untuk yang sudah memilih: sampul, nasib suaranya, jadwal, lalu semua pilihan lagi. */
export function VotedPage({
  election: e,
  hasResults,
}: {
  election: TElectionWithCandidates;
  /** Hasilnya sudah boleh dilihat anggota. */
  hasResults: boolean;
}) {
  return (
    <EditorialSpread
      aside={
        <div className="tumpuk-sampul relative bg-ink">
          <VotedCover title={e.title} period={e.period} />
        </div>
      }
      article={
        <>
          <SecretPoster />
          <OncePoster />
          <CalendarPoster election={e} resultsHref={hasResults ? `/home/pemilihan/${e.slug}/hasil` : undefined} />
          <StairsPoster period={e.period} />
        </>
      }
    >
      {/* Latarnya menutupi kelebihan bawah poster tangga. */}
      {e.candidates.length > 0 && (
        <div className="relative bg-cream">
          <Torn seed={21} className="fill-cream" />
          <OptionsGuide candidates={e.candidates} period={e.period} voted />
        </div>
      )}
      {e.status === "OPEN" && <InvitePoster />}
      <PortalExit />
      {/* Sisa jarak di bawah halaman, tempat menu portal biasanya berada. */}
      <div aria-hidden className="-mb-12 h-12 bg-ink md:hidden" />
    </EditorialSpread>
  );
}
