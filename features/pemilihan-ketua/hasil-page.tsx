"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import type { ReactNode } from "react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EditorialCover, PaperSheet } from "@/features/pemilihan-ketua/editorial-cover";
import { BackLink, Notice, RulesArticle } from "@/features/pemilihan-ketua/election-ui";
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

function Shell({
  title = "Hasil Pemilihan",
  period,
  back,
  children,
}: {
  title?: string;
  period?: string | null;
  back?: ReactNode;
  children: ReactNode;
}) {
  return (
    <HomeLayoutComponent>
      <PaperSheet cover={<EditorialCover title={title} period={period} />}>
        {back ?? <BackLink />}
        {children}
      </PaperSheet>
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
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-28 w-full" />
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
            <Button className="min-h-12 px-5 text-base" onClick={() => void refetchElection()}>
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
      title="Hasil pemilihan"
      period={election.period}
      back={
        <BackLink href={`/home/pemilihan/${slug}`}>Kembali ke pemilihan</BackLink>
      }
    >
      {results?.published && (
        <p className="text-base leading-relaxed text-ink">
          {final ? "Hasil akhir" : "Hasil sementara, voting masih berjalan"}
          {final && publishedAt && `, diumumkan ${publishedAt}`}
        </p>
      )}

      {isResultsLoading ? (
        loading
      ) : isResultsError ? (
        <Notice
          title="Gagal memuat hasil"
          description="Periksa koneksi, lalu coba lagi."
          action={
            <Button className="min-h-12 px-5 text-base" onClick={() => void refetchResults()}>
              Coba lagi
            </Button>
          }
        />
      ) : !results?.published ? (
        <Notice
          title="Hasil belum tersedia"
          description={lockedDescription}
          action={
            <Link
              href={`/home/pemilihan/${slug}`}
              className={cn(buttonVariants({ variant: "outline" }), "min-h-12 px-5 text-base")}
            >
              Lihat calon
            </Link>
          }
        />
      ) : (
        <div className="space-y-16">
          <ResultSummary results={results} />
          <RulesArticle
            title="Cara membaca"
            quote={`${memberWinnerRuleLabel[election.winnerRule] ?? election.winnerRule} menang`}
          >
            {[
              "Panjang tiap batang sebanding dengan suara yang masuk. Hasil hanya berupa jumlah suara.",
              "Pilihan tiap pemilih tetap rahasia.",
            ]}
          </RulesArticle>
        </div>
      )}
    </Shell>
  );
};

export default HasilPage;
