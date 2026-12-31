"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { IconEyeOff, IconTrophy } from "@tabler/icons-react";
import type { ReactNode } from "react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CountingResultsState } from "@/features/pemilihan-ketua/counting-results-state";
import { BackLink, InfoList, Notice } from "@/features/pemilihan-ketua/election-ui";
import { ResultSummary } from "@/features/pemilihan-ketua/result-summary";
import {
  useElectionBySlug,
  useElectionResults,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import {
  formatMemberElectionDateTime,
  memberWinnerRuleLabel,
} from "@/utils/pemilihan-ketua";

function Shell({ back, children }: { back?: ReactNode; children: ReactNode }) {
  return (
    <HomeLayoutComponent>
      <div className="mx-auto w-full max-w-2xl space-y-4">
        {back ?? <BackLink />}
        {children}
      </div>
    </HomeLayoutComponent>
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

  const loading = (
    <div className="space-y-4" aria-busy="true">
      <Skeleton className="h-28 w-full rounded-2xl bg-landing-fg/10" />
      <Skeleton className="h-28 w-full rounded-2xl bg-landing-fg/10" />
      <Skeleton className="h-28 w-full rounded-2xl bg-landing-fg/10" />
    </div>
  );

  if (isLoading) return <Shell>{loading}</Shell>;

  if (isError) {
    return (
      <Shell>
        <Notice
          title="Gagal memuat pemilihan"
          description="Periksa koneksi, lalu coba lagi."
          action={
            <Button className="min-h-11 px-5" onClick={() => void refetchElection()}>
              Coba lagi
            </Button>
          }
        />
      </Shell>
    );
  }

  if (!election || election.status === "DRAFT") {
    return (
      <Shell>
        <Notice
          title="Pemilihan tidak tersedia"
          description="Pemilihan ini belum dibuka untuk anggota atau tidak ditemukan."
        />
      </Shell>
    );
  }

  const publishedAt = formatMemberElectionDateTime(election.resultPublishedAt);
  const final = ["CLOSED", "PUBLISHED", "ARCHIVED"].includes(election.status);

  const lockedDescription =
    election.resultVisibility === "ADMIN_ONLY"
      ? "Hasil pemilihan ini hanya dapat dilihat oleh pengurus."
      : election.status === "OPEN"
        ? "Voting masih berlangsung. Hasil akan tersedia setelah voting ditutup dan dipublikasikan."
        : election.status === "SCHEDULED"
          ? "Voting belum dibuka. Hasil akan tersedia setelah voting selesai."
          : election.status === "CLOSED"
            ? "Voting sudah ditutup. Hasil sedang direkap dan belum dipublikasikan."
            : "Hasil belum dipublikasikan oleh pengurus.";

  return (
    <Shell
      back={
        <BackLink href={`/home/pemilihan/${slug}`}>Kembali ke pemilihan</BackLink>
      }
    >
      <header className="space-y-1.5">
        <h1
          className="text-balance font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
        >
          Hasil {election.title}
          {election.period &&
            !election.title.includes(election.period) &&
            ` ${election.period}`}
        </h1>
        {results?.published && (
          <p className="font-mono text-xs leading-normal text-landing-cream-muted sm:text-sm">
            {final ? "Hasil akhir" : "Hasil sementara, voting masih berjalan"}
            {final && publishedAt && `, diumumkan ${publishedAt}`}
          </p>
        )}
      </header>

      {isResultsLoading ? (
        loading
      ) : isResultsError ? (
        <Notice
          title="Gagal memuat hasil"
          description="Periksa koneksi, lalu coba lagi."
          action={
            <Button className="min-h-11 px-5" onClick={() => void refetchResults()}>
              Coba lagi
            </Button>
          }
        />
      ) : !results?.published ? (
        election.status === "CLOSED" && election.resultVisibility !== "ADMIN_ONLY" ? (
          <CountingResultsState
            backHref="/home/pemilihan"
            backLabel="Kembali ke daftar pemilihan"
          />
        ) : (
          <Notice
            title="Hasil belum tersedia"
            description={lockedDescription}
            action={
              <Link
                href={`/home/pemilihan/${slug}`}
                className={cn(buttonVariants({ variant: "outline" }), "min-h-11 px-5")}
              >
                Lihat calon
              </Link>
            }
          />
        )
      ) : (
        <div className="space-y-6">
          <ResultSummary results={results} />
          <InfoList
            items={[
              {
                icon: IconTrophy,
                text: `${memberWinnerRuleLabel[election.winnerRule] ?? election.winnerRule} menang.`,
              },
              {
                icon: IconEyeOff,
                text: "Hasil hanya berupa jumlah suara. Pilihan tiap pemilih tetap rahasia.",
              },
            ]}
          />
        </div>
      )}
    </Shell>
  );
};

export default HasilPage;
