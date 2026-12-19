"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  IconAlertTriangle,
  IconArchive,
  IconArrowLeft,
  IconCalendarEvent,
  IconChartBar,
  IconCheck,
  IconChecklist,
  IconCircleCheck,
  IconClock,
  IconDownload,
  IconFileText,
  IconLock,
  IconQrcode,
  IconSend,
  IconTrophy,
  IconUserCheck,
  IconUsers,
} from "@tabler/icons-react";
import type { Icon } from "@tabler/icons-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { toast } from "sonner";

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RichTextContent } from "@/components/ui/rich-text-content";
import { Skeleton } from "@/components/ui/skeleton";
import { ConfirmStatusDialog } from "@/features/pemilihan-ketua/confirm-status-dialog";
import {
  useCastVote,
  useElectionBySlug,
  useElectionResults,
  useMyElectionState,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import type { TCandidate, TElectionResult } from "@/types/pemilihan-ketua";
import {
  candidateAssetUrl,
  formatMemberElectionDateTime,
  formatVotePercent,
} from "@/utils/pemilihan-ketua";
import { isRichTextEmpty } from "@/utils/rich-text";

const ElectionQrScanner = dynamic(
  () => import("@/features/pemilihan-ketua/election-qr-scanner"),
  { ssr: false },
);

const STATUS_META: Record<
  string,
  { label: string; icon: Icon; className: string }
> = {
  DRAFT: {
    label: "Draft",
    icon: IconFileText,
    className: "border-warning/40 text-warning",
  },
  SCHEDULED: {
    label: "Terjadwal",
    icon: IconCalendarEvent,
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
    icon: IconArchive,
    className: "border-border text-text-disabled",
  },
};

const SCOPE_LABEL: Record<string, string> = {
  MEMBERS: "Semua member aktif",
  PENGURUS: "Pengurus dan admin",
  CUSTOM: "Daftar pemilih kustom",
};

type TPanelTone = "success" | "warning" | "info" | "neutral" | "danger";

const PANEL_TONE: Record<TPanelTone, { border: string; icon: string }> = {
  success: {
    border: "border-success/40",
    icon: "border-success/40 text-success",
  },
  warning: {
    border: "border-warning/40",
    icon: "border-warning/40 text-warning",
  },
  info: { border: "border-info/40", icon: "border-info/40 text-info" },
  neutral: {
    border: "border-border",
    icon: "border-border text-text-secondary",
  },
  danger: { border: "border-danger/40", icon: "border-danger/40 text-danger" },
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
    <section className={cn("rounded-xl border bg-surface p-4", styles.border)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full border",
              styles.icon,
            )}
          >
            {icon}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-text-primary">{title}</p>
            <div className="mt-1 text-sm text-text-secondary">
              {description}
            </div>
          </div>
        </div>
        {action && <div className="shrink-0 sm:self-center">{action}</div>}
      </div>
    </section>
  );
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-background px-3 py-2.5">
      <div className="flex items-center gap-2 text-text-disabled">
        {icon}
        <span className="subheadline">{label}</span>
      </div>
      <div className="mt-1 text-sm font-medium text-text-primary">{value}</div>
    </div>
  );
}

function UnavailableState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Card>
      <CardContent className="space-y-3 p-10 text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-border bg-surface text-text-secondary">
          <IconLock className="size-5" aria-hidden />
        </span>
        <p className="text-sm font-medium text-text-primary">{title}</p>
        <p className="text-xs text-text-disabled">{description}</p>
        <Link
          href="/home/pemilihan"
          className={cn(
            buttonVariants({ size: "sm", variant: "outline" }),
            "mt-1",
          )}
        >
          <IconArrowLeft className="size-4" aria-hidden />
          Kembali ke daftar pemilihan
        </Link>
      </CardContent>
    </Card>
  );
}

function CandidateCard({
  candidate,
  selected,
  canVote,
  onSelect,
}: {
  candidate: TCandidate;
  selected: boolean;
  canVote: boolean;
  onSelect: () => void;
}) {
  const details = [
    { label: "Visi", value: candidate.vision, rich: false },
    { label: "Misi", value: candidate.mission, rich: true },
    { label: "Program kerja", value: candidate.program, rich: true },
    { label: "Latar belakang", value: candidate.bio, rich: true },
  ].filter((item) =>
    item.rich ? !isRichTextEmpty(item.value) : !!item.value,
  );

  return (
    <Card
      size="sm"
      className={cn(
        "transition-colors",
        selected ? "border-text-primary" : "border-border",
      )}
    >
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-start gap-4">
          {candidate.imageKey ? (
            <Image
              src={candidateAssetUrl(candidate.imageKey)}
              alt={`Foto ${candidate.name}`}
              width={72}
              height={72}
              className="size-16 shrink-0 rounded-full border border-border object-cover"
            />
          ) : (
            <span className="flex size-16 shrink-0 items-center justify-center rounded-full border border-border bg-surface font-mono text-lg text-text-secondary">
              {(candidate.name.trim()[0] ?? "?").toUpperCase()}
            </span>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-surface font-mono text-xs text-text-secondary">
                {candidate.number}
              </span>
              <h3 className="text-lg font-semibold leading-snug text-text-primary">
                {candidate.name}
              </h3>
            </div>
            {candidate.wakilName && (
              <p className="mt-1 text-sm text-text-secondary">
                Wakil: {candidate.wakilName}
              </p>
            )}
          </div>

          {canVote && (
            <Button
              size="sm"
              variant={selected ? "default" : "outline"}
              aria-pressed={selected}
              onClick={onSelect}
              className="self-center"
            >
              {selected && <IconCheck className="size-4" aria-hidden />}
              {selected ? "Dipilih" : "Pilih calon"}
            </Button>
          )}
        </div>

        {details.length > 0 ? (
          <div className="grid items-start gap-4 border-t border-border pt-4 sm:grid-cols-2">
            {details.map((item) => (
              <div key={item.label}>
                <h4 className="subheadline">{item.label}</h4>
                {item.rich ? (
                  <RichTextContent html={item.value} className="mt-1" />
                ) : (
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-text-secondary">
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="border-t border-border pt-4 text-sm text-text-disabled">
            Belum ada visi, misi, atau program yang diunggah.
          </p>
        )}

        {candidate.proposalFileKey && (
          <div className="border-t border-border pt-3">
            <a
              href={candidateAssetUrl(candidate.proposalFileKey)}
              target="_blank"
              rel="noreferrer"
              aria-label={`Unduh proposal ${candidate.name}`}
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              <IconDownload className="size-4" aria-hidden />
              Unduh proposal
            </a>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ResultsSection({
  results,
  slug,
}: {
  results: TElectionResult;
  slug: string;
}) {
  const winner = results.tallies.find(
    (tally) => tally.candidateId === results.winnerId,
  );
  const final =
    results.status === "CLOSED" ||
    results.status === "PUBLISHED" ||
    results.status === "ARCHIVED";

  const headline = !results.totalVotes
    ? "Belum ada suara masuk"
    : winner
      ? final
        ? `${winner.name} memenangkan pemilihan`
        : `${winner.name} sementara unggul`
      : results.isTie
        ? "Hasil seri"
        : "Belum ada pemenang";

  const description = !results.totalVotes
    ? "Hasil akan tampil setelah pemilih mulai memberikan suara."
    : winner
      ? `${winner.votes} suara (${formatVotePercent(winner.percent)} dari ${results.totalVotes} suara sah).`
      : results.isTie
        ? "Dua calon atau lebih memperoleh suara tertinggi yang sama. Tidak ada pemenang otomatis."
        : `Tidak ada calon yang melewati 50% suara sah dari ${results.totalVotes} suara.`;

  return (
    <Card>
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>Hasil pemilihan</CardTitle>
          <Badge variant="outline" className="border-info/40 text-info">
            <IconChartBar className="size-3" aria-hidden />
            {final ? "Hasil akhir" : "Hasil sementara"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-1">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-surface px-3 py-2">
            <p className="subheadline">Total suara</p>
            <p className="mt-1 font-mono text-xl font-semibold text-text-primary">
              {results.totalVotes}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface px-3 py-2">
            <p className="subheadline">Pemilih</p>
            <p className="mt-1 font-mono text-xl font-semibold text-text-primary">
              {results.eligibleCount}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface px-3 py-2">
            <p className="subheadline">Turnout</p>
            <p className="mt-1 font-mono text-xl font-semibold text-text-primary">
              {formatVotePercent(results.turnout)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface p-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-text-secondary">
            {winner ? (
              <IconTrophy className="size-5" aria-hidden />
            ) : results.isTie ? (
              <IconAlertTriangle className="size-5" aria-hidden />
            ) : (
              <IconChartBar className="size-5" aria-hidden />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-text-primary">
              {headline}
            </p>
            <p className="text-sm text-text-secondary">{description}</p>
          </div>
        </div>

        <div className="space-y-4">
          {results.tallies.map((tally) => {
            const isWinner = results.winnerId === tally.candidateId;
            return (
              <div key={tally.candidateId} className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-surface font-mono text-xs text-text-secondary">
                    {tally.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-text-primary">
                      <span className="truncate">{tally.name}</span>
                      {isWinner && (
                        <Badge
                          variant="outline"
                          className="border-success/40 text-success"
                        >
                          <IconTrophy className="size-3" aria-hidden />
                          Pemenang
                        </Badge>
                      )}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm font-semibold text-text-primary">
                      {tally.votes}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {formatVotePercent(tally.percent)}
                    </p>
                  </div>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      isWinner ? "bg-success" : "bg-text-disabled",
                    )}
                    style={{ width: formatVotePercent(tally.percent) }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {results.quorumMet === false && (
          <div className="flex items-center gap-2 rounded-lg border border-warning/40 bg-surface px-3 py-2 text-xs text-warning">
            <IconAlertTriangle className="size-4 shrink-0" aria-hidden />
            <span>
              Quorum {results.quorumPercent}% belum tercapai. Turnout saat ini{" "}
              {formatVotePercent(results.turnout)}.
            </span>
          </div>
        )}

        <Link
          href={`/home/pemilihan/${slug}/hasil`}
          className={cn(
            buttonVariants({ size: "sm", variant: "outline" }),
            "w-fit",
          )}
        >
          <IconChartBar className="size-4" aria-hidden />
          Buka halaman hasil
        </Link>
      </CardContent>
    </Card>
  );
}

const PemilihanDetailPage = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const router = useRouter();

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
  const castVote = useCastVote();

  const [selected, setSelected] = useState<string | null>(null);
  const [scannedQrToken, setScannedQrToken] = useState<string | null>(null);
  const [scannerOpen, setScannerOpen] = useState(false);

  if (isLoading) {
    return (
      <HomeLayoutComponent>
        <div className="space-y-4">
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
        <div className="space-y-4">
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
        <div className="space-y-4">
          <Link
            href="/home/pemilihan"
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            <IconArrowLeft className="size-4" aria-hidden />
            Kembali ke daftar pemilihan
          </Link>
          <UnavailableState
            title="Pemilihan tidak tersedia"
            description="Pemilihan ini belum dibuka untuk anggota atau tidak ditemukan."
          />
        </div>
      </HomeLayoutComponent>
    );
  }

  const candidates = election.candidates;
  const candidateCount = election._count?.candidates ?? candidates.length;
  const status = STATUS_META[election.status] ?? {
    label: election.status,
    icon: IconFileText,
    className: "border-border text-text-secondary",
  };
  const StatusIcon = status.icon;
  const showResults = !!results?.published;
  const resultsAdminOnly = election.resultVisibility === "ADMIN_ONLY";
  const canVote = !!myState?.canVote && candidates.length > 0;
  const requireQrScan = Boolean(election.requireQrScan || myState?.requireQrScan);
  const votingUnlocked = canVote && (!requireQrScan || !!scannedQrToken);
  const selectedCandidate = candidates.find((c) => c.id === selected);
  const closeAt = formatMemberElectionDateTime(election.closeAt);
  const openAt = formatMemberElectionDateTime(election.openAt);
  const closedAt = formatMemberElectionDateTime(election.closedAt);

  const scheduleValue =
    election.status === "SCHEDULED"
      ? [openAt && `Mulai ${openAt}`, closeAt && `Tutup ${closeAt}`]
          .filter(Boolean)
          .join(" · ")
      : election.status === "OPEN"
        ? closeAt
          ? `Tutup ${closeAt}`
          : "Tanpa batas waktu"
        : closedAt
          ? `Ditutup ${closedAt}`
          : closeAt
            ? `Jadwal tutup ${closeAt}`
            : "Selesai";

  const handleVote = async () => {
    if (!selected) return;
    try {
      const result = await castVote.mutateAsync({
        electionId: election.id,
        candidateId: selected,
        qrToken: scannedQrToken ?? undefined,
      });
      if (result.success) {
        router.push(`/home/pemilihan/${slug}/terima-kasih`);
      } else if (result.error?.toLowerCase().includes("qr")) {
        // Token QR kedaluwarsa / tidak valid — buka kembali mode scan.
        setScannedQrToken(null);
      }
    } catch {
      // Notifikasi error sudah ditangani oleh useCastVote.
    }
  };

  const handleQrScanned = (token: string) => {
    setScannedQrToken(token);
    setScannerOpen(false);
    toast.success("QR terverifikasi! Silakan pilih calon ketua.");
    const heading = document.getElementById("calon-heading");
    heading?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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
              <Button size="sm" variant="outline" disabled>
                <IconLock className="size-4" aria-hidden />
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

    if (canVote && requireQrScan && !scannedQrToken) {
      return (
        <StatePanel
          tone="info"
          icon={<IconQrcode className="size-5" aria-hidden />}
          title="Scan QR di panggung untuk mulai memilih"
          description="Hak pilih kamu sudah terverifikasi. Saat giliranmu di panggung, tekan tombol Scan QR Pemilu lalu arahkan kamera ke layar QR KPU."
          action={
            <Button size="sm" onClick={() => setScannerOpen(true)}>
              <IconQrcode className="size-4" aria-hidden />
              Scan QR Pemilu
            </Button>
          }
        />
      );
    }

    if (canVote) {
      return (
        <StatePanel
          tone="success"
          icon={<IconChecklist className="size-5" aria-hidden />}
          title={
            requireQrScan
              ? "QR terverifikasi — silakan pilih calon"
              : "Voting sedang dibuka"
          }
          description={
            requireQrScan
              ? "Pilih satu calon di bawah lalu tekan Kirim suara. Suara bersifat rahasia dan tidak bisa diubah."
              : closeAt
                ? `Pilih satu calon di bawah sebelum ${closeAt}. Suara tidak bisa diubah setelah dikirim.`
                : "Pilih satu calon di bawah. Suara tidak bisa diubah setelah dikirim."
          }
          action={
            requireQrScan ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setScannerOpen(true)}
              >
                <IconQrcode className="size-4" aria-hidden />
                Scan ulang
              </Button>
            ) : undefined
          }
        />
      );
    }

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
      <div className="space-y-6">
        <Link
          href="/home/pemilihan"
          className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
        >
          <IconArrowLeft className="size-4" aria-hidden />
          Kembali ke daftar pemilihan
        </Link>

        <section className="rounded-xl border border-border bg-surface p-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className={
                  resultsAdminOnly && election.status === "PUBLISHED"
                    ? "border-border text-text-secondary"
                    : status.className
                }
              >
                <StatusIcon className="size-3" aria-hidden />
                {resultsAdminOnly && election.status === "PUBLISHED"
                  ? "Selesai"
                  : status.label}
              </Badge>
              {election.period && (
                <Badge variant="secondary">{election.period}</Badge>
              )}
              {showResults && (
                <Badge variant="outline" className="border-info/40 text-info">
                  <IconChartBar className="size-3" aria-hidden />
                  Hasil tersedia
                </Badge>
              )}
            </div>

            <div>
              <h1 className="title-satu">{election.title}</h1>
              {election.description && (
                <p className="body mt-2 max-w-3xl">{election.description}</p>
              )}
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <MetaItem
              icon={<IconCalendarEvent className="size-4" aria-hidden />}
              label="Jadwal"
              value={scheduleValue}
            />
            <MetaItem
              icon={<IconUsers className="size-4" aria-hidden />}
              label="Pemilih"
              value={SCOPE_LABEL[election.voterScope] ?? election.voterScope}
            />
            <MetaItem
              icon={<IconUserCheck className="size-4" aria-hidden />}
              label="Calon"
              value={`${candidateCount} calon`}
            />
          </div>
        </section>

        {voteState}

        {votingUnlocked && (
          <div className="sticky top-4 z-30 rounded-xl border border-border bg-surface p-3 md:top-20">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0" aria-live="polite">
                <p className="subheadline">Pilihan kamu</p>
                <p className="mt-1 text-sm font-medium text-text-primary">
                  {selectedCandidate
                    ? `No. ${selectedCandidate.number} ${selectedCandidate.name}`
                    : "Belum ada calon dipilih"}
                </p>
                <p className="footnote mt-0.5">
                  Pilih satu calon, lalu kirim suara. Pilihan tidak bisa diubah.
                </p>
              </div>

              <ConfirmStatusDialog
                title="Kirim suara sekarang?"
                description={
                  selectedCandidate
                    ? `Kamu memilih No. ${selectedCandidate.number} ${selectedCandidate.name}. Suara tidak bisa diubah setelah dikirim.`
                    : "Pilih satu calon terlebih dahulu."
                }
                triggerLabel={
                  castVote.isPending ? "Mengirim..." : "Kirim suara"
                }
                triggerIcon={<IconSend className="size-4" aria-hidden />}
                confirmLabel="Ya, kirim suara"
                isPending={castVote.isPending}
                disabled={!selected}
                onConfirm={handleVote}
              />
            </div>
          </div>
        )}

        {candidates.length > 0 && (
          <section className="space-y-4" aria-labelledby="calon-heading">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 id="calon-heading" className="title-tiga">
                  Calon ketua
                </h2>
                <p className="footnote mt-1">
                  {candidateCount} calon terdaftar pada pemilihan ini.
                </p>
              </div>
              {votingUnlocked && (
                <p className="footnote">
                  Pilih satu calon, lalu tekan Kirim suara.
                </p>
              )}
            </div>

            <div className="grid gap-4">
              {candidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  selected={selected === candidate.id}
                  canVote={votingUnlocked}
                  onSelect={() => setSelected(candidate.id)}
                />
              ))}
            </div>
          </section>
        )}

        {showResults && results && (
          <ResultsSection results={results} slug={slug} />
        )}

        {requireQrScan && canVote && (
          <ElectionQrScanner
            open={scannerOpen}
            electionId={election.id}
            onClose={() => setScannerOpen(false)}
            onScanned={handleQrScanned}
          />
        )}
      </div>
    </HomeLayoutComponent>
  );
};

export default PemilihanDetailPage;
