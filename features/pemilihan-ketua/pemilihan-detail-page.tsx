"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  IconAlertTriangle,
  IconCalendarEvent,
  IconChartBar,
  IconClock,
  IconLock,
  IconTrophy,
  IconUserCheck,
  IconUsers,
} from "@tabler/icons-react";
import type { ReactNode } from "react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Ballot, BallotRules } from "@/features/pemilihan-ketua/ballot";
import { BackLink, Notice } from "@/features/pemilihan-ketua/election-ui";
import {
  CoverJump,
  EditorialCover,
  EditorialSpread,
  PaperSheet,
} from "@/features/pemilihan-ketua/editorial-cover";
import { ResultSummary } from "@/features/pemilihan-ketua/result-summary";
import { VotedPage } from "@/features/pemilihan-ketua/voted-story";
import { CoverInfo } from "@/features/pemilihan-ketua/voting-deadline";
import {
  useElectionBySlug,
  useElectionResults,
  useMyElectionState,
} from "@/hooks/use-pemilihan-ketua";
import { electionDay, formatMemberElectionDateTime } from "@/utils/pemilihan-ketua";

function StatePanel({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="border-t-[3px] border-red-main pt-3">
      <div className="flex flex-col gap-4">
        <div className="min-w-0 flex-1">
          <p className="flex items-start gap-2 font-poster text-2xl leading-none text-ink uppercase">
            <span className="shrink-0 text-red-main [&_svg]:size-6">{icon}</span>
            {title}
          </p>
          <div className="mt-2 text-base leading-relaxed text-ink">
            {description}
          </div>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {action && <div className="mt-5">{action}</div>}
      <p className="mt-3.5 flex items-center justify-center gap-1.5 text-xs text-landing-cream-muted">
        <IconLock className="size-3.5" aria-hidden />
        Pilihanmu bersifat rahasia
      </p>
    </section>
  );
}

const PemilihanDetailPage = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";

  const {
    data: election,
    isLoading,
    isError,
    refetch: refetchElection,
  } = useElectionBySlug(slug);

  const visible = !!election && election.status !== "DRAFT";
  const activeElectionId = visible ? election.id : "";

  const {
    data: myState,
    isLoading: isMyStateLoading,
    isError: isMyStateError,
    refetch: refetchMyState,
  } = useMyElectionState(activeElectionId);

  const { data: results } = useElectionResults(activeElectionId);

  // Sampulnya berbeda untuk yang sudah memilih, jadi statusnya ditunggu dulu.
  if (isLoading || isMyStateLoading) {
    return (
      <HomeLayoutComponent>
        <div className="-mx-4 -mt-4 space-y-4 bg-paper p-3 md:mx-0 md:mt-0 md:p-8">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </HomeLayoutComponent>
    );
  }

  if (isError) {
    return (
      <HomeLayoutComponent>
        <PaperSheet cover={<EditorialCover title="Pemilihan Ketua" />}>
          <BackLink />
          <Notice
            title="Gagal memuat pemilihan"
            description="Periksa koneksi, lalu coba lagi."
            action={
              <Button
                className="min-h-11 px-5"
                onClick={() => void refetchElection()}
              >
                Coba lagi
              </Button>
            }
          />
        </PaperSheet>
      </HomeLayoutComponent>
    );
  }

  if (!election || election.status === "DRAFT") {
    return (
      <HomeLayoutComponent>
        <PaperSheet cover={<EditorialCover title="Pemilihan Ketua" />}>
          <BackLink />
          <Notice
            title="Pemilihan tidak tersedia"
            description="Pemilihan ini belum dibuka untuk anggota atau tidak ditemukan."
          />
        </PaperSheet>
      </HomeLayoutComponent>
    );
  }

  if (myState?.voted) {
    return (
      <HomeLayoutComponent>
        <VotedPage election={election} hasResults={!!results?.published} />
      </HomeLayoutComponent>
    );
  }

  const candidates = election.candidates;
  const showResults = !!results?.published;
  const resultsAdminOnly = election.resultVisibility === "ADMIN_ONLY";
  const canVote = !!myState?.canVote && candidates.length > 0;
  const closeAt = formatMemberElectionDateTime(election.closeAt);
  const day = electionDay(election.openAt, election.closeAt);
  const openAt = day
    ? `${day.weekday}, ${day.date}${day.hours ? `, pukul ${day.hours}` : ""}`
    : formatMemberElectionDateTime(election.openAt);

  const resultLink = showResults ? (
    <Link
      href={`/home/pemilihan/${slug}/hasil`}
      className={buttonVariants({ size: "xl", variant: "outline" })}
    >
      <IconChartBar className="size-4" aria-hidden />
      Lihat hasil
    </Link>
  ) : null;

  const voteState = (() => {
    if (isMyStateError || !myState) {
      return (
        <StatePanel
          icon={<IconAlertTriangle className="size-5" aria-hidden />}
          title="Gagal memeriksa status pemilih"
          description="Status hak pilih kamu belum bisa dipastikan. Coba muat ulang."
          action={
            <Button
              size="xl"
              variant="outline"
              className="h-11 w-full justify-center rounded-xl border-landing-border bg-landing-bg/70 px-5 text-landing-fg hover:border-landing-fg/25 md:w-auto"
              onClick={() => void refetchMyState()}
            >
              Coba lagi
            </Button>
          }
        />
      );
    }

    if (!myState.eligible) {
      return (
        <StatePanel
          icon={<IconUserCheck className="size-5" aria-hidden />}
          title="Kamu belum terdaftar sebagai pemilih"
          description={
            <>
              {myState.reason}.{" "}
              {election.requireQrScan
                ? "Scan QR terkunci sampai namamu masuk daftar pemilih. Hubungi panitia kalau kamu sudah mendaftar."
                : "Pastikan NIM dan email sudah terverifikasi. Jika kamu merasa seharusnya terdaftar, hubungi pengurus."}
            </>
          }
          action={
            !election.requireQrScan && (
              <Link
                href="/home/profile"
                className={buttonVariants({ size: "xl", variant: "outline" })}
              >
                Lengkapi profil
              </Link>
            )
          }
        />
      );
    }

    if (candidates.length === 0) {
      return (
        <StatePanel
          icon={<IconUsers className="size-5" aria-hidden />}
          title="Belum ada calon"
          description="Pengurus belum menambahkan calon pada pemilihan ini. Voting baru bisa dilakukan setelah daftar calon tersedia."
        />
      );
    }

    // Status voting terbuka sudah dijelaskan di kartu atas.
    if (canVote) return null;

    if (election.status === "SCHEDULED") {
      return (
        <StatePanel
          icon={<IconCalendarEvent className="size-5" aria-hidden />}
          title="Voting belum dibuka"
          description={
            openAt
              ? `Dijadwalkan ${day ? "hanya" : "mulai"} ${openAt}. Voting baru bisa dilakukan setelah pengurus membuka pemilihan.`
              : "Jadwal buka belum ditentukan. Voting baru bisa dilakukan setelah pengurus membuka pemilihan."
          }
        />
      );
    }

    if (election.status === "OPEN" && !canVote) {
      return (
        <StatePanel
          icon={<IconClock className="size-5" aria-hidden />}
          title="Waktu voting sudah berakhir"
          description={
            closeAt
              ? `Batas waktu voting berakhir pada ${closeAt}. Menunggu pengurus menutup pemilihan.`
              : "Waktu voting sudah berakhir. Menunggu pengurus menutup pemilihan."
          }
        />
      );
    }

    if (election.status === "PUBLISHED" || election.status === "ARCHIVED") {
      return (
        <StatePanel
          icon={<IconTrophy className="size-5" aria-hidden />}
          title={
            election.status === "ARCHIVED"
              ? "Pemilihan sudah diarsipkan"
              : resultsAdminOnly
                ? "Pemilihan sudah selesai"
                : "Hasil sudah dipublikasikan"
          }
          description={
            resultsAdminOnly
              ? "Voting sudah selesai. Hasil pemilihan ini hanya dapat dilihat oleh pengurus."
              : "Voting sudah selesai. Kamu bisa melihat rekapitulasi suara pada halaman hasil."
          }
          action={resultLink}
        />
      );
    }

    return (
      <StatePanel
        icon={<IconLock className="size-5" aria-hidden />}
        title="Voting sudah ditutup"
        description={
          showResults
            ? "Voting sudah selesai. Rekapitulasi suara sudah tersedia."
            : resultsAdminOnly
              ? "Voting sudah selesai. Hasil pemilihan ini hanya dapat dilihat oleh pengurus."
              : "Voting sudah selesai. Hasil akan tersedia setelah dipublikasikan."
        }
        action={resultLink}
      />
    );
  })();

  return (
    <HomeLayoutComponent>
      <EditorialSpread
        aside={
          <>
            <EditorialCover
            full
            title={election.title}
            period={election.period}
            action={
              canVote ? (
                <CoverJump href="#surat-suara">Pilih sekarang</CoverJump>
              ) : (
                <CoverJump href="#aturan" className="bg-ink text-cream md:hidden">Mulai baca</CoverJump>
              )
            }
          >
              <CoverInfo
                status={election.status}
                openAt={election.openAt}
                closeAt={election.closeAt}
                closedAt={election.closedAt}
                lead={canVote ? "Kamu belum memilih" : undefined}
              />
            </EditorialCover>
            <div className="relative -mt-px space-y-4 bg-cream px-4 py-4">
              {/* Daftarnya hanya memuat yang dibuka dan terjadwal. */}
              {(election.status === "OPEN" || election.status === "SCHEDULED") && <BackLink />}
              {voteState}
            </div>
          </>
        }
        article={<BallotRules election={election} />}
      >
        {candidates.length > 0 && (
          <Ballot election={election} canVote={canVote} />
        )}

        {showResults && results && (
          <div className="px-3 py-8 md:px-8">
            <ResultSummary results={results} />
          </div>
        )}
      </EditorialSpread>
    </HomeLayoutComponent>
  );
};

export default PemilihanDetailPage;
