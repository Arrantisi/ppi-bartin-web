"use client";

import Link from "next/link";
import { useMemo } from "react";

import { buttonVariants } from "@/components/ui/button";
import { useElections } from "@/hooks/use-pemilihan-ketua";
import type { TElectionListItem } from "@/types/pemilihan-ketua";

// Banner muncul saat ada pemilihan non-Draft dan belum diarsipkan.
// Tidak bergantung pada apakah user ini sudah memilih / eligible.
const BANNER_STATUSES = new Set(["SCHEDULED", "OPEN", "CLOSED", "PUBLISHED"]);

const STATUS_PHRASE: Record<string, string> = {
  SCHEDULED: "Akan datang",
  OPEN: "Sedang dibuka",
  CLOSED: "Ditutup",
  PUBLISHED: "Hasil tersedia",
};

export function PemilihanHomeBanner() {
  const { data, isLoading, isError } = useElections();

  const elections = useMemo(() => {
    return (data ?? []).filter((e) => BANNER_STATUSES.has(e.status));
  }, [data]);

  // Banner tidak tampil kalau memuat, error, atau tidak ada pemilihan.
  if (isLoading || isError || elections.length === 0) {
    return null;
  }

  const count = elections.length;
  const single = count === 1 ? elections[0] : undefined;
  const lead = pickLeadElection(elections);

  const title =
    count === 1
      ? `Pemilihan ketua: ${single!.title}`
      : `Ada ${count} pemilihan ketua`;

  const status = STATUS_PHRASE[lead.status] ?? lead.status;
  const description =
    count === 1
      ? `Status ${status}. Buka halaman pemilihan untuk melihat detail, jadwal, calon, dan hak pilih kamu.`
      : `Ada pemilihan dengan status ${status}. Buka daftar pemilihan untuk melihat detail, jadwal, calon, dan hak pilih kamu.`;

  return (
    <section
      aria-label="Pemilihan ketua"
      className="rounded-xl border border-border bg-surface p-4 sm:p-5 mt-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-1">
          <h2 className="subheadline text-text-primary">{title}</h2>
          <p className="footnote text-text-secondary">{description}</p>
        </div>
        <Link
          href="/home/pemilihan"
          className={`${buttonVariants({ variant: "default", size: "sm" })} shrink-0 self-start sm:self-center`}
        >
          Lihat pemilihan
        </Link>
      </div>
    </section>
  );
}

function pickLeadElection(list: TElectionListItem[]): TElectionListItem {
  // Prioritaskan yang sedang dibuka, lalu terjadwal.
  return (
    list.find((e) => e.status === "OPEN") ??
    list.find((e) => e.status === "SCHEDULED") ??
    list.find((e) => e.status === "PUBLISHED") ??
    list[0]
  );
}
