"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  IconAlertTriangle,
  IconChartBar,
  IconTrophy,
} from "@tabler/icons-react";

import { buttonVariants } from "@/components/ui/button";
import {
  useElectionResults,
  useElections,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import type { TElectionListItem } from "@/types/pemilihan-ketua";
import { formatVotePercent } from "@/utils/pemilihan-ketua";

// Banner muncul saat ada pemilihan non-Draft dan belum diarsipkan.
// Tidak bergantung pada apakah user ini sudah memilih / eligible.
const BANNER_STATUSES = new Set(["SCHEDULED", "OPEN", "CLOSED", "PUBLISHED"]);
const RESULT_STATUSES = new Set(["CLOSED", "PUBLISHED"]);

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

  const lead = pickLeadElection(elections);
  const showResult =
    RESULT_STATUSES.has(lead.status) && lead.resultVisibility !== "ADMIN_ONLY";

  if (showResult) {
    return (
      <ElectionResultBanner election={lead} count={elections.length} />
    );
  }

  return <ElectionInfoBanner election={lead} count={elections.length} />;
}

function ElectionInfoBanner({
  election,
  count,
}: {
  election: TElectionListItem;
  count: number;
}) {
  const single = count === 1;
  const title = single
    ? `Pemilihan ketua: ${election.title}`
    : `Ada ${count} pemilihan ketua`;
  const status = statusPhrase(election);
  const description = single
    ? `Status ${status}. Buka halaman pemilihan untuk melihat detail, jadwal, calon, dan hak pilih kamu.`
    : `Ada pemilihan dengan status ${status}. Buka daftar pemilihan untuk melihat detail, jadwal, calon, dan hak pilih kamu.`;

  return (
    <section
      aria-label="Pemilihan ketua"
      className="mt-6 rounded-xl border border-border bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-1">
          <h2 className="subheadline text-text-primary">{title}</h2>
          <p className="footnote text-text-secondary">{description}</p>
        </div>
        <Link
          href="/home/pemilihan"
          className={cn(
            buttonVariants({ variant: "default", size: "sm" }),
            "shrink-0 self-start sm:self-center",
          )}
        >
          Lihat pemilihan
        </Link>
      </div>
    </section>
  );
}

function ElectionResultBanner({
  election,
  count,
}: {
  election: TElectionListItem;
  count: number;
}) {
  const { data: results, isLoading, isError } = useElectionResults(election.id);

  if (!isLoading && (isError || !results?.published)) {
    return <ElectionInfoBanner election={election} count={count} />;
  }

  const winner = results?.tallies.find(
    (tally) => tally.candidateId === results.winnerId,
  );
  const noVotes = !!results && results.totalVotes === 0;
  const tie = !!results && results.isTie;
  const unresolved = !!results && !winner && !tie && !noVotes;

  const headline = isLoading
    ? "Memuat ringkasan hasil..."
    : winner
      ? `${winner.name} memenangkan pemilihan`
      : tie
        ? "Hasil pemilihan berakhir seri"
        : noVotes
          ? "Belum ada suara masuk"
          : "Belum ada pemenang";

  const description = isLoading
    ? "Menyiapkan perolehan suara dan tingkat partisipasi."
    : winner
      ? `${winner.votes} suara (${formatVotePercent(winner.percent)}) · Turnout ${formatVotePercent(results!.turnout)} · ${results!.totalVotes} suara sah.`
      : tie
        ? `Dua calon atau lebih meraih suara tertinggi yang sama dari ${results!.totalVotes} suara sah.`
        : noVotes
          ? "Belum ada suara sah yang masuk pada pemilihan ini."
          : `Tidak ada calon yang melewati ambang kemenangan dari ${results!.totalVotes} suara sah.`;

  const tone = winner
    ? "border-success/40"
    : tie || unresolved
      ? "border-warning/40"
      : "border-border";
  const iconTone = winner
    ? "border-success/40 text-success"
    : tie || unresolved
      ? "border-warning/40 text-warning"
      : "border-border text-text-secondary";

  return (
    <section
      aria-label="Hasil pemilihan"
      className={cn("mt-6 rounded-xl border bg-surface p-4 sm:p-5", tone)}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full border",
              iconTone,
            )}
          >
            {winner ? (
              <IconTrophy className="size-5" aria-hidden />
            ) : tie || unresolved ? (
              <IconAlertTriangle className="size-5" aria-hidden />
            ) : (
              <IconChartBar className="size-5" aria-hidden />
            )}
          </span>

          <div className="min-w-0 space-y-1" aria-live="polite">
            <p className="subheadline text-text-primary">
              Hasil {election.title}
              {election.period ? ` · ${election.period}` : ""}
            </p>
            <h2 className="text-base font-semibold leading-snug text-text-primary">
              {headline}
            </h2>
            <p className="footnote text-text-secondary">{description}</p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 self-start sm:self-center">
          <Link
            href={`/home/pemilihan/${election.slug}/hasil`}
            className={buttonVariants({ variant: "default", size: "sm" })}
          >
            Lihat hasil
          </Link>
          <Link
            href="/home/pemilihan"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Daftar pemilihan
          </Link>
        </div>
      </div>
    </section>
  );
}

function statusPhrase(election: TElectionListItem): string {
  if (
    election.status === "PUBLISHED" &&
    election.resultVisibility === "ADMIN_ONLY"
  ) {
    return "Selesai";
  }
  return STATUS_PHRASE[election.status] ?? election.status;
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
