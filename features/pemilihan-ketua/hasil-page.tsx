"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import {
  IconAlertTriangle,
  IconArchive,
  IconArrowLeft,
  IconCalendarEvent,
  IconChartBar,
  IconCircleCheck,
  IconClock,
  IconLock,
  IconPercentage,
  IconTrophy,
  IconUsers,
} from "@tabler/icons-react";
import type { Icon } from "@tabler/icons-react";
import type { ReactNode } from "react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useElectionBySlug,
  useElectionResults,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import type { TElectionResult } from "@/types/pemilihan-ketua";

const STATUS_META: Record<
  string,
  { label: string; icon: Icon; className: string }
> = {
  DRAFT: {
    label: "Draft",
    icon: IconLock,
    className: "border-warning/40 text-warning",
  },
  SCHEDULED: {
    label: "Terjadwal",
    icon: IconCalendarEvent,
    className: "border-info/40 text-info",
  },
  OPEN: {
    label: "Dibuka",
    icon: IconCircleCheck,
    className: "border-success/40 text-success",
  },
  CLOSED: {
    label: "Ditutup",
    icon: IconLock,
    className: "border-border text-text-secondary",
  },
  PUBLISHED: {
    label: "Hasil tersedia",
    icon: IconTrophy,
    className: "border-info/40 text-info",
  },
  ARCHIVED: {
    label: "Arsip",
    icon: IconArchive,
    className: "border-border text-text-disabled",
  },
};

const SCOPE_LABEL: Record<string, string> = {
  MEMBERS: "Semua member aktif",
  PENGURUS: "Pengurus dan admin",
  CUSTOM: "Daftar pemilih kustom",
};

const RULE_LABEL: Record<string, string> = {
  PLURALITY: "Suara terbanyak",
  ABSOLUTE_MAJORITY: "Mayoritas absolut (lebih dari 50%)",
};

const formatDateTime = (value?: Date | string | null) =>
  value ? format(new Date(value), "d MMM yyyy, HH:mm", { locale: idLocale }) : null;

const percent = (value: number) => `${(value * 100).toFixed(1)}%`;

function StatusBadge({ status }: { status: string }) {
  const meta = STATUS_META[status] ?? {
    label: status,
    icon: IconLock,
    className: "border-border text-text-secondary",
  };
  const StatusIcon = meta.icon;

  return (
    <Badge variant="outline" className={meta.className}>
      <StatusIcon className="size-3" aria-hidden />
      {meta.label}
    </Badge>
  );
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-background px-3 py-2.5">
      <div className="flex items-center gap-2 text-text-disabled">
        {icon}
        <span className="subheadline">{label}</span>
      </div>
      <div className="mt-1 text-sm font-medium text-text-primary">{value}</div>
    </div>
  );
}

function StatCard({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="subheadline">{label}</p>
        <span className="text-text-disabled">{icon}</span>
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold text-text-primary">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-text-secondary">{hint}</p>}
    </div>
  );
}

function ResultBanner({ results }: { results: TElectionResult }) {
  const winner = results.tallies.find(
    (tally) => tally.candidateId === results.winnerId,
  );
  const final =
    results.status === "CLOSED" ||
    results.status === "PUBLISHED" ||
    results.status === "ARCHIVED";

  const noVotes = results.totalVotes === 0;
  const tone = noVotes
    ? "border-border text-text-secondary"
    : winner
      ? "border-success/40 text-success"
      : "border-warning/40 text-warning";

  const headline = noVotes
    ? "Belum ada suara masuk"
    : winner
      ? final
        ? `${winner.name} memenangkan pemilihan`
        : `${winner.name} sementara unggul`
      : results.isTie
        ? "Hasil seri"
        : "Belum ada pemenang";

  const description = noVotes
    ? "Hasil akan tampil setelah pemilih mulai memberikan suara."
    : winner
      ? `${winner.votes} suara (${percent(winner.percent)} dari ${results.totalVotes} suara sah).`
      : results.isTie
        ? "Dua calon atau lebih memperoleh suara tertinggi yang sama. Tidak ada pemenang otomatis."
        : `Tidak ada calon yang melewati 50% suara sah dari ${results.totalVotes} suara.`;

  return (
    <section className={cn("rounded-xl border bg-surface p-5", tone)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <span
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-full border bg-background",
            tone,
          )}
        >
          {winner ? (
            <IconTrophy className="size-5" aria-hidden />
          ) : results.isTie ? (
            <IconAlertTriangle className="size-5" aria-hidden />
          ) : (
            <IconChartBar className="size-5" aria-hidden />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="subheadline">
            {final ? "Hasil akhir" : "Hasil sementara"}
          </p>
          <p className="mt-1 text-lg font-semibold text-text-primary">
            {headline}
          </p>
          <p className="mt-1 text-sm text-text-secondary">{description}</p>
        </div>
        <Badge variant="outline" className={tone}>
          <IconChartBar className="size-3" aria-hidden />
          {final ? "Akhir" : "Sementara"}
        </Badge>
      </div>
    </section>
  );
}

function TallyList({ results }: { results: TElectionResult }) {
  if (results.tallies.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border p-8 text-center">
        <p className="text-sm font-medium text-text-secondary">
          Belum ada calon
        </p>
        <p className="mt-1 text-xs text-text-disabled">
          Pemilihan ini belum memiliki calon yang bisa dihitung.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {results.tallies.map((tally) => {
        const isWinner = results.winnerId === tally.candidateId;

        return (
          <div key={tally.candidateId} className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface font-mono text-sm text-text-secondary">
                {tally.number}
              </span>
              {tally.imageKey ? (
                <Image
                  src={
                    tally.imageKey.startsWith("http")
                      ? tally.imageKey
                      : `https://utfs.io/f/${tally.imageKey}`
                  }
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 shrink-0 rounded-full border border-border object-cover"
                />
              ) : (
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface font-mono text-sm text-text-secondary">
                  {(tally.name.trim()[0] ?? "?").toUpperCase()}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-text-primary">
                  <span className="truncate">{tally.name}</span>
                  {isWinner && (
                    <Badge
                      variant="outline"
                      className="border-success/40 text-success"
                    >
                      <IconTrophy className="size-3" aria-hidden />
                      Pemenang
                    </Badge>
                  )}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm font-semibold text-text-primary">
                  {tally.votes}
                </p>
                <p className="text-xs text-text-secondary">
                  {percent(tally.percent)}
                </p>
              </div>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  isWinner ? "bg-success" : "bg-text-disabled",
                )}
                style={{ width: percent(tally.percent) }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

const HasilPage = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";

  const {
    data: election,
    isLoading,
    isError,
    refetch: refetchElection,
  } = useElectionBySlug(slug);

  const activeElectionId =
    election && election.status !== "DRAFT" ? election.id : "";

  const {
    data: results,
    isLoading: isResultsLoading,
    isError: isResultsError,
    refetch: refetchResults,
  } = useElectionResults(activeElectionId);

  if (isLoading) {
    return (
      <HomeLayoutComponent>
        <div className="space-y-4">
          <Skeleton className="h-5 w-44" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </HomeLayoutComponent>
    );
  }

  if (isError) {
    return (
      <HomeLayoutComponent>
        <div className="space-y-4">
          <Link
            href="/home/pemilihan"
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            <IconArrowLeft className="size-4" aria-hidden />
            Kembali ke daftar pemilihan
          </Link>
          <Card>
            <CardContent className="space-y-3 p-10 text-center">
              <p className="text-sm font-medium text-text-primary">
                Gagal memuat pemilihan
              </p>
              <p className="text-xs text-text-disabled">
                Periksa koneksi, lalu coba lagi.
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => void refetchElection()}
              >
                Coba lagi
              </Button>
            </CardContent>
          </Card>
        </div>
      </HomeLayoutComponent>
    );
  }

  if (!election || election.status === "DRAFT") {
    return (
      <HomeLayoutComponent>
        <div className="space-y-4">
          <Link
            href="/home/pemilihan"
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            <IconArrowLeft className="size-4" aria-hidden />
            Kembali ke daftar pemilihan
          </Link>
          <Card>
            <CardContent className="space-y-3 p-10 text-center">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-border bg-surface text-text-secondary">
                <IconLock className="size-5" aria-hidden />
              </span>
              <p className="text-sm font-medium text-text-primary">
                Pemilihan tidak tersedia
              </p>
              <p className="text-xs text-text-disabled">
                Pemilihan ini belum dibuka untuk anggota atau tidak ditemukan.
              </p>
              <Link
                href="/home/pemilihan"
                className={cn(
                  buttonVariants({ size: "sm", variant: "outline" }),
                  "mt-1",
                )}
              >
                Kembali ke daftar pemilihan
              </Link>
            </CardContent>
          </Card>
        </div>
      </HomeLayoutComponent>
    );
  }

  const closeAt = formatDateTime(election.closeAt);
  const publishedAt = formatDateTime(election.resultPublishedAt);
  const isPublished = !!results?.published;
  const isAdminOnly = election.resultVisibility === "ADMIN_ONLY";
  const final =
    results?.status === "CLOSED" ||
    results?.status === "PUBLISHED" ||
    results?.status === "ARCHIVED";

  const lockedDescription = isAdminOnly
    ? "Hasil pemilihan ini hanya dapat dilihat oleh pengurus."
    : election.status === "OPEN"
      ? "Voting masih berlangsung. Hasil akan tersedia setelah voting ditutup dan dipublikasikan."
      : election.status === "SCHEDULED"
        ? "Voting belum dibuka. Hasil akan tersedia setelah voting selesai."
        : election.status === "CLOSED"
          ? "Voting sudah ditutup. Hasil sedang direkap dan belum dipublikasikan."
          : "Hasil belum dipublikasikan oleh pengurus.";

  const quorumValue =
    results?.quorumPercent == null
      ? "Tanpa quorum"
      : results.quorumMet
        ? "Tercapai"
        : "Belum";
  const quorumHint =
    results?.quorumPercent == null
      ? "Tidak ada target quorum"
      : `Target ${results.quorumPercent}% dari pemilih`;

  return (
    <HomeLayoutComponent>
      <div className="space-y-6">
        <Link
          href={`/home/pemilihan/${slug}`}
          className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
        >
          <IconArrowLeft className="size-4" aria-hidden />
          Kembali ke pemilihan
        </Link>

        <section className="rounded-xl border border-border bg-surface p-5">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={election.status} />
            {election.period && (
              <Badge variant="secondary">{election.period}</Badge>
            )}
            {isPublished && (
              <Badge variant="outline" className="border-info/40 text-info">
                <IconChartBar className="size-3" aria-hidden />
                {final ? "Hasil akhir" : "Hasil sementara"}
              </Badge>
            )}
            {publishedAt && (
              <Badge variant="outline" className="border-border text-text-secondary">
                <IconCalendarEvent className="size-3" aria-hidden />
                Dipublikasikan {publishedAt}
              </Badge>
            )}
          </div>

          <div className="mt-3">
            <h1 className="title-satu">Hasil Pemilihan</h1>
            <p className="body mt-1">{election.title}</p>
            {election.description && (
              <p className="body mt-2 max-w-3xl">{election.description}</p>
            )}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <MetaItem
              icon={<IconTrophy className="size-4" aria-hidden />}
              label="Aturan menang"
              value={RULE_LABEL[election.winnerRule] ?? election.winnerRule}
            />
            <MetaItem
              icon={<IconUsers className="size-4" aria-hidden />}
              label="Pemilih"
              value={SCOPE_LABEL[election.voterScope] ?? election.voterScope}
            />
            <MetaItem
              icon={<IconClock className="size-4" aria-hidden />}
              label="Batas voting"
              value={closeAt ?? "Tidak ditentukan"}
            />
          </div>
        </section>

        {isResultsLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-28 w-full" />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-24 w-full" />
              ))}
            </div>
            <Skeleton className="h-64 w-full" />
          </div>
        ) : isResultsError ? (
          <Card>
            <CardContent className="space-y-3 p-10 text-center">
              <p className="text-sm font-medium text-text-primary">
                Gagal memuat hasil
              </p>
              <p className="text-xs text-text-disabled">
                Coba muat ulang halaman ini.
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => void refetchResults()}
              >
                Coba lagi
              </Button>
            </CardContent>
          </Card>
        ) : !results ? (
          <Card>
            <CardContent className="space-y-3 p-10 text-center">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-border bg-surface text-text-secondary">
                <IconChartBar className="size-5" aria-hidden />
              </span>
              <p className="text-sm font-medium text-text-primary">
                Hasil belum tersedia
              </p>
              <p className="text-xs text-text-disabled">
                Rekapitulasi suara belum bisa ditampilkan.
              </p>
              <Link
                href={`/home/pemilihan/${slug}`}
                className={cn(
                  buttonVariants({ size: "sm", variant: "outline" }),
                  "mt-1",
                )}
              >
                Kembali ke pemilihan
              </Link>
            </CardContent>
          </Card>
        ) : !isPublished ? (
          <Card>
            <CardContent className="space-y-3 p-10 text-center">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-border bg-surface text-text-secondary">
                <IconLock className="size-5" aria-hidden />
              </span>
              <p className="text-sm font-medium text-text-primary">
                Hasil belum dipublikasikan
              </p>
              <p className="mx-auto max-w-md text-xs text-text-disabled">
                {lockedDescription}
              </p>
              <Link
                href={`/home/pemilihan/${slug}`}
                className={cn(
                  buttonVariants({ size: "sm", variant: "outline" }),
                  "mt-1",
                )}
              >
                Kembali ke pemilihan
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <ResultBanner results={results} />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Total suara"
                value={results.totalVotes}
                hint="Suara sah masuk"
                icon={<IconChartBar className="size-4" aria-hidden />}
              />
              <StatCard
                label="Pemilih"
                value={results.eligibleCount}
                hint={SCOPE_LABEL[election.voterScope] ?? election.voterScope}
                icon={<IconUsers className="size-4" aria-hidden />}
              />
              <StatCard
                label="Turnout"
                value={percent(results.turnout)}
                hint={`${results.totalVotes} dari ${results.eligibleCount} pemilih`}
                icon={<IconPercentage className="size-4" aria-hidden />}
              />
              <StatCard
                label="Quorum"
                value={quorumValue}
                hint={quorumHint}
                icon={<IconAlertTriangle className="size-4" aria-hidden />}
              />
            </div>

            {results.quorumMet === false && (
              <div className="flex items-center gap-2 rounded-lg border border-warning/40 bg-surface px-3 py-2 text-xs text-warning">
                <IconAlertTriangle className="size-4 shrink-0" aria-hidden />
                <span>
                  Quorum {results.quorumPercent}% belum tercapai. Turnout saat ini{" "}
                  {percent(results.turnout)}.
                </span>
              </div>
            )}

            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>Perolehan suara</CardTitle>
                  <span className="footnote">
                    {results.totalVotes} suara sah
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <TallyList results={results} />
                <p className="text-xs text-text-secondary">
                  Persentase dihitung dari total suara sah, bukan dari jumlah
                  pemilih.
                </p>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-text-secondary">
                  <IconLock className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    Suara bersifat rahasia
                  </p>
                  <p className="text-xs text-text-secondary">
                    Hasil hanya ditampilkan sebagai agregat. Tidak ada data yang
                    menghubungkan pemilih dengan pilihan.
                  </p>
                </div>
              </div>
              <Link
                href={`/home/pemilihan/${slug}`}
                className={cn(
                  buttonVariants({ size: "sm", variant: "outline" }),
                  "shrink-0",
                )}
              >
                Kembali ke pemilihan
              </Link>
            </div>
          </div>
        )}
      </div>
    </HomeLayoutComponent>
  );
};

export default HasilPage;
