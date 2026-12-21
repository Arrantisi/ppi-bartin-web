"use client";

import Link from "next/link";
import { useMemo } from "react";
import { IconLock } from "@tabler/icons-react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { IconHome } from "@/components/shared/icon-home";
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

// Yang sedang dibuka didahulukan, lalu yang terjadwal.
const CURRENT_ORDER: Record<string, number> = { OPEN: 0, SCHEDULED: 1 };

const PemilihanPage = () => {
  const { data, isLoading, isError, refetch } = useElections();

  const current = useMemo(
    () =>
      (data ?? [])
        .filter((e) => e.status in CURRENT_ORDER)
        .sort((a, b) => CURRENT_ORDER[a.status] - CURRENT_ORDER[b.status])[0],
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
          <section className="rounded-2xl border-2 border-landing-border bg-landing-surface/75 p-6">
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
        ) : current ? (
          <CurrentElection election={current} />
        ) : (
          <section className="flex flex-col items-center rounded-2xl border-2 border-landing-border bg-landing-surface/65 px-6 py-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-bg/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-landing-lamp-glow"
              />
              Pemilihan Ketua · PPI Bartın
            </span>
            <div className="mt-6">
              <PemilihanEmptyVector />
            </div>
            <h1
              className="mt-5 font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              Belum ada{" "}
              <em className="italic text-landing-lamp-glow">pemilihan</em>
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
          <div className="min-w-0 space-y-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-landing-lamp-glow"
              />
              Pemilihan Ketua · PPI Bartın
            </span>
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
            <Button
              variant="outline"
              disabled
              className="min-h-11 w-full rounded-full border-landing-border bg-landing-surface/65 text-landing-cream-muted sm:w-fit sm:px-5"
            >
              <IconLock className="size-4" aria-hidden />
              Scan QR terkunci (belum terdaftar di daftar pemilih KPU)
            </Button>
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
        <div className="space-y-3 rounded-2xl border-2 border-landing-border bg-landing-surface/75 p-5">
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
        <p className="rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-5 text-sm text-landing-cream-muted">
          Pengurus belum menambahkan calon.
        </p>
      ) : (
        <Ballot election={detail} canVote={canVote} />
      )}
    </section>
  );
}

export default PemilihanPage;
