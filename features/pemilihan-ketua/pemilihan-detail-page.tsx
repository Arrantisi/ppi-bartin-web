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
import { Ballot } from "@/features/pemilihan-ketua/ballot";
import { CountingResultsState } from "@/features/pemilihan-ketua/counting-results-state";
import { BackLink, Notice } from "@/features/pemilihan-ketua/election-ui";
import { IstanbulSkyline } from "@/features/pemilihan-ketua/istanbul-skyline";
import { ResultSummary } from "@/features/pemilihan-ketua/result-summary";
import {
  useElectionBySlug,
  useElectionResults,
  useMyElectionState,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import {
  formatMemberElectionDateTime,
  formatSisaWaktu,
} from "@/utils/pemilihan-ketua";

type TPanelTone = "success" | "warning" | "info" | "neutral" | "danger";

const PANEL_TONE: Record<TPanelTone, { label: string; icon: string }> = {
  success: { label: "text-success", icon: "text-success" },
  warning: { label: "text-warning", icon: "text-warning" },
  info: { label: "text-info", icon: "text-info" },
  neutral: { label: "text-landing-lamp-glow", icon: "text-landing-lamp-glow" },
  danger: { label: "text-danger", icon: "text-danger" },
};

function TicketStatePanel({
  tone,
  eyebrow,
  icon,
  title,
  description,
  action,
}: {
  tone: TPanelTone;
  eyebrow: string;
  icon: ReactNode;
  title: string;
  description: ReactNode;
  action?: ReactNode;
}) {
  return (
    <aside className="rounded-2xl border border-landing-border bg-landing-surface/85 p-6 sm:p-7">
      <p
        className={cn(
          "flex items-center gap-2 text-sm font-semibold",
          styles.label,
        )}
      >
        <span className={cn("shrink-0", styles.icon)}>{icon}</span>
        {eyebrow}
      </p>
      <h2 className="mt-3.5 font-display text-[27px] font-normal leading-tight tracking-[-0.025em] text-landing-fg">
        {title}
      </h2>
      <div className="mt-2.5 text-sm leading-relaxed text-landing-cream-muted">
        {description}
      </div>
      {action && <div className="mt-5">{action}</div>}
      <p className="mt-3.5 flex items-center justify-center gap-1.5 text-xs text-landing-cream-muted">
        <IconLock className="size-3.5" aria-hidden />
        Pilihanmu bersifat rahasia
      </p>
    </aside>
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
        <div className="mx-auto w-full max-w-[1230px] space-y-6">
          <Skeleton className="h-8 w-36 rounded-full bg-landing-fg/10" />
          <Skeleton className="h-44 w-full rounded-2xl bg-landing-fg/10" />
          <Skeleton className="h-[340px] w-full rounded-2xl bg-landing-fg/10" />
          <Skeleton className="h-24 w-full rounded-2xl bg-landing-fg/10" />
        </div>
      </HomeLayoutComponent>
    );
  }

  if (isError) {
    return (
      <HomeLayoutComponent>
        <div className="mx-auto w-full max-w-[1230px] space-y-4">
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
        <div className="mx-auto w-full max-w-[1230px] space-y-4">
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
  const openAt = formatMemberElectionDateTime(election.openAt);
  const remaining =
    election.status === "OPEN" ? formatSisaWaktu(election.closeAt) : null;

  const resultLink = showResults ? (
    <Link
      href={`/home/pemilihan/${slug}/hasil`}
      className={cn(
        buttonVariants({ size: "default", variant: "default" }),
        "h-11 w-full justify-center gap-2 rounded-xl border-landing-burgundy bg-landing-burgundy px-5 text-landing-cream hover:bg-landing-burgundy-hover md:w-auto",
      )}
    >
      <IconChartBar className="size-4" aria-hidden />
      Lihat hasil
    </Link>
  ) : null;

  const ticketPanel = (() => {
    if (isMyStateLoading) {
      return <Skeleton className="h-24 w-full rounded-2xl bg-landing-fg/10" />;
    }

    if (isMyStateError || !myState) {
      return (
        <TicketStatePanel
          tone="warning"
          eyebrow="Perlu muat ulang"
          icon={<IconAlertTriangle className="size-4" aria-hidden />}
          title="Gagal memeriksa status"
          description="Status hak pilih kamu belum bisa dipastikan. Coba muat ulang."
          action={
            <Button
              size="default"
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

    if (myState.voted) {
      return (
        <TicketStatePanel
          tone="success"
          eyebrow="Suara tercatat"
          icon={<IconCircleCheck className="size-4" aria-hidden />}
          title="Suara kamu sudah tercatat"
          description="Terima kasih sudah menggunakan hak suaramu. Suara bersifat rahasia dan tidak bisa diubah."
          action={resultLink}
        />
      );
    }

    if (!myState.eligible) {
      return (
        <TicketStatePanel
          tone="warning"
          eyebrow="Belum terdaftar"
          icon={<IconUserCheck className="size-4" aria-hidden />}
          title="Kamu belum terdaftar"
          description={
            <>
              {myState.reason}.{" "}
              {requireQrScan
                ? "Kamu tetap dapat melihat profil calon di atas, tetapi tombol Scan QR dikunci sampai datamu terdaftar di daftar pemilih KPU."
                : "Pastikan NIM dan email sudah terverifikasi. Jika kamu merasa seharusnya terdaftar, hubungi pengurus."}
            </>
          }
          action={
            requireQrScan ? (
              <Button
                size="default"
                variant="outline"
                disabled
                className="h-11 w-full justify-center gap-2 rounded-xl border-landing-border bg-landing-bg/70 px-5 text-landing-cream-muted md:w-auto"
              >
                <IconLock className="size-4 shrink-0" aria-hidden />
                Scan QR terkunci
              </Button>
            ) : (
              <Link
                href="/home/profile"
                className={cn(
                  buttonVariants({ size: "default", variant: "outline" }),
                  "h-11 w-full justify-center rounded-xl border-landing-border bg-landing-bg/70 px-5 text-landing-fg hover:border-landing-fg/25 md:w-auto",
                )}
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
        <TicketStatePanel
          tone="neutral"
          eyebrow="Menunggu kandidat"
          icon={<IconUsers className="size-4" aria-hidden />}
          title="Belum ada calon"
          description="Pengurus belum menambahkan calon pada pemilihan ini. Voting baru bisa dilakukan setelah daftar calon tersedia."
        />
      );
    }

    if (election.status === "SCHEDULED") {
      return (
        <TicketStatePanel
          tone="info"
          eyebrow="Terjadwal"
          icon={<IconCalendarEvent className="size-4" aria-hidden />}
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
        <TicketStatePanel
          tone="warning"
          eyebrow="Batas waktu lewat"
          icon={<IconClock className="size-4" aria-hidden />}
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
        <TicketStatePanel
          tone="neutral"
          eyebrow={
            election.status === "ARCHIVED" ? "Diarsipkan" : "Dipublikasikan"
          }
          icon={<IconTrophy className="size-4" aria-hidden />}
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

    return undefined;
  })();

  return (
    <HomeLayoutComponent>
      <div className="mx-auto w-full max-w-[1230px] space-y-7 pb-10">
        <div className="space-y-4">
          <BackLink />

          {/* Header intro — logo/ilustrasi Istanbul tetap dipertahankan */}
          <header className="relative isolate overflow-hidden border-b border-landing-border pb-7 pt-2 sm:pb-9">
            <IstanbulSkyline className="absolute right-0 bottom-0 -z-10 hidden h-auto w-[36%] max-w-[380px] sm:block" />

            <div className="max-w-2xl">
              {election.period && (
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-landing-lamp-glow">
                  Periode {election.period}
                </p>
              )}
              <h1
                className="mt-2 text-balance font-display text-3xl font-normal leading-[1.1] tracking-[-0.04em] text-landing-fg sm:text-5xl"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
              >
                {election.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-landing-cream-muted">
                {election.status === "CLOSED" && election.closedAt ? (
                  <span className="inline-flex items-center gap-2">
                    <IconLock className="size-4 shrink-0" aria-hidden />
                    Ditutup {formatMemberElectionDateTime(election.closedAt)}
                  </span>
                ) : election.status === "SCHEDULED" && openAt ? (
                  <span className="inline-flex items-center gap-2">
                    <IconCalendarEvent className="size-4 shrink-0" aria-hidden />
                    Dibuka {openAt}
                  </span>
                ) : closeAt ? (
                  <span className="inline-flex items-center gap-2">
                    <IconCalendarEvent className="size-4 shrink-0" aria-hidden />
                    Ditutup {closeAt}
                  </span>
                ) : null}

                {remaining && remaining !== "-" && (
                  <span className="inline-flex items-center gap-2 border-l border-landing-border pl-4 font-medium tabular-nums text-landing-lamp-glow">
                    <IconClock className="size-4 shrink-0" aria-hidden />
                    {remaining === "sudah berakhir"
                      ? remaining
                      : `${remaining} lagi`}
                  </span>
                )}
              </div>
            </div>
          </header>
        </div>

        {election.status === "CLOSED" && !showResults ? (
          <CountingResultsState
            backHref="/home/pemilihan"
            backLabel="Kembali ke daftar pemilihan"
          />
        ) : showResults && results ? (
          <ResultSummary results={results} />
        ) : (
          <Ballot
            election={election}
            canVote={canVote}
            ticketPanel={ticketPanel}
          />
        )}
      </div>
    </HomeLayoutComponent>
  );
};

export default PemilihanDetailPage;
