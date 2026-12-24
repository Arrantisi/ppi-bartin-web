"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  IconArrowRight,
  IconCalendar,
  IconLock,
  IconUsers,
} from "@tabler/icons-react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { IconHome } from "@/components/shared/icon-home";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Ballot } from "@/features/pemilihan-ketua/ballot";
import { PemilihanEmptyVector } from "@/features/pemilihan-ketua/pemilihan-empty-vector";
import { VotingDeadline } from "@/features/pemilihan-ketua/voting-deadline";
import {
  useElectionBySlug,
  useElectionResults,
  useElections,
  useMyElectionState,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import type { TElectionListItem } from "@/types/pemilihan-ketua";
import {
  electionStatusClass,
  formatMemberElectionDateTime,
  memberElectionStatusLabel,
} from "@/utils/pemilihan-ketua";

// Yang sedang dibuka didahulukan, lalu yang terjadwal.
const CURRENT_ORDER: Record<string, number> = { OPEN: 0, SCHEDULED: 1 };

const PemilihanPage = () => {
  const { data, isLoading, isError, refetch } = useElections();

  const activeElections = useMemo(
    () =>
      (data ?? [])
        .filter((e) => e.status in CURRENT_ORDER)
        .sort((a, b) => CURRENT_ORDER[a.status] - CURRENT_ORDER[b.status]),
    [data],
  );

  return (
    <HomeLayoutComponent>
      <div className="mx-auto w-full max-w-2xl">
        {isLoading ? (
          <div className="space-y-4" aria-busy="true">
            <Skeleton className="h-8 w-3/4 rounded-xl bg-landing-fg/10" />
            <Skeleton className="h-28 w-full rounded-2xl bg-landing-fg/10" />
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-full rounded-2xl bg-landing-fg/10" />
            ))}
          </div>
        ) : isError ? (
          <section className="rounded-2xl border border-landing-border bg-landing-surface/75 p-6">
            <h1 className="font-display text-2xl font-normal text-landing-fg">
              Data pemilihan gagal dimuat
            </h1>
            <p className="mt-1.5 text-sm text-landing-cream-muted">
              Periksa koneksi, lalu coba lagi.
            </p>
            <button
              type="button"
              onClick={() => void refetch()}
              className={cn(
                buttonVariants(),
                "mt-4 min-h-11 rounded-full border-landing-burgundy bg-landing-burgundy px-5 text-landing-cream hover:bg-landing-burgundy-hover",
              )}
            >
              Coba lagi
            </button>
          </section>
        ) : activeElections.length > 1 ? (
          <ElectionRoomPicker elections={activeElections} />
        ) : activeElections.length === 1 ? (
          <CurrentElection election={activeElections[0]} />
        ) : (
          <section className="flex flex-col items-center rounded-2xl border border-landing-border bg-landing-surface/65 px-6 py-12 text-center">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-landing-cream-muted">
              Pemilihan Ketua · PPI Bartın
            </p>
            <div className="mt-6">
              <PemilihanEmptyVector />
            </div>
            <h1
              className="mt-5 font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              Belum ada pemilihan
            </h1>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-landing-cream-muted">
              Jadwal dan daftar calon akan muncul di sini begitu pengurus
              membukanya.
            </p>
          </section>
        )}
      </div>
    </HomeLayoutComponent>
  );
};

function ElectionRoomPicker({
  elections,
}: {
  elections: TElectionListItem[];
}) {
  return (
    <section className="space-y-6">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-landing-cream-muted">
            Pemilihan Ketua · PPI Bartın
          </p>
          <h1
            className="text-balance font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Pilih ruang pemilihan
          </h1>
          <p className="text-sm leading-relaxed text-landing-cream-muted">
            Saat ini terdapat {elections.length} pemilihan aktif. Pilih ruang di
            bawah untuk melihat calon dan menggunakan hak pilihmu.
          </p>
        </div>
        <div className="-mr-2 shrink-0">
          <IconHome />
        </div>
      </header>

      <div className="space-y-3">
        {elections.map((e) => {
          const schedule =
            e.status === "OPEN"
              ? formatMemberElectionDateTime(e.closeAt)
                ? `Tutup ${formatMemberElectionDateTime(e.closeAt)}`
                : "Sedang dibuka"
              : formatMemberElectionDateTime(e.openAt)
                ? `Buka ${formatMemberElectionDateTime(e.openAt)}`
                : "Jadwal menyusul";

          return (
            <article
              key={e.id}
              className="rounded-2xl border border-landing-border bg-landing-surface/75 p-5 transition-colors hover:border-landing-fg/25"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="outline"
                      className={cn(electionStatusClass[e.status])}
                    >
                      {memberElectionStatusLabel[e.status] ?? e.status}
                    </Badge>
                    {e.period && (
                      <span className="font-mono text-[11px] text-landing-cream-muted">
                        Periode {e.period}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-landing-fg">
                    {e.title}
                  </h2>

                  {e.description && (
                    <p className="line-clamp-2 text-xs leading-relaxed text-landing-cream-muted">
                      {e.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-landing-cream-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <IconCalendar
                        className="size-3.5 text-landing-lamp-glow"
                        aria-hidden
                      />
                      {schedule}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <IconUsers
                        className="size-3.5 text-landing-lamp-glow"
                        aria-hidden
                      />
                      {e._count?.candidates ?? 0} calon
                    </span>
                  </div>
                </div>

                <Button
                  render={<Link href={`/home/pemilihan/${e.slug}`} />}
                  size="sm"
                  className="group h-9 w-full shrink-0 justify-between rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover sm:h-9 sm:w-auto sm:justify-center"
                >
                  <span>Masuk ruang</span>
                  <span className="ml-1 flex size-6 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
                    <IconArrowRight
                      aria-hidden
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function CurrentElection({ election: e }: { election: TElectionListItem }) {
  const {
    data: detail,
    isLoading: isDetailLoading,
    refetch,
  } = useElectionBySlug(e.slug);
  const { data: myState, isLoading: isMyStateLoading } = useMyElectionState(e.id);
  const { data: results } = useElectionResults(e.id);
  const candidates = detail?.candidates ?? [];
  const canVote = !!myState?.canVote && candidates.length > 0;

  const lead = !myState
    ? undefined
    : myState.voted
      ? "Suaramu sudah tercatat"
      : !myState.eligible
        ? "Kamu belum terdaftar sebagai pemilih"
        : myState.canVote
          ? "Kamu belum memilih"
          : e.status === "SCHEDULED"
            ? "Kamu terdaftar sebagai pemilih"
            : undefined;

  return (
    <section className="space-y-6">
      <header className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-2">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-landing-cream-muted">
              Pemilihan Ketua · PPI Bartın
            </p>
            <h1
              className="text-balance font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              {e.title}
              {e.period && !e.title.includes(e.period) && ` ${e.period}`}
            </h1>
          </div>
          <div className="-mr-2 shrink-0">
            <IconHome />
          </div>
        </div>
        {isMyStateLoading ? (
          <Skeleton className="h-28 w-full rounded-2xl bg-landing-fg/10" />
        ) : (
          <VotingDeadline
            status={e.status}
            openAt={e.openAt}
            closeAt={e.closeAt}
            lead={lead}
            tone={
              myState?.voted
                ? "success"
                : myState && !myState.eligible
                  ? "warning"
                  : undefined
            }
          />
        )}
        {myState && !myState.eligible && (
          e.requireQrScan || myState.requireQrScan ? (
            <div className="space-y-2">
              <Button
                variant="outline"
                disabled
                className="h-11 w-full rounded-full border-landing-border bg-landing-surface/65 px-5 text-landing-cream-muted sm:h-11 sm:w-fit"
              >
                <IconLock className="size-4 shrink-0" aria-hidden />
                Scan QR terkunci
              </Button>
              <p className="text-xs leading-relaxed text-landing-cream-muted">
                Belum terdaftar di daftar pemilih KPU. Kamu tetap dapat melihat
                profil calon di bawah.
              </p>
            </div>
          ) : (
            <Link
              href="/home/profile"
              className={cn(
                buttonVariants(),
                "min-h-11 w-full rounded-full border-landing-burgundy bg-landing-burgundy text-landing-cream hover:bg-landing-burgundy-hover sm:w-fit sm:px-5",
              )}
            >
              Lengkapi profil
            </Link>
          )
        )}
        {results?.published && (
          <Link
            href={`/home/pemilihan/${e.slug}/hasil`}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "min-h-11 w-full rounded-full border-landing-border bg-landing-surface/75 text-landing-fg hover:border-landing-fg/25 sm:w-fit sm:px-5",
            )}
          >
            Lihat hasil sementara
          </Link>
        )}
      </header>

      {isDetailLoading || isMyStateLoading ? (
        <div className="space-y-3" aria-busy="true">
          {Array.from({ length: e._count?.candidates || 3 }).map((_, i) => (
            <Skeleton
              key={i}
              className="h-28 w-full rounded-2xl bg-landing-fg/10"
            />
          ))}
        </div>
      ) : !detail ? (
        <div className="space-y-3 rounded-2xl border border-landing-border bg-landing-surface/75 p-5">
          <p className="text-sm text-landing-cream-muted">
            Daftar calon gagal dimuat.
          </p>
          <button
            type="button"
            onClick={() => void refetch()}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "min-h-11 rounded-full border-landing-border bg-landing-bg/70 px-5 text-landing-fg",
            )}
          >
            Coba lagi
          </button>
        </div>
      ) : candidates.length === 0 ? (
        <p className="rounded-2xl border border-landing-border bg-landing-surface/65 p-5 text-sm text-landing-cream-muted">
          Pengurus belum menambahkan calon.
        </p>
      ) : (
        <Ballot election={detail} canVote={canVote} />
      )}
    </section>
  );
}

export default PemilihanPage;
