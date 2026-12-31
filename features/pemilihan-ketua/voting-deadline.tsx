"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

import { CoverNote, CoverSticker } from "@/features/pemilihan-ketua/editorial-cover";
import { electionDay, formatSisaWaktu } from "@/utils/pemilihan-ketua";

/** Jam sekarang, diperbarui tiap 15 detik. Null sampai komponen terpasang. */
function useNow() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 15_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return now;
}

/**
 * Keterangan di sudut sampul: status pemilih, jadwal, dan ajakan mengenal pilihan.
 * Hanya tampilan; batas sebenarnya dicek server.
 */
export function CoverInfo({
  status,
  openAt,
  closeAt,
  closedAt,
  lead,
}: {
  status: string;
  openAt: Date | string | null;
  closeAt: Date | string | null;
  closedAt?: Date | string | null;
  /** Status pribadi pemilih, misalnya "Kamu belum memilih". */
  lead?: string;
}) {
  const now = useNow();
  const open = openAt ? new Date(openAt) : null;
  const close = closeAt ? new Date(closeAt) : null;

  const day = electionDay(openAt, closeAt);

  let state = "Voting sudah selesai";
  let label = "Voting ditutup";
  let date = closedAt ? new Date(closedAt) : close;
  let countdown = "";

  if (status === "SCHEDULED") {
    label = "Voting dibuka";
    date = open;
    state = !open
      ? "Jadwal menyusul"
      : now && open <= now
        ? "Menunggu dibuka pengurus"
        : "Voting belum dibuka";
    if (open && now && open > now) countdown = `${formatSisaWaktu(open, now)} lagi.`;
  } else if (status === "OPEN") {
    label = "Batas memilih";
    date = close;
    state = close && now && close <= now ? "Waktu memilih habis" : "Voting dibuka";
    if (close && now && close > now) {
      countdown = `Sisa ${formatSisaWaktu(close, now)}.`;
    }
  }

  let big = date && format(date, "d MMM", { locale: idLocale });
  let time = date && `Pukul ${format(date, "HH.mm")}.`;
  if (day && (status === "SCHEDULED" || status === "OPEN")) {
    label = "Memilih hanya";
    big = day.short;
    time = day.hours ? `Pukul ${day.hours}.` : `${day.weekday}. Jam menyusul.`;
    // Jamnya belum pasti, jadi hitungan jam akan menyesatkan.
    if (!day.hours) countdown = "";
  }

  return (
    <>
      <CoverSticker>{lead ?? state}</CoverSticker>
      <p
        aria-hidden
        className="absolute top-[5cqw] right-[1.6cqw] font-sampul text-[4.4cqw] leading-[1.15] tracking-[0.12em] uppercase [writing-mode:vertical-rl]"
      >
        Satu suara
      </p>
      {big && (
        <CoverNote
          title={label}
          big={big}
          className="bottom-[4cqw] left-[4.5cqw] w-[60cqw] max-md:[@media(min-aspect-ratio:3/5)]:bottom-0"
        >
          {time} {countdown}
        </CoverNote>
      )}
      {(status === "OPEN" || status === "SCHEDULED") && (
        <CoverNote
          title="Kenali pilihanmu"
          href="#pilihan"
          className="right-[4.5cqw] bottom-[4cqw] w-[30cqw] text-right"
        >
          Baca profilnya sebelum memilih.
        </CoverNote>
      )}
    </>
  );
}
