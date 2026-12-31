"use client";

import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import type { ReactNode } from "react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { EditorialCover, PaperSheet } from "@/features/pemilihan-ketua/editorial-cover";
import { BackLink, Notice } from "@/features/pemilihan-ketua/election-ui";
import { ReopenLink } from "@/features/pemilihan-ketua/reopen-link";
import { ThankYouPoster } from "@/features/pemilihan-ketua/thank-you-poster";
import {
  useElectionBySlug,
  useElectionResults,
  useMyElectionState,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";

const ACTION =
  "group flex min-h-14 items-center justify-between gap-3 bg-cream px-[min(calc(50%-45.5cqw),calc(50%-8.25rem))] pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] font-sampul text-[max(1.5rem,4.4cqw)] leading-tight text-ink uppercase -outline-offset-6 transition-colors duration-300 hover:bg-ink hover:text-cream focus-visible:outline-3 focus-visible:outline-current";

const ActionArrow = () => (
  <IconArrowRight
    className="size-8 transition-transform duration-300 ease-out group-hover:translate-x-1"
    stroke={2.5}
    aria-hidden
  />
);

/** Kerangka saat memuat, gagal, atau belum ada suara. */
function Shell({ children }: { children: ReactNode }) {
  return (
    <HomeLayoutComponent>
      <PaperSheet cover={<EditorialCover title="Pemilihan Ketua" />}>
        <BackLink />
        {children}
      </PaperSheet>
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
    isFetching: isMyStateFetching,
    isError: isMyStateError,
    refetch: refetchMyState,
  } = useMyElectionState(activeElectionId);

  const { data: results } = useElectionResults(activeElectionId);

  // Tepat setelah memilih, status di cache masih yang lama sampai selesai dimuat ulang.
  // Biasanya tertutup tirai; tanpa tirai, latarnya merah polos dulu.
  if (isLoading || (isMyStateFetching && !myState?.voted)) {
    return (
      <HomeLayoutComponent>
        <div data-halaman="gelap" aria-busy="true" className="-mx-4 -mt-4 -mb-28 flex-1 bg-red-main md:mx-[calc(50%-50vw)] md:-mt-6 md:-mb-12">
          <p className="sr-only">Memuat</p>
        </div>
      </HomeLayoutComponent>
    );
  }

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
              <Button className="min-h-12 px-5 text-base" onClick={() => void refetchMyState()}>
                Muat ulang
              </Button>
              <Link
                href={`/home/pemilihan/${slug}`}
                className={cn(buttonVariants({ variant: "outline" }), "min-h-12 px-5 text-base")}
              >
                Kembali ke pemilihan
              </Link>
            </>
          }
        />
      </Shell>
    );
  }

  const resultsPublished = !!results?.published;

  return (
    <HomeLayoutComponent>
      <ThankYouPoster
        period={election.period}
        action={
          resultsPublished ? (
            <Link href={`/home/pemilihan/${slug}/hasil`} className={ACTION}>
              Lihat hasil
              <ActionArrow />
            </Link>
          ) : (
            <ReopenLink className={ACTION}>
              Apa selanjutnya?
              <ActionArrow />
            </ReopenLink>
          )
        }
      />
    </HomeLayoutComponent>
  );
};

export default TerimaKasihPage;
