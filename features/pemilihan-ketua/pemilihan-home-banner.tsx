"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  IconAlertTriangle,
  IconArrowRight,
  IconChartBar,
  IconTrophy,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  useElectionResults,
  useElections,
} from "@/hooks/use-pemilihan-ketua";
import { isElectionEnabled } from "@/lib/env";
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

  // Banner tidak tampil kalau fitur nonaktif, memuat, error, atau tidak ada pemilihan.
  if (!isElectionEnabled || isLoading || isError || elections.length === 0) {
    return null;
  }

  const lead = pickLeadElection(elections);
  const showResult =
    RESULT_STATUSES.has(lead.status) && lead.resultVisibility !== "ADMIN_ONLY";

  if (showResult) {
    return <ElectionResultBanner election={lead} count={elections.length} />;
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
  const href = single ? `/home/pemilihan/${election.slug}` : "/home/pemilihan";
  const ctaLabel = single ? "Masuk pemilihan" : "Pilih pemilihan";
  const title = single
    ? `Pemilihan ketua: ${election.title}`
    : `Ada ${count} pemilihan ketua`;
  const status = statusPhrase(election);
  const description = single
    ? `Status ${status}. Buka ruang pemilihan untuk melihat detail, jadwal, calon, dan hak pilih kamu.`
    : `Ada ${count} pemilihan aktif (${status}). Pilih ruang pemilihan yang ingin kamu ikuti.`;

  return (
    <section
      aria-label="Pemilihan ketua"
      className="mt-6 rounded-2xl border border-landing-border bg-landing-surface/70 p-4 sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-1">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-landing-lamp-glow">
            Pemilihan Ketua · {status}
          </p>
          <h2 className="font-display text-lg font-medium tracking-[-0.015em] text-landing-fg">
            {title}
          </h2>
          <p className="text-xs leading-relaxed text-landing-cream-muted">
            {description}
          </p>
        </div>

        <Button
          render={<Link href={href} />}
          size="sm"
          className="group h-9 shrink-0 self-start rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover sm:h-9 sm:self-center"
        >
          {ctaLabel}
          <span className="ml-0.5 flex size-6 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
            <IconArrowRight
              aria-hidden
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </Button>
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
      : "border-landing-border";
  const iconTone = winner
    ? "border-success/40 bg-landing-bg/75 text-success"
    : tie || unresolved
      ? "border-warning/40 bg-landing-bg/75 text-warning"
      : "border-landing-border bg-landing-bg/75 text-landing-cream-muted";

  return (
    <section
      aria-label="Hasil pemilihan"
      className={cn(
        "mt-6 rounded-2xl border bg-landing-surface/70 p-4 sm:p-5",
        tone,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl border",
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
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
              Hasil {election.title}
              {election.period ? ` · ${election.period}` : ""}
            </p>
            <h2 className="font-display text-lg font-medium leading-snug text-landing-fg">
              {headline}
            </h2>
            <p className="text-xs leading-relaxed text-landing-cream-muted">
              {description}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 self-start sm:self-center">
          <Button
            render={<Link href={`/home/pemilihan/${election.slug}/hasil`} />}
            size="sm"
            className="h-9 rounded-full border-landing-burgundy bg-landing-burgundy px-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover"
          >
            Lihat hasil
          </Button>
          <Button
            render={<Link href="/home/pemilihan" />}
            size="sm"
            variant="outline"
            className="h-9 rounded-full border-landing-border bg-landing-bg/70 px-4 text-xs text-landing-fg hover:border-landing-fg/25 hover:bg-landing-bg"
          >
            Daftar pemilihan
          </Button>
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
  return (
    list.find((e) => e.status === "OPEN") ??
    list.find((e) => e.status === "SCHEDULED") ??
    list.find((e) => e.status === "PUBLISHED") ??
    list[0]
  );
}
