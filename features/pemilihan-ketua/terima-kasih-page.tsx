"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { IconCircleCheck, IconEyeOff, IconLock } from "@tabler/icons-react";
import type { ReactNode } from "react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { BackLink, InfoList, Notice } from "@/features/pemilihan-ketua/election-ui";
import {
  useElectionBySlug,
  useElectionResults,
  useMyElectionState,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import { formatMemberElectionDateTime } from "@/utils/pemilihan-ketua";

function Shell({ children }: { children: ReactNode }) {
  return (
    <HomeLayoutComponent>
      <div className="mx-auto w-full max-w-2xl space-y-4">
        <BackLink />
        {children}
      </div>
    </HomeLayoutComponent>
  );
}

const TerimaKasihPage = () => {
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
    data: myState,
    isLoading: isMyStateLoading,
    isError: isMyStateError,
    refetch: refetchMyState,
  } = useMyElectionState(activeElectionId);

  const { data: results, isLoading: isResultsLoading } =
    useElectionResults(activeElectionId);

  if (isLoading || isMyStateLoading) {
    return (
      <Shell>
        <div className="space-y-4" aria-busy="true">
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-28 w-full rounded-2xl" />
        </div>
      </Shell>
    );
  }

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

  if (isMyStateError || !myState?.voted) {
    const unknown = isMyStateError || !myState;
    return (
      <Shell>
        <Notice
          title={
            unknown ? "Status suara belum bisa dipastikan" : "Belum ada suara tercatat"
          }
          description={
            unknown
              ? "Kami belum bisa memeriksa apakah suaramu sudah tercatat. Coba muat ulang."
              : "Kami tidak menemukan bukti suara untuk akunmu di pemilihan ini. Kalau kamu baru saja memilih, muat ulang."
          }
          action={
            <>
              <Button className="min-h-11 px-5" onClick={() => void refetchMyState()}>
                Muat ulang
              </Button>
              <Link
                href={`/home/pemilihan/${slug}`}
                className={cn(buttonVariants({ variant: "outline" }), "min-h-11 px-5")}
              >
                Kembali ke pemilihan
              </Link>
            </>
          }
        />
      </Shell>
    );
  }

  const closeAt = formatMemberElectionDateTime(election.closeAt);
  const resultsPublished = !!results?.published;

  const resultDescription = isResultsLoading
    ? "Memuat status hasil..."
    : resultsPublished
      ? "Hasil sudah tersedia dan bisa kamu buka."
      : election.resultVisibility === "ADMIN_ONLY"
        ? "Hasil pemilihan ini hanya dapat dilihat oleh pengurus."
        : election.status === "OPEN"
          ? `Hasil dipublikasikan pengurus setelah voting ditutup${closeAt ? ` pada ${closeAt}` : ""}.`
          : "Hasil sedang direkap dan belum dipublikasikan.";

  return (
    <Shell>
      <header className="space-y-3">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl border-2 border-success/40 bg-landing-surface/75">
          <IconCircleCheck className="size-8 text-success" stroke={1.75} aria-hidden />
        </span>
        <h1
          className="font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
        >
          Terima kasih sudah{" "}
          <em className="italic text-landing-lamp-glow">memilih</em>
        </h1>
        <p className="text-sm leading-relaxed text-landing-cream-muted sm:text-[0.9375rem]">
          Suaramu untuk {election.title} sudah tercatat.
        </p>
      </header>

      <div className="space-y-6 pt-2">
        <Notice
          title="Hasil pemilihan"
          description={resultDescription}
          action={
            <Link
              href={
                resultsPublished
                  ? `/home/pemilihan/${slug}/hasil`
                  : "/home/pemilihan"
              }
              className={cn(
                buttonVariants(),
                "h-11 w-full rounded-full border-landing-burgundy bg-landing-burgundy text-sm font-medium text-landing-cream hover:bg-landing-burgundy-hover sm:w-fit sm:px-6",
              )}
            >
              {resultsPublished ? "Lihat hasil" : "Kembali ke pemilihan"}
            </Link>
          }
        />
        <InfoList
          items={[
            {
              icon: IconEyeOff,
              text: "Pilihanmu rahasia. Yang dicatat hanya bahwa kamu sudah memilih.",
            },
            { icon: IconLock, text: "Suara yang sudah dikirim tidak bisa diubah." },
          ]}
        />
      </div>
    </Shell>
  );
};

export default TerimaKasihPage;
