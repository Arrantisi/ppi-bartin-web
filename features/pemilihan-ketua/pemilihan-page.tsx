"use client";

import Link from "next/link";
import { useMemo } from "react";
import { IconLock } from "@tabler/icons-react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { IconHome } from "@/components/shared/icon-home";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Ballot } from "@/features/pemilihan-ketua/ballot";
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
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-28 w-full rounded-2xl" />
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-full rounded-2xl" />
            ))}
          </div>
        ) : isError ? (
          <section>
            <h1 className="title-satu">Data pemilihan gagal dimuat</h1>
            <p className="body mt-1">Periksa koneksi, lalu coba lagi.</p>
            <button
              type="button"
              onClick={() => void refetch()}
              className={cn(buttonVariants(), "mt-4 min-h-11 px-5")}
            >
              Coba lagi
            </button>
          </section>
        ) : current ? (
          <CurrentElection election={current} />
        ) : (
          <section>
            <h1 className="title-satu">Belum ada pemilihan</h1>
            <p className="body mt-1">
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
          <h1 className="text-2xl leading-tight font-bold tracking-tight text-balance text-text-primary">
            {e.title}
            {e.period && !e.title.includes(e.period) && ` ${e.period}`}
          </h1>
          <div className="-mr-2 shrink-0">
            <IconHome />
          </div>
        </div>
        {isMyStateLoading ? (
          <Skeleton className="h-28 w-full rounded-2xl" />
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
              className="min-h-11 w-full sm:w-fit sm:px-5"
            >
              <IconLock className="size-4" aria-hidden />
              Scan QR terkunci (belum terdaftar di daftar pemilih KPU)
            </Button>
          ) : (
            <Link
              href="/home/profile"
              className={cn(buttonVariants(), "min-h-11 w-full sm:w-fit sm:px-5")}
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
              "min-h-11 w-full sm:w-fit sm:px-5",
            )}
          >
            Lihat hasil sementara
          </Link>
        )}
      </header>

      {isDetailLoading || isMyStateLoading ? (
        <div className="space-y-3" aria-busy="true">
          {Array.from({ length: e._count?.candidates || 3 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full rounded-2xl" />
          ))}
        </div>
      ) : !detail ? (
        <div className="space-y-3">
          <p className="body">Daftar calon gagal dimuat.</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className={cn(buttonVariants({ variant: "outline" }), "min-h-11 px-5")}
          >
            Coba lagi
          </button>
        </div>
      ) : candidates.length === 0 ? (
        <p className="body">Pengurus belum menambahkan calon.</p>
      ) : (
        <Ballot election={detail} canVote={canVote} />
      )}
    </section>
  );
}

export default PemilihanPage;
