"use client";

import Link from "next/link";
import { useMemo } from "react";
import { IconArrowRight } from "@tabler/icons-react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Ballot, BallotRules } from "@/features/pemilihan-ketua/ballot";
import {
  CoverJump,
  EditorialCover,
  EditorialSpread,
  PaperSheet,
} from "@/features/pemilihan-ketua/editorial-cover";
import { Notice } from "@/features/pemilihan-ketua/election-ui";
import { VotedPage } from "@/features/pemilihan-ketua/voted-story";
import { CoverInfo } from "@/features/pemilihan-ketua/voting-deadline";
import {
  useElectionBySlug,
  useElectionResults,
  useElections,
  useMyElectionState,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import type { TElectionListItem } from "@/types/pemilihan-ketua";
import { electionDay, formatMemberElectionDateTime, memberElectionStatusLabel } from "@/utils/pemilihan-ketua";

// Yang sedang dibuka didahulukan, lalu yang terjadwal.
const CURRENT_ORDER: Record<string, number> = { OPEN: 0, SCHEDULED: 1 };

const PemilihanPage = () => {
  const { data, isLoading, isError, refetch } = useElections();

  const active = useMemo(
    () =>
      (data ?? [])
        .filter((e) => e.status in CURRENT_ORDER)
        .sort((a, b) => CURRENT_ORDER[a.status] - CURRENT_ORDER[b.status]),
    [data],
  );

  return (
    <HomeLayoutComponent>
      <div className="w-full">
        {isLoading ? (
          <div className="-mx-4 -mt-4 space-y-4 bg-paper p-3 md:mx-0 md:mt-0 md:p-8" aria-busy="true">
            <Skeleton className="h-72 w-full" />
            <Skeleton className="h-28 w-full" />
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-full" />
            ))}
          </div>
        ) : isError ? (
          <PaperSheet cover={<EditorialCover title="Pemilihan Ketua" />}>
            <Notice
              title="Data gagal dimuat"
              description="Periksa koneksi, lalu coba lagi."
              action={
                <button
                  type="button"
                  onClick={() => void refetch()}
                  className={cn(buttonVariants(), "min-h-12 px-5 text-base")}
                >
                  Coba lagi
                </button>
              }
            />
          </PaperSheet>
        ) : active.length > 1 ? (
          <ElectionPicker elections={active} />
        ) : active.length === 1 ? (
          <CurrentElection election={active[0]} />
        ) : (
          <PaperSheet cover={<EditorialCover title="Pemilihan Ketua" />}>
            <Notice
              title="Belum ada pemilihan"
              description="Jadwal dan daftar calon akan muncul di sini begitu pengurus membukanya."
            />
          </PaperSheet>
        )}
      </div>
    </HomeLayoutComponent>
  );
};

/** Daftar pemilihan bila ada lebih dari satu yang aktif. */
function ElectionPicker({ elections }: { elections: TElectionListItem[] }) {
  return (
    <PaperSheet cover={<EditorialCover title="Pemilihan Ketua" lead={`Ada ${elections.length} pemilihan. Pilih salah satu.`} />}>
      <ul className="@container divide-y-[3px] divide-ink border-b-[3px] border-ink font-profil">
        {elections.map((e) => {
          const day = electionDay(e.openAt, e.closeAt);
          const date = formatMemberElectionDateTime(e.status === "OPEN" ? e.closeAt : e.openAt);
          return (
            <li key={e.id}>
              <Link
                href={`/home/pemilihan/${e.slug}`}
                className="group/ruang flex items-center justify-between gap-4 py-5 text-ink outline-offset-4 hover:text-red-main focus-visible:outline-3 focus-visible:outline-ink"
              >
                <span className="min-w-0">
                  <span className="block font-sampul text-[max(1.75rem,8cqw)] leading-[1.1] text-balance uppercase">
                    {e.title}
                    {e.period && !e.title.includes(e.period) && ` ${e.period}`}
                  </span>
                  <span className="mt-1.5 block text-base">
                    {memberElectionStatusLabel[e.status] ?? e.status}
                    {day ? `, hanya ${day.date}` : date && (e.status === "OPEN" ? `, sampai ${date}` : `, mulai ${date}`)}
                  </span>
                </span>
                <IconArrowRight
                  className="size-8 shrink-0 transition-[translate] duration-300 ease-out group-hover/ruang:translate-x-1"
                  stroke={2.5}
                  aria-hidden
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </PaperSheet>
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
    : !myState.eligible
      ? "Kamu belum terdaftar"
      : myState.canVote
        ? "Kamu belum memilih"
        : e.status === "SCHEDULED"
          ? "Kamu sudah terdaftar"
          : undefined;

  // Sampulnya berbeda untuk yang sudah memilih, jadi ditunggu supaya tidak berganti di depan mata.
  if (isMyStateLoading || (myState?.voted && isDetailLoading)) {
    return (
      <div aria-busy="true" className="-mx-4 -mt-4 min-h-svh bg-red-main md:mx-auto md:mt-0 md:w-full md:max-w-2xl">
        <p className="sr-only">Memuat</p>
      </div>
    );
  }

  if (myState?.voted && detail) return <VotedPage election={detail} hasResults={!!results?.published} />;

  return (
    <EditorialSpread
      aside={
        <>
          <EditorialCover
            full
            title={e.title}
            period={e.period}
            action={
              canVote ? (
                <CoverJump href="#surat-suara">Pilih sekarang</CoverJump>
              ) : (
                <CoverJump href="#aturan" className="bg-ink text-cream md:hidden">Mulai baca</CoverJump>
              )
            }
          >
              <CoverInfo
                status={e.status}
                openAt={e.openAt}
                closeAt={e.closeAt}
                lead={lead}
              />
            </EditorialCover>
          {((myState && !myState.eligible) || results?.published) && (
            <div className="relative -mt-px flex flex-col gap-3 bg-cream px-4 py-5 sm:flex-row">
        {myState && !myState.eligible && (e.requireQrScan ? (
          <p className="text-base text-ink">
            Namamu belum ada di daftar pemilih, jadi scan QR masih terkunci. Hubungi panitia kalau
            kamu sudah mendaftar.
          </p>
        ) : (
          <Link
            href="/home/profile"
            className={cn(buttonVariants(), "min-h-12 text-base w-full sm:w-fit sm:px-5")}
          >
            Lengkapi profil
          </Link>
        ))}
        {results?.published && (
          <Link
            href={`/home/pemilihan/${e.slug}/hasil`}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "min-h-12 text-base w-full sm:w-fit sm:px-5",
            )}
          >
            Lihat hasil sementara
          </Link>
        )}
            </div>
          )}
        </>
      }
      article={detail && <BallotRules election={detail} />}
    >

      {isDetailLoading ? (
        <div className="space-y-3 px-3 py-6" aria-busy="true">
          {Array.from({ length: e._count?.candidates || 3 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
      ) : !detail ? (
        <div className="space-y-3 px-3 py-6">
          <p className="text-base text-ink">Daftar calon gagal dimuat.</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className={cn(buttonVariants({ variant: "outline" }), "min-h-12 text-base px-5")}
          >
            Coba lagi
          </button>
        </div>
      ) : candidates.length === 0 ? (
        <p className="px-3 py-6 text-base text-ink">Pengurus belum menambahkan calon.</p>
      ) : (
        <Ballot election={detail} canVote={canVote} />
      )}
    </EditorialSpread>
  );
}

export default PemilihanPage;
