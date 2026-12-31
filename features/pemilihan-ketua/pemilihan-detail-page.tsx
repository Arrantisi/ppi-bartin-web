"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  IconAlertTriangle,
  IconCalendarEvent,
  IconChartBar,
  IconCircleCheck,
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
import { Ballot } from "@/features/pemilihan-ketua/ballot";
import { CountingResultsState } from "@/features/pemilihan-ketua/counting-results-state";
import { BackLink, Notice } from "@/features/pemilihan-ketua/election-ui";
import { ResultSummary } from "@/features/pemilihan-ketua/result-summary";
import { VotingDeadline } from "@/features/pemilihan-ketua/voting-deadline";
import {
  useElectionBySlug,
  useElectionResults,
  useMyElectionState,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import { formatMemberElectionDateTime } from "@/utils/pemilihan-ketua";

type TPanelTone = "success" | "warning" | "info" | "neutral" | "danger";

const PANEL_TONE: Record<TPanelTone, { border: string; icon: string }> = {
  success: { border: "border-success/40", icon: "text-success" },
  warning: { border: "border-warning/40", icon: "text-warning" },
  info: { border: "border-info/40", icon: "text-info" },
  neutral: { border: "border-landing-border", icon: "text-landing-lamp-glow" },
  danger: { border: "border-danger/40", icon: "text-danger" },
};

function StatePanel({
  tone,
  icon,
  title,
  description,
  action,
}: {
  tone: TPanelTone;
  icon: ReactNode;
  title: string;
  description: ReactNode;
  action?: ReactNode;
}) {
  const styles = PANEL_TONE[tone];

  return (
    <section
      className={cn(
        "rounded-2xl border bg-landing-surface/75 p-4 sm:p-5",
        styles.border,
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 font-display text-lg font-medium text-landing-fg">
            <span className={cn("shrink-0", styles.icon)}>{icon}</span>
            {title}
          </p>
          <div className="mt-1 max-w-2xl text-sm leading-relaxed text-landing-cream-muted">
            {description}
          </div>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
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

  if (isLoading) {
    return (
      <HomeLayoutComponent>
        <div className="mx-auto w-full max-w-2xl space-y-4">
          <Skeleton className="h-8 w-36 rounded-full bg-landing-fg/10" />
          <Skeleton className="h-36 w-full rounded-2xl bg-landing-fg/10" />
          <Skeleton className="h-24 w-full rounded-2xl bg-landing-fg/10" />
          <Skeleton className="h-64 w-full rounded-2xl bg-landing-fg/10" />
        </div>
      </HomeLayoutComponent>
    );
  }

  if (isError) {
    return (
      <HomeLayoutComponent>
        <div className="mx-auto w-full max-w-2xl space-y-4">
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
        </div>
      </HomeLayoutComponent>
    );
  }

  if (!election || election.status === "DRAFT") {
    return (
      <HomeLayoutComponent>
        <div className="mx-auto w-full max-w-2xl space-y-4">
          <BackLink />
          <Notice
            title="Pemilihan tidak tersedia"
            description="Pemilihan ini belum dibuka untuk anggota atau tidak ditemukan."
          />
        </div>
      </HomeLayoutComponent>
    );
  }

  const candidates = election.candidates;
  const showResults = !!results?.published;
  const resultsAdminOnly = election.resultVisibility === "ADMIN_ONLY";
  const canVote = !!myState?.canVote && candidates.length > 0;
  const requireQrScan = Boolean(
    election.requireQrScan || myState?.requireQrScan,
  );
  const closeAt = formatMemberElectionDateTime(election.closeAt);
  const openAt = formatMemberElectionDateTime(election.openAt);

  const resultLink = showResults ? (
    <Link
      href={`/home/pemilihan/${slug}/hasil`}
      className={buttonVariants({ size: "sm", variant: "outline" })}
    >
      <IconChartBar className="size-4" aria-hidden />
      Lihat hasil
    </Link>
  ) : null;

  const voteState = (() => {
    if (isMyStateLoading) {
      return <Skeleton className="h-24 w-full" />;
    }

    if (isMyStateError || !myState) {
      return (
        <StatePanel
          tone="warning"
          icon={<IconAlertTriangle className="size-5" aria-hidden />}
          title="Gagal memeriksa status pemilih"
          description="Status hak pilih kamu belum bisa dipastikan. Coba muat ulang."
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => void refetchMyState()}
            >
              Coba lagi
            </Button>
          }
        />
      );
    }

    if (myState.voted) {
      return (
        <StatePanel
          tone="success"
          icon={<IconCircleCheck className="size-5" aria-hidden />}
          title="Suara kamu sudah tercatat"
          description="Terima kasih sudah menggunakan hak suaramu. Suara bersifat rahasia dan tidak bisa diubah."
          action={resultLink}
        />
      );
    }

    if (!myState.eligible) {
      return (
        <StatePanel
          tone="warning"
          icon={<IconUserCheck className="size-5" aria-hidden />}
          title="Kamu belum terdaftar sebagai pemilih"
          description={
            <>
              {myState.reason}.{" "}
              {requireQrScan
                ? "Kamu tetap dapat melihat profil calon di bawah, tetapi tombol Scan QR dikunci sampai datamu terdaftar di daftar pemilih KPU."
                : "Pastikan NIM dan email sudah terverifikasi. Jika kamu merasa seharusnya terdaftar, hubungi pengurus."}
            </>
          }
          action={
            requireQrScan ? (
              <Button
                size="sm"
                variant="outline"
                disabled
                className="h-9 rounded-full border-landing-border bg-landing-surface/65 px-4 text-landing-cream-muted sm:h-9"
              >
                <IconLock className="size-4 shrink-0" aria-hidden />
                Scan QR terkunci
              </Button>
            ) : (
              <Link
                href="/home/profile"
                className={buttonVariants({ size: "sm", variant: "outline" })}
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
          tone="neutral"
          icon={<IconUsers className="size-5" aria-hidden />}
          title="Belum ada calon"
          description="Pengurus belum menambahkan calon pada pemilihan ini. Voting baru bisa dilakukan setelah daftar calon tersedia."
        />
      );
    }

    // Status voting terbuka (termasuk tombol Scan QR bila aktif) sudah ditangani di Ballot & kartu atas.
    if (canVote) return null;

    if (election.status === "SCHEDULED") {
      return (
        <StatePanel
          tone="info"
          icon={<IconCalendarEvent className="size-5" aria-hidden />}
          title="Voting belum dibuka"
          description={
            openAt
              ? `Dijadwalkan mulai ${openAt}. Voting baru bisa dilakukan setelah pengurus membuka pemilihan.`
              : "Jadwal buka belum ditentukan. Voting baru bisa dilakukan setelah pengurus membuka pemilihan."
          }
        />
      );
    }

    if (election.status === "OPEN") {
      return (
        <StatePanel
          tone="warning"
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
          tone="neutral"
          icon={<IconTrophy className="size-5" aria-hidden />}
          title={
            election.status === "ARCHIVED"
              ? "Pemilihan sudah diarsipkan"
              : resultsAdminOnly
                ? "Pemilihan sudah selesai"
                : "Hasil pemilihan sudah dipublikasikan"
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
        tone="neutral"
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
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <div className="mx-auto w-full max-w-2xl space-y-4">
          <BackLink />

          <header className="space-y-4">
            <h1
              className="text-balance font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              {election.title}
              {election.period &&
                !election.title.includes(election.period) &&
                ` ${election.period}`}
            </h1>
            <VotingDeadline
              status={election.status}
              openAt={election.openAt}
              closeAt={election.closeAt}
              closedAt={election.closedAt}
              lead={canVote ? "Kamu belum memilih" : undefined}
            />
          </header>
        </div>

        {election.status === "CLOSED" && !showResults ? (
          <CountingResultsState
            backHref="/home/pemilihan"
            backLabel="Kembali ke daftar pemilihan"
          />
        ) : (
          <>
            {voteState}

            {candidates.length > 0 && !isMyStateLoading && (
              <Ballot election={election} canVote={canVote} />
            )}

            {showResults && results && <ResultSummary results={results} />}
          </>
        )}
      </div>
    </HomeLayoutComponent>
  );
};

export default PemilihanDetailPage;
