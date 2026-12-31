"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";

import { tearCalendar } from "@/features/pemilihan-ketua/paper-tear";
import { ACTION, PinnedPoster, scrub, Torn, u } from "@/features/pemilihan-ketua/pinned-poster";
import { mastheadSize } from "@/features/pemilihan-ketua/poster";
import { cn } from "@/lib/utils";
import kertas from "@/public/pemilihan/kalender-kertas.webp";
import turus1 from "@/public/pemilihan/kalender-turus-1.webp";
import turus2 from "@/public/pemilihan/kalender-turus-2.webp";
import turus3 from "@/public/pemilihan/kalender-turus-3.webp";
import turus4 from "@/public/pemilihan/kalender-turus-4.webp";
import turus5 from "@/public/pemilihan/kalender-turus-5.webp";
import kusut from "@/public/pemilihan/kertas-kusut.webp";
import lingkar from "@/public/pemilihan/sesudah-lingkar.webp";
import matahari from "@/public/pemilihan/sesudah-matahari.webp";
import type { TElectionWithCandidates } from "@/types/pemilihan-ketua";
import {
  electionDay,
  formatMemberElectionDateTime,
  memberResultVisibilityNote,
} from "@/utils/pemilihan-ketua";

const FULL = "(min-width: 768px) 672px, 100vw";
const PAPER = { backgroundImage: `url("${kertas.src}")` };

const span = (from: string, to: string, more?: Record<string, string>) =>
  ({ "--mulai": from, "--akhir": to, ...more }) as CSSProperties;

function CalendarSheet({
  top,
  title,
  art,
  tear,
  children,
}: {
  top: [string, string?];
  title: string;
  art: ReactNode;
  /** Rentang guliran saat lembarnya disobek, dalam persen "contain". */
  tear?: [number, number];
  children: ReactNode;
}) {
  return (
    <li data-sobek={tear?.join(" ")}>
      {tear && <canvas aria-hidden className="kalender-sisa" />}
      <div className="kalender-lembar">
        <div className="relative flex h-full flex-col bg-(--kertas) bg-size-[100%_100%] shadow-[0_0_0.5rem_color-mix(in_srgb,var(--ink)_14%,transparent)]" style={PAPER}>
          <p className="flex items-baseline justify-between gap-4 px-[6%] pt-[9%] text-[max(1rem,min(4.4cqw,3cqh))] leading-tight font-bold">
            {top.map((text) => text && <span key={text}>{text}</span>)}
          </p>
          <div aria-hidden className="relative min-h-0 flex-1 [container-type:size]">{art}</div>
          <div className="px-[6%] pb-[6%]">
            <h3 className="font-sampul text-[max(1.75rem,min(10cqw,6.6cqh))] leading-[1.12] uppercase">{title}</h3>
            <p className="text-[max(1rem,3.7cqw)] leading-snug text-pretty">{children}</p>
          </div>
        </div>
      </div>
    </li>
  );
}

/** Lima goresan turus dan letaknya [kiri, atas, lebar, tinggi] dalam persen; dicetak scripts/kalender-pemilu.py. */
const PENS = [
  { src: turus1, at: [17.0, 5.85, 11.9, 87.32] },
  { src: turus2, at: [34.9, 7.07, 12.3, 84.88] },
  { src: turus3, at: [53.5, 5.49, 11.5, 88.54] },
  { src: turus4, at: [70.8, 6.71, 11.6, 85.61] },
  { src: turus5, at: [2.4, 13.05, 96.6, 70.85] },
];

/** Jadwal setelah memilih sebagai kalender sobek: hari memilih, penghitungan, lalu hasil. */
export function CalendarPoster({
  election: e,
  resultsHref,
}: {
  election: Pick<TElectionWithCandidates, "status" | "period" | "openAt" | "closeAt" | "resultVisibility">;
  /** Terisi bila hasilnya sudah boleh dilihat. */
  resultsHref?: string;
}) {
  const day = electionDay(e.openAt, e.closeAt);
  const open = e.status === "OPEN";
  const until = formatMemberElectionDateTime(e.closeAt);
  const [date, ...month] = (day?.date ?? "").split(" ");
  const others = !open
    ? "Waktu memilih sudah selesai."
    : day
      ? `Anggota lain bisa memilih hanya hari ${day.weekday} ini${day.hours ? `, pukul ${day.hours}` : ""}.`
      : until
        ? `Anggota lain bisa memilih sampai ${until}.`
        : "Anggota lain masih bisa memilih sampai voting ditutup.";
  const label = e.period ? `Pemilihan ${e.period}` : "Pemilihan Ketua";
  const calendar = useRef<HTMLDivElement>(null);
  useEffect(() => (calendar.current ? tearCalendar(calendar.current, kertas.src) : undefined), []);
  const number = (
    <span className="font-sampul leading-none" style={{ fontSize: day ? "min(76cqw, 84cqh)" : "min(32cqw, 60cqh)" }}>
      {day ? date : "SUARA"}
    </span>
  );

  return (
    <PinnedPoster id="selanjutnya" labelledBy="judul-selanjutnya" hold={270} className="bg-cream text-ink" torn={<Torn seed={3} className="fill-cream" />}>
      <h2 id="judul-selanjutnya" className="absolute inset-x-[4.5cqw] top-[4cqh] font-sampul leading-[1.12] whitespace-nowrap text-red-main uppercase" style={{ fontSize: u(mastheadSize("Selanjutnya", 21)) }}>
        Selanjutnya
      </h2>
      <div aria-hidden className="absolute" style={{ right: u(-22), bottom: "-4cqh", width: u(86) }}>
        <Image src={matahari} alt="" sizes={FULL} className="gulir h-auto w-full" style={scrub({ x: "0 45%", from: "entry 30%", to: "contain 39%" })} />
      </div>
      <div className="kalender-alas" style={{ "--atas": `calc(4cqh + ${u(26)})`, "--bawah": resultsHref ? "16cqh" : "8cqh" } as CSSProperties}>
        <div ref={calendar} className="gulir relative size-full" style={scrub({ x: "0 45%", turn: "7deg", from: "entry 40%", to: "contain 2%" })}>
          {/* Sisa lembar di bawahnya. */}
          <span aria-hidden className="kalender-tumpukan" />
          <p className="kalender-jilid" style={{ backgroundImage: `url("${kusut.src}")` }}>
            <span aria-hidden />
            {label}
            <span aria-hidden />
          </p>
          {/* Urutan bacanya dari hari memilih; yang paling atas ditumpuk paling depan. */}
          <ol className="kalender [&>li:nth-child(1)]:z-4 [&>li:nth-child(2)]:z-2">
            <CalendarSheet
              top={day ? [day.weekday, month.join(" ")] : ["Hari memilih"]}
              title="Kamu sudah memilih"
              tear={[6, 29]}
              art={
                <span className="absolute inset-0 grid place-items-center">
                  {number}
                  <Image src={lingkar} alt="" loading="eager" sizes={FULL} className="gulir-lingkar absolute h-[96%] w-[min(92cqw,118cqh)] object-fill" style={span("entry 88%", "contain 6%")} />
                </span>
              }
            >
              {others}
            </CalendarSheet>
            <CalendarSheet
              top={["Setelah voting ditutup"]}
              title="Dihitung"
              tear={[44, 67]}
              art={
                <span className="absolute inset-0 grid place-items-center">
                  <span className="turus relative aspect-1000/820 w-[min(90cqw,112cqh)]">
                    {PENS.map(({ src, at: [left, top, width, height] }, i) => (
                      <Image
                        key={left}
                        src={src}
                        alt=""
                        loading="eager"
                        sizes={FULL}
                        className="goresan absolute"
                        style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%`, "--urut": i } as CSSProperties}
                      />
                    ))}
                  </span>
                </span>
              }
            >
              {open ? "Jumlah suara untuk setiap pilihan dihitung." : "Voting sudah ditutup, suaranya dihitung."}
            </CalendarSheet>
            <CalendarSheet
              top={[!open && resultsHref ? "Sudah keluar" : "Yang ditunggu"]}
              title="Hasil"
              art={
                <span className="absolute inset-0 grid place-items-center font-sampul leading-none text-red-main" style={{ fontSize: "min(90cqw, 88cqh)" }}>
                  <span className="gulir" style={scrub({ size: "0.6", turn: "-14deg", from: "contain 52%", to: "contain 71%" })}>{!open && resultsHref ? "!" : "?"}</span>
                </span>
              }
            >
              {!open && resultsHref
                ? "Jumlah suaranya sudah bisa dilihat."
                : !open && e.resultVisibility !== "ADMIN_ONLY"
                  ? "Hasilnya muncul setelah dipublikasikan pengurus."
                  : (memberResultVisibilityNote[e.resultVisibility] ?? "Hasilnya diumumkan pengurus.")}
            </CalendarSheet>
          </ol>
          <canvas aria-hidden className="kalender-udara" />
        </div>
      </div>
      {resultsHref && (
        <Link href={resultsHref} className={cn(ACTION, "absolute inset-x-0 bottom-0 bg-ink text-cream hover:bg-red-main")}>
          {open ? "Lihat hasil sementara" : "Lihat hasil"}
        </Link>
      )}
    </PinnedPoster>
  );
}
