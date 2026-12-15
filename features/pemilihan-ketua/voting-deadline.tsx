"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { IconAlertTriangle, IconCircleCheck } from "@tabler/icons-react";

import { formatSisaWaktu } from "@/utils/pemilihan-ketua";

const longDate = (d: Date) => format(d, "EEEE, d MMMM", { locale: idLocale });
const clock = (d: Date) => format(d, "'pukul' HH.mm", { locale: idLocale });

/**
 * Status pribadi pemilih, lalu tenggat dan sisa waktu voting.
 * Hanya tampilan; batas sebenarnya dicek server.
 */
export function VotingDeadline({
  status,
  openAt,
  closeAt,
  closedAt,
  lead,
  tone,
}: {
  status: string;
  openAt: Date | string | null;
  closeAt: Date | string | null;
  closedAt?: Date | string | null;
  /** Status pribadi pemilih, misalnya "Kamu belum memilih". */
  lead?: string;
  tone?: "success" | "warning";
}) {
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

  const open = openAt ? new Date(openAt) : null;
  const close = closeAt ? new Date(closeAt) : null;
  const ended = closedAt ? new Date(closedAt) : close;

  let label: string;
  let date: Date | null;
  let empty: string;
  let remaining: { label: string; value: string } | null = null;

  if (status === "SCHEDULED") {
    const late = !!open && !!now && open <= now;
    label = late ? "Jadwal buka, menunggu pengurus" : "Voting dibuka";
    date = open;
    empty = "Jadwal belum ditentukan";
    if (open && now && !late) {
      remaining = { label: "Dibuka dalam", value: formatSisaWaktu(open, now) };
    }
  } else if (status === "OPEN") {
    const over = !!close && !!now && close <= now;
    const voted = tone === "success";
    label = over
      ? "Waktu memilih habis"
      : voted
        ? "Voting berlangsung sampai"
        : "Batas memilih";
    date = close;
    empty = "Sampai pengurus menutup voting";
    if (close && now && !over && !voted) {
      remaining = { label: "Sisa waktu", value: formatSisaWaktu(close, now) };
    }
  } else {
    label = "Voting ditutup";
    date = ended;
    empty = "Sudah selesai";
  }

  return (
    <div className="rounded-2xl border border-border bg-surface">
      {lead && (
        <p className="flex items-center gap-2 border-b border-border px-4 py-3 text-base font-semibold text-text-primary">
          {tone === "success" && (
            <IconCircleCheck className="size-5 shrink-0 text-success" aria-hidden />
          )}
          {tone === "warning" && (
            <IconAlertTriangle className="size-5 shrink-0 text-warning" aria-hidden />
          )}
          {lead}
        </p>
      )}
      <dl className="flex gap-4 px-4 py-3">
        <div className="min-w-0 flex-1">
          <dt className="text-[0.8125rem] text-text-secondary">{label}</dt>
          <dd className="mt-0.5 text-[0.9375rem] leading-snug font-medium text-text-primary">
            {date ? (
              <>
                {longDate(date)}{" "}
                <span className="whitespace-nowrap">{clock(date)}</span>
              </>
            ) : (
              empty
            )}
          </dd>
        </div>
        {remaining && (
          <div className="shrink-0 border-l border-border pl-4">
            <dt className="text-[0.8125rem] text-text-secondary">
              {remaining.label}
            </dt>
            <dd className="mt-0.5 text-[0.9375rem] leading-snug font-medium text-text-primary tabular-nums">
              {remaining.value}
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}
