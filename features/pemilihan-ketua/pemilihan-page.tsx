"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import {
  IconAlertTriangle,
  IconChartBar,
  IconTrophy,
} from "@tabler/icons-react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import {
  useElectionResults,
  useElections,
} from "@/hooks/use-pemilihan-ketua";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { TElectionListItem } from "@/types/pemilihan-ketua";

const statusLabel: Record<string, string> = {
  DRAFT: "Draft",
  SCHEDULED: "Terjadwal",
  OPEN: "Dibuka",
  CLOSED: "Ditutup",
  PUBLISHED: "Hasil tersedia",
  ARCHIVED: "Arsip",
};

const statusClass: Record<string, string> = {
  DRAFT: "border-warning/40 text-warning",
  SCHEDULED: "border-info/40 text-info",
  OPEN: "border-success/40 text-success",
  CLOSED: "border-border text-text-secondary",
  PUBLISHED: "border-info/40 text-info",
  ARCHIVED: "border-border text-text-disabled",
};

const STATUS_PHRASE: Record<string, string> = {
  SCHEDULED: "Akan datang",
  OPEN: "Sedang dibuka",
  CLOSED: "Ditutup",
  PUBLISHED: "Hasil tersedia",
  ARCHIVED: "Arsip",
};

const STATUS_FILTERS = [
  { value: "SEMUA", label: "Semua status" },
  { value: "OPEN", label: "Dibuka" },
  { value: "SCHEDULED", label: "Terjadwal" },
  { value: "CLOSED", label: "Ditutup" },
  { value: "PUBLISHED", label: "Hasil tersedia" },
  { value: "ARCHIVED", label: "Arsip" },
];

// Urutkan yang bisa ditindaklanjuti dulu.
const STATUS_ORDER: Record<string, number> = {
  OPEN: 0,
  SCHEDULED: 1,
  CLOSED: 2,
  PUBLISHED: 3,
  ARCHIVED: 4,
  DRAFT: 5,
};

const RESULT_STATUSES = new Set(["CLOSED", "PUBLISHED", "ARCHIVED"]);

const formatDate = (date?: Date | string | null) =>
  date
    ? format(new Date(date), "d MMM yyyy, HH:mm", { locale: idLocale })
    : null;

const percent = (value: number) => `${(value * 100).toFixed(1)}%`;

const PemilihanPage = () => {
  const { data, isLoading, isError } = useElections();
  const elections = useMemo(() => data ?? [], [data]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("SEMUA");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return elections
      .filter((e) => statusFilter === "SEMUA" || e.status === statusFilter)
      .filter(
        (e) =>
          !q ||
          [e.title, e.period, e.slug, e.description]
            .filter(Boolean)
            .some((v) => String(v).toLowerCase().includes(q)),
      )
      .sort(
        (a, b) =>
          (STATUS_ORDER[a.status] ?? 99) - (STATUS_ORDER[b.status] ?? 99),
      );
  }, [elections, search, statusFilter]);

  return (
    <HomeLayoutComponent>
      <div className="space-y-6">
        <div className="space-y-1">
          <p className="flex items-center gap-2 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-accent">
            <span
              aria-hidden
              className="size-1.5 shrink-0 rounded-full bg-accent"
            />
            portal pemilihan
          </p>
          <h1 className="title-tiga text-text-primary">
            Pemilihan Ketua PPI Bartin
          </h1>
          <p className="body text-text-secondary">
            Gunakan hak suaramu. Satu akun, satu suara.
          </p>
          <p className="footnote text-text-secondary">
            {isLoading
              ? "Memuat..."
              : `${filtered.length} ditampilkan dari ${elections.length} pemilihan`}
          </p>
        </div>

        <div className="flex flex-col gap-2 p-3 sm:flex-row sm:items-center">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul, periode, atau slug..."
            aria-label="Cari pemilihan"
            className="flex-1"
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger
              className="w-full sm:w-52"
              aria-label="Filter status"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_FILTERS.map((f) => (
                <SelectItem key={f.value} value={f.value}>
                  {f.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-44 w-full" />
            ))}
          </div>
        ) : isError ? (
          <Card>
            <CardContent className="space-y-2 p-8 text-center">
              <p className="text-sm font-medium text-text-primary">
                Gagal memuat pemilihan
              </p>
              <p className="text-xs text-text-secondary">
                Coba muat ulang halaman.
              </p>
            </CardContent>
          </Card>
        ) : filtered.length === 0 ? (
          <Card>
            <CardContent className="space-y-2 p-10 text-center">
              <p className="text-sm font-medium text-text-secondary">
                {elections.length === 0
                  ? "Belum ada pemilihan yang tersedia."
                  : "Tidak ada pemilihan yang cocok."}
              </p>
              <p className="text-xs text-text-disabled">
                {elections.length === 0
                  ? "Admin/pengurus belum membuka pemilihan."
                  : "Coba kata kunci lain atau filter status."}
              </p>
              {elections.length > 0 && (
                <button
                  type="button"
                  className={cn(
                    buttonVariants({ size: "sm", variant: "outline" }),
                    "mt-1",
                  )}
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("SEMUA");
                  }}
                >
                  Reset filter
                </button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((e) => (
              <ElectionCard key={e.id} election={e} />
            ))}
          </div>
        )}
      </div>
    </HomeLayoutComponent>
  );
};

function ElectionCard({ election: e }: { election: TElectionListItem }) {
  const openAt = formatDate(e.openAt);
  const closeAt = formatDate(e.closeAt);
  const candidates = e._count?.candidates ?? 0;
  const resultAdminOnly =
    e.status === "PUBLISHED" && e.resultVisibility === "ADMIN_ONLY";
  const phrase = resultAdminOnly
    ? "Pemilihan selesai"
    : STATUS_PHRASE[e.status] ?? e.status;
  const badgeLabel = resultAdminOnly
    ? "Selesai"
    : statusLabel[e.status] ?? e.status;

  const canLoadResults =
    RESULT_STATUSES.has(e.status) && e.resultVisibility !== "ADMIN_ONLY";
  const { data: results, isLoading: isResultsLoading } = useElectionResults(
    canLoadResults ? e.id : "",
  );

  const publishedResults =
    canLoadResults && results?.published ? results : undefined;
  const winner = publishedResults
    ? publishedResults.tallies.find(
        (tally) => tally.candidateId === publishedResults.winnerId,
      )
    : undefined;
  const noVotes = publishedResults ? publishedResults.totalVotes === 0 : false;
  const tie = publishedResults ? publishedResults.isTie : false;
  const unresolved = !!publishedResults && !winner && !tie && !noVotes;

  const resultHeadline = !publishedResults
    ? null
    : winner
      ? `${winner.name} memenangkan pemilihan`
      : tie
        ? "Hasil berakhir seri"
        : noVotes
          ? "Belum ada suara masuk"
          : "Belum ada pemenang";

  const resultDescription = !publishedResults
    ? null
    : winner
      ? `${winner.votes} suara (${percent(winner.percent)}) · Turnout ${percent(publishedResults.turnout)}`
      : tie
        ? `Dua calon atau lebih meraih suara tertinggi yang sama dari ${publishedResults.totalVotes} suara sah.`
        : noVotes
          ? "Belum ada suara sah yang masuk pada pemilihan ini."
          : `Tidak ada calon yang melewati ambang kemenangan dari ${publishedResults.totalVotes} suara sah.`;

  const resultTone = winner
    ? "border-success/40"
    : tie || unresolved
      ? "border-warning/40"
      : "border-border";
  const resultIconTone = winner
    ? "border-success/40 text-success"
    : tie || unresolved
      ? "border-warning/40 text-warning"
      : "border-border text-text-secondary";

  return (
    <Card
      className={cn(
        "flex flex-col",
        e.status === "OPEN" && "border-success/40",
      )}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-lg leading-snug">{e.title}</CardTitle>
          <Badge
            variant="outline"
            className={cn("shrink-0", statusClass[e.status])}
          >
            {badgeLabel}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <p className="footnote text-text-secondary">{phrase}</p>
        {e.period && (
          <p className="text-sm text-text-secondary">Periode: {e.period}</p>
        )}
        {e.description && (
          <p className="text-sm text-text-secondary line-clamp-3">
            {e.description}
          </p>
        )}

        {canLoadResults &&
          (isResultsLoading ? (
            <Skeleton className="h-16 w-full" />
          ) : publishedResults ? (
            <div
              className={cn(
                "rounded-lg border bg-background px-3 py-2",
                resultTone,
              )}
            >
              <div className="flex items-start gap-2">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border",
                    resultIconTone,
                  )}
                >
                  {winner ? (
                    <IconTrophy className="size-4" aria-hidden />
                  ) : tie || unresolved ? (
                    <IconAlertTriangle className="size-4" aria-hidden />
                  ) : (
                    <IconChartBar className="size-4" aria-hidden />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text-primary">
                    {resultHeadline}
                  </p>
                  <p className="footnote mt-0.5">{resultDescription}</p>
                </div>
              </div>
            </div>
          ) : null)}

        <div className="mt-auto space-y-3">
          <div className="rounded-lg border border-border bg-surface px-3 py-2 text-xs text-text-secondary">
            {openAt && e.status !== "OPEN" && <div>Buka: {openAt}</div>}
            {closeAt && <div>Tutup: {closeAt}</div>}
            <div>Calon: {candidates}</div>
          </div>

          {publishedResults ? (
            <div className="flex flex-col gap-2">
              <Link
                href={`/home/pemilihan/${e.slug}/hasil`}
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "w-full",
                )}
              >
                Lihat hasil
              </Link>
              <Link
                href={`/home/pemilihan/${e.slug}`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "w-full",
                )}
              >
                Detail pemilihan
              </Link>
            </div>
          ) : (
            <Link
              href={`/home/pemilihan/${e.slug}`}
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "w-full",
              )}
            >
              Lihat pemilihan
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default PemilihanPage;
