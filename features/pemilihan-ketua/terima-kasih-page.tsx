"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import {
  IconAlertTriangle,
  IconArrowLeft,
  IconBell,
  IconChartBar,
  IconCircleCheck,
  IconClock,
  IconLock,
  IconShieldCheck,
  IconTrophy,
} from "@tabler/icons-react";
import type { Icon } from "@tabler/icons-react";
import type { ReactNode } from "react";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useElectionBySlug,
  useElectionResults,
  useMyElectionState,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";

const STATUS_META: Record<
  string,
  { label: string; icon: Icon; className: string }
> = {
  DRAFT: {
    label: "Draft",
    icon: IconLock,
    className: "border-warning/40 text-warning",
  },
  SCHEDULED: {
    label: "Terjadwal",
    icon: IconClock,
    className: "border-info/40 text-info",
  },
  OPEN: {
    label: "Dibuka",
    icon: IconCircleCheck,
    className: "border-success/40 text-success",
  },
  CLOSED: {
    label: "Ditutup",
    icon: IconLock,
    className: "border-border text-text-secondary",
  },
  PUBLISHED: {
    label: "Hasil tersedia",
    icon: IconTrophy,
    className: "border-info/40 text-info",
  },
  ARCHIVED: {
    label: "Arsip",
    icon: IconLock,
    className: "border-border text-text-disabled",
  },
};

const formatDateTime = (value?: Date | string | null) =>
  value ? format(new Date(value), "d MMM yyyy, HH:mm", { locale: idLocale }) : null;

function StatusBadge({ status }: { status: string }) {
  const meta = STATUS_META[status] ?? {
    label: status,
    icon: IconLock,
    className: "border-border text-text-secondary",
  };
  const StatusIcon = meta.icon;

  return (
    <Badge variant="outline" className={meta.className}>
      <StatusIcon className="size-3" aria-hidden />
      {meta.label}
    </Badge>
  );
}

function FeedbackCard({
  icon,
  tone,
  title,
  description,
  actions,
}: {
  icon: ReactNode;
  tone: "success" | "warning" | "neutral";
  title: string;
  description: ReactNode;
  actions: ReactNode;
}) {
  const toneClass =
    tone === "success"
      ? "border-success/40 text-success"
      : tone === "warning"
        ? "border-warning/40 text-warning"
        : "border-border text-text-secondary";

  return (
    <div className="rounded-xl border border-border bg-surface p-6 text-center sm:p-8">
      <span
        className={cn(
          "mx-auto flex size-14 items-center justify-center rounded-full border",
          toneClass,
        )}
      >
        {icon}
      </span>
      <h1 className="title-satu mt-4">{title}</h1>
      <div className="body mx-auto mt-2 max-w-xl">{description}</div>
      <div className="mt-5 flex flex-wrap justify-center gap-2">{actions}</div>
    </div>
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

  if (isLoading) {
    return (
      <HomeLayoutComponent>
        <div className="mx-auto w-full max-w-3xl space-y-4">
          <Skeleton className="h-5 w-44" />
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-36 w-full" />
        </div>
      </HomeLayoutComponent>
    );
  }

  if (isError) {
    return (
      <HomeLayoutComponent>
        <div className="mx-auto w-full max-w-3xl space-y-4">
          <Link
            href="/home/pemilihan"
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            <IconArrowLeft className="size-4" aria-hidden />
            Kembali ke daftar pemilihan
          </Link>
          <Card>
            <CardContent className="space-y-3 p-10 text-center">
              <p className="text-sm font-medium text-text-primary">
                Gagal memuat pemilihan
              </p>
              <p className="text-xs text-text-disabled">
                Periksa koneksi, lalu coba lagi.
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => void refetchElection()}
              >
                Coba lagi
              </Button>
            </CardContent>
          </Card>
        </div>
      </HomeLayoutComponent>
    );
  }

  if (!election || election.status === "DRAFT") {
    return (
      <HomeLayoutComponent>
        <div className="mx-auto w-full max-w-3xl space-y-4">
          <Link
            href="/home/pemilihan"
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            <IconArrowLeft className="size-4" aria-hidden />
            Kembali ke daftar pemilihan
          </Link>
          <Card>
            <CardContent className="space-y-3 p-10 text-center">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-border bg-surface text-text-secondary">
                <IconLock className="size-5" aria-hidden />
              </span>
              <p className="text-sm font-medium text-text-primary">
                Pemilihan tidak tersedia
              </p>
              <p className="text-xs text-text-disabled">
                Pemilihan ini belum dibuka untuk anggota atau tidak ditemukan.
              </p>
              <Link
                href="/home/pemilihan"
                className={cn(
                  buttonVariants({ size: "sm", variant: "outline" }),
                  "mt-1",
                )}
              >
                Kembali ke daftar pemilihan
              </Link>
            </CardContent>
          </Card>
        </div>
      </HomeLayoutComponent>
    );
  }

  const closeAt = formatDateTime(election.closeAt);
  const resultsPublished = !!results?.published;
  const resultsAdminOnly = election.resultVisibility === "ADMIN_ONLY";

  const resultDescription = isResultsLoading
    ? "Memuat status hasil..."
    : resultsAdminOnly
      ? "Hasil pemilihan ini hanya dapat dilihat oleh pengurus."
      : resultsPublished
        ? "Hasil sudah tersedia dan bisa kamu buka."
        : election.status === "OPEN"
          ? `Hasil akan tersedia setelah voting ditutup${closeAt ? ` pada ${closeAt}` : ""} dan dipublikasikan.`
          : election.status === "SCHEDULED"
            ? "Hasil akan tersedia setelah voting dibuka, ditutup, lalu dipublikasikan."
            : "Hasil sedang direkap dan belum dipublikasikan.";

  const backLink = (
    <Link
      href={`/home/pemilihan/${slug}`}
      className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
    >
      <IconArrowLeft className="size-4" aria-hidden />
      Kembali ke pemilihan
    </Link>
  );

  if (isMyStateLoading) {
    return (
      <HomeLayoutComponent>
        <div className="mx-auto w-full max-w-3xl space-y-4">
          {backLink}
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-36 w-full" />
        </div>
      </HomeLayoutComponent>
    );
  }

  if (isMyStateError || !myState) {
    return (
      <HomeLayoutComponent>
        <div className="mx-auto w-full max-w-3xl space-y-4">
          {backLink}
          <FeedbackCard
            tone="warning"
            icon={<IconAlertTriangle className="size-6" aria-hidden />}
            title="Status suara belum bisa dipastikan"
            description="Kami belum bisa memeriksa apakah suara kamu sudah tercatat. Coba muat ulang halaman ini."
            actions={
              <>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => void refetchMyState()}
                >
                  Muat ulang
                </Button>
                <Link
                  href={`/home/pemilihan/${slug}`}
                  className={buttonVariants({ size: "sm", variant: "ghost" })}
                >
                  Lihat pemilihan
                </Link>
              </>
            }
          />
        </div>
      </HomeLayoutComponent>
    );
  }

  if (!myState.voted) {
    return (
      <HomeLayoutComponent>
        <div className="mx-auto w-full max-w-3xl space-y-4">
          {backLink}
          <FeedbackCard
            tone="warning"
            icon={<IconAlertTriangle className="size-6" aria-hidden />}
            title="Belum ada suara tercatat"
            description="Kami tidak menemukan bukti suara untuk akunmu di pemilihan ini. Kalau kamu baru saja memilih, muat ulang halaman ini."
            actions={
              <>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => void refetchMyState()}
                >
                  Muat ulang
                </Button>
                <Link
                  href={`/home/pemilihan/${slug}`}
                  className={buttonVariants({ size: "sm", variant: "default" })}
                >
                  Kembali ke pemilihan
                </Link>
              </>
            }
          />
        </div>
      </HomeLayoutComponent>
    );
  }

  return (
    <HomeLayoutComponent>
      <div className="mx-auto w-full max-w-3xl space-y-4">
        {backLink}

        <div className="rounded-xl border border-border bg-surface p-6 text-center sm:p-8">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-success/40 text-success">
            <IconCircleCheck className="size-7" aria-hidden />
          </span>
          <h1 className="title-satu mt-4">Terima kasih sudah memilih</h1>
          <p className="body mx-auto mt-2 max-w-xl">
            Suara kamu pada{" "}
            <span className="font-medium text-text-primary">
              {election.title}
            </span>{" "}
            sudah tersimpan. Suara bersifat rahasia dan tidak bisa diubah.
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <StatusBadge status={election.status} />
            {election.period && (
              <Badge variant="secondary">{election.period}</Badge>
            )}
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {resultsPublished ? (
              <Link
                href={`/home/pemilihan/${slug}/hasil`}
                className={buttonVariants({ size: "sm", variant: "default" })}
              >
                <IconChartBar className="size-4" aria-hidden />
                Lihat hasil
              </Link>
            ) : (
              <Link
                href={`/home/pemilihan/${slug}`}
                className={buttonVariants({ size: "sm", variant: "default" })}
              >
                Kembali ke pemilihan
              </Link>
            )}
            <Link
              href="/home/pemilihan"
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              Daftar pemilihan
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card size="sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary">
                  <IconShieldCheck className="size-4" aria-hidden />
                </span>
                <CardTitle>Suara bersifat rahasia</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-text-secondary">
                Pilihanmu tidak disimpan bersama identitasmu. Yang tercatat hanya
                bahwa akun ini sudah menggunakan hak suara.
              </p>
              <p className="footnote">
                Suara tidak bisa diubah atau ditarik kembali oleh anggota.
              </p>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary">
                  <IconBell className="size-4" aria-hidden />
                </span>
                <CardTitle>Hasil pemilihan</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-text-secondary">{resultDescription}</p>
              {closeAt && (
                <p className="footnote">Batas voting: {closeAt}.</p>
              )}
              {resultsPublished && (
                <Link
                  href={`/home/pemilihan/${slug}/hasil`}
                  className={cn(
                    buttonVariants({ size: "sm", variant: "outline" }),
                    "mt-1 w-fit",
                  )}
                >
                  Buka halaman hasil
                </Link>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </HomeLayoutComponent>
  );
};

export default TerimaKasihPage;
