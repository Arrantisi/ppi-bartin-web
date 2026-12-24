"use client";

import { AdminElectionSkeleton } from "@/components/skeletons/admin-election-skeleton";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";

import {
  useElectionAdminBasePath,
  useElectionBySlug,
  useElectionResults,
  usePublishResults,
} from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  IconAlertTriangle,
  IconArrowLeft,
  IconChartBar,
  IconCheck,
  IconClock,
  IconDownload,
  IconEye,
  IconPercentage,
  IconTrophy,
  IconUsers,
} from "@tabler/icons-react";
import {
  candidateAssetUrl,
  electionStatusClass,
  electionStatusLabel,
  formatElectionDateTime,
  formatVotePercent,
  resultVisibilityLabel,
  voterScopeLabel,
  winnerRuleLabel,
} from "@/utils/pemilihan-ketua";
import { ConfirmStatusDialog } from "./confirm-status-dialog";

function StatCell({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-landing-surface/75 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-medium tracking-[0.1em] text-landing-cream-muted uppercase">
          {label}
        </p>
        <span className="text-landing-lamp-glow">{icon}</span>
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-landing-fg">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-landing-cream-muted">{hint}</p>}
    </div>
  );
}

function InfoRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 py-2">
      <span className="mt-0.5 text-landing-lamp-glow">{icon}</span>
      <div className="min-w-0">
        <p className="font-mono text-[11px] font-medium tracking-[0.1em] text-landing-cream-muted uppercase">
          {label}
        </p>
        <div className="mt-0.5 text-sm text-landing-fg">{value}</div>
      </div>
    </div>
  );
}

const AdminElectionResults = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const basePath = useElectionAdminBasePath();
  const { data: election, isLoading } = useElectionBySlug(slug);
  const electionId = election?.id ?? "";
  const { data: results } = useElectionResults(electionId);
  const publish = usePublishResults();

  const downloadCsv = () => {
    if (!results) return;
    const rows = [
      ["Kandidat", "Nomor", "Suara", "Persen"],
      ...results.tallies.map((t) => [
        t.name,
        String(t.number),
        String(t.votes),
        formatVotePercent(t.percent),
      ]),
      ["TOTAL", "", String(results.totalVotes), "100%"],
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hasil-${results.slug}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV diunduh");
  };

  if (isLoading) {
    return (
      <AdminManagementShell title="Hasil" description="Memuat data hasil...">
        <AdminElectionSkeleton label="Hasil pemilihan" />
      </AdminManagementShell>
    );
  }

  if (!election) {
    return (
      <AdminManagementShell
        title="Hasil"
        description="Pemilihan tidak ditemukan."
      >
        <Link
          href={basePath}
          className="inline-flex items-center gap-1.5 text-sm text-landing-cream-muted transition-colors hover:text-landing-fg"
        >
          <IconArrowLeft className="size-4" aria-hidden />
          Kembali ke daftar pemilihan
        </Link>
      </AdminManagementShell>
    );
  }

  const totalVotes = results?.totalVotes ?? 0;
  const eligibleCount = results?.eligibleCount ?? election.eligibleCount ?? 0;
  const turnout = results?.turnout ?? 0;
  const receipts = election._count?.receipts ?? 0;
  const reconciled = totalVotes === receipts;
  const winner = results?.winnerId
    ? results.tallies.find((t) => t.candidateId === results.winnerId)
    : undefined;
  const resultIsFinal =
    election.status === "CLOSED" ||
    election.status === "PUBLISHED" ||
    election.status === "ARCHIVED";
  const canPublish = election.status === "CLOSED";
  const published =
    election.status === "PUBLISHED" || election.status === "ARCHIVED";
  const visibleToMembers =
    election.resultVisibility !== "ADMIN_ONLY" &&
    (published ||
      (election.resultVisibility === "LIVE" &&
        (election.status === "OPEN" || election.status === "CLOSED")) ||
      (election.resultVisibility === "AFTER_CLOSE" &&
        election.status === "CLOSED"));
  const quorumValue =
    results?.quorumPercent == null
      ? "—"
      : results.quorumMet
        ? "Tercapai"
        : "Belum";
  const quorumHint =
    results?.quorumPercent == null
      ? "Tanpa quorum"
      : `Target ${results.quorumPercent}% · turnout ${formatVotePercent(turnout)}`;

  const bannerTone =
    !results || totalVotes === 0
      ? { border: "border-landing-border", icon: "text-landing-cream-muted" }
      : winner
        ? {
            border: "border-success/40",
            icon: "text-success",
          }
        : results.isTie
          ? {
              border: "border-warning/40",
              icon: "text-warning",
            }
          : {
              border: "border-landing-border",
              icon: "text-landing-cream-muted",
            };

  const bannerTitle =
    totalVotes === 0
      ? "Belum ada suara masuk"
      : winner
        ? resultIsFinal
          ? `${winner.name} memenangkan pemilihan`
          : `${winner.name} sementara unggul`
        : results?.isTie
          ? "Hasil seri"
          : "Belum ada pemenang";

  const bannerDescription =
    totalVotes === 0
      ? "Hasil akan tampil setelah pemilih mulai memberikan suara."
      : winner
        ? `${winner.votes} suara (${formatVotePercent(winner.percent)} dari ${totalVotes} suara sah).`
        : results?.isTie
          ? "Dua calon atau lebih memperoleh suara tertinggi yang sama. Tidak ada pemenang otomatis."
          : `Tidak ada calon yang melewati 50% suara sah dari ${totalVotes} suara.`;

  return (
    <AdminManagementShell
      title={`Hasil: ${election.title}`}
      description="Rekapitulasi suara, integritas data, dan publikasi hasil."
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`${basePath}/${slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-landing-cream-muted transition-colors hover:text-landing-fg"
          >
            <IconArrowLeft className="size-4" aria-hidden />
            Kembali ke detail
          </Link>
          <span className="text-landing-cream-muted/50">/</span>
          <Badge
            variant="outline"
            className={cn("capitalize", electionStatusClass[election.status])}
          >
            {electionStatusLabel[election.status] ?? election.status}
          </Badge>
          {election.period && (
            <Badge
              variant="outline"
              className="border-landing-border bg-landing-bg/65 text-landing-fg-soft"
            >
              {election.period}
            </Badge>
          )}
          {visibleToMembers && (
            <Badge variant="outline" className="border-info/40 text-info">
              <IconEye className="size-3" />
              Terlihat oleh anggota
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-landing-border bg-landing-border lg:grid-cols-4">
          <StatCell
            label="Total suara"
            value={totalVotes}
            hint="Suara sah masuk"
            icon={<IconChartBar className="size-4" />}
          />
          <StatCell
            label="Pemilih"
            value={eligibleCount}
            hint={voterScopeLabel[election.voterScope] ?? election.voterScope}
            icon={<IconUsers className="size-4" />}
          />
          <StatCell
            label="Turnout"
            value={results ? formatVotePercent(turnout) : "—"}
            hint={`${totalVotes} dari ${eligibleCount} pemilih`}
            icon={<IconPercentage className="size-4" />}
          />
          <StatCell
            label="Quorum"
            value={quorumValue}
            hint={quorumHint}
            icon={<IconCheck className="size-4" />}
          />
        </div>

        <Card
          className={cn(
            "rounded-2xl border bg-landing-surface/75 shadow-none",
            bannerTone.border,
          )}
        >
          <CardContent className="flex flex-wrap items-center gap-4 p-5">
            <span className={cn("shrink-0", bannerTone.icon)}>
              {winner ? (
                <IconTrophy className="size-6" aria-hidden />
              ) : results?.isTie ? (
                <IconAlertTriangle className="size-6" aria-hidden />
              ) : (
                <IconChartBar className="size-6" aria-hidden />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-landing-cream-muted uppercase">
                {resultIsFinal ? "Hasil akhir" : "Hasil sementara"}
              </p>
              <p className="font-display text-lg font-medium text-landing-fg">
                {bannerTitle}
              </p>
              <p className="text-sm text-landing-cream-muted">
                {bannerDescription}
              </p>
            </div>
            {published ? (
              <Badge variant="outline" className="border-info/40 text-info">
                Dipublikasikan
              </Badge>
            ) : (
              <Badge
                variant="outline"
                className="border-warning/40 text-warning"
              >
                Belum dipublikasikan
              </Badge>
            )}
          </CardContent>
        </Card>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="rounded-2xl border border-landing-border bg-landing-surface/75 shadow-none lg:col-span-2">
            <CardHeader className="border-b border-landing-border pb-3">
              <CardTitle className="font-display text-lg font-medium text-landing-fg">
                Perolehan suara
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!results ? (
                <p className="text-sm text-landing-cream-muted">
                  Memuat rekapitulasi...
                </p>
              ) : results.tallies.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-landing-border bg-landing-bg/50 p-8 text-center">
                  <p className="text-sm font-medium text-landing-fg">
                    Belum ada calon
                  </p>
                  <p className="mt-1 text-xs text-landing-cream-muted">
                    Tambahkan calon di halaman detail sebelum voting dibuka.
                  </p>
                  <Link
                    href={`${basePath}/${slug}`}
                    className={cn(
                      buttonVariants({ size: "sm", variant: "outline" }),
                      "mt-3 rounded-full border-landing-border bg-landing-bg/70 text-landing-fg",
                    )}
                  >
                    Kembali ke detail
                  </Link>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {results.tallies.map((t) => {
                      const isWinner = results.winnerId === t.candidateId;
                      return (
                        <div key={t.candidateId} className="space-y-2">
                          <div className="flex items-center gap-3">
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-landing-border bg-landing-bg/70 font-mono text-sm text-landing-cream-muted">
                              {t.number}
                            </span>
                            {t.imageKey ? (
                              <Image
                                src={candidateAssetUrl(t.imageKey)}
                                alt=""
                                width={40}
                                height={40}
                                className="size-10 shrink-0 rounded-full border border-landing-border object-cover"
                              />
                            ) : (
                              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-landing-border bg-landing-bg/70 font-mono text-sm text-landing-cream-muted">
                                {(t.name.trim()[0] ?? "?").toUpperCase()}
                              </span>
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-landing-fg">
                                <span className="truncate">{t.name}</span>
                                {isWinner && (
                                  <Badge
                                    variant="outline"
                                    className="border-success/40 text-success"
                                  >
                                    <IconTrophy className="size-3" />
                                    Pemenang
                                  </Badge>
                                )}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-mono text-sm font-semibold tabular-nums text-landing-fg">
                                {t.votes}
                              </p>
                              <p className="font-mono text-xs tabular-nums text-landing-cream-muted">
                                {formatVotePercent(t.percent)}
                              </p>
                            </div>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full border border-landing-border bg-landing-bg">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all",
                                isWinner ? "bg-success" : "bg-landing-burgundy",
                              )}
                              style={{ width: formatVotePercent(t.percent) }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div
                    className={cn(
                      "flex flex-wrap items-center gap-2 rounded-xl border px-3 py-2 text-xs",
                      reconciled
                        ? "border-landing-border bg-landing-bg/60 text-landing-cream-muted"
                        : "border-warning/40 bg-landing-bg/60 text-warning",
                    )}
                  >
                    {reconciled ? (
                      <IconCheck className="size-4" aria-hidden />
                    ) : (
                      <IconAlertTriangle className="size-4" aria-hidden />
                    )}
                    <span>
                      Rekonsiliasi: {totalVotes} suara tercatat dan {receipts}{" "}
                      bukti pemilih{reconciled ? " cocok" : " tidak cocok"}.
                    </span>
                  </div>

                  <p className="text-xs text-landing-cream-muted">
                    Persentase dihitung dari total suara sah, bukan dari jumlah
                    pemilih.
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card className="rounded-2xl border border-landing-border bg-landing-surface/75 shadow-none">
              <CardHeader className="border-b border-landing-border pb-3">
                <CardTitle className="font-display text-lg font-medium text-landing-fg">
                  Aksi
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {canPublish ? (
                  <ConfirmStatusDialog
                    title="Publikasikan hasil pemilihan?"
                    description={
                      "Memublikasikan hasil memindahkan status pemilihan ke Dipublikasikan dan mengirim notifikasi ke semua anggota. Status tidak bisa dikembalikan ke Ditutup. Pastikan rekapitulasi sudah benar."
                    }
                    triggerLabel="Publikasikan hasil"
                    triggerVariant="default"
                    triggerClassName="w-full rounded-full border-landing-burgundy bg-landing-burgundy text-landing-cream hover:bg-landing-burgundy-hover"
                    confirmLabel="Ya, publikasikan"
                    isPending={publish.isPending}
                    onConfirm={() => publish.mutate(electionId)}
                  />
                ) : published ? (
                  <div className="rounded-xl border border-landing-border bg-landing-bg/60 px-3 py-2 text-sm text-landing-cream-muted">
                    Hasil sudah dipublikasikan
                    {election.resultPublishedAt
                      ? ` pada ${formatElectionDateTime(election.resultPublishedAt)}.`
                      : "."}
                  </div>
                ) : (
                  <p className="text-sm text-landing-cream-muted">
                    Tutup voting terlebih dahulu untuk mempublikasikan hasil.
                  </p>
                )}

                <Button
                  variant="outline"
                  onClick={downloadCsv}
                  disabled={!results || totalVotes === 0}
                  className="rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25"
                >
                  <IconDownload className="size-4" />
                  Export CSV
                </Button>

                {published && (
                  <Link
                    href={`/home/pemilihan/${slug}/hasil`}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "w-full rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25",
                    )}
                  >
                    <IconEye className="size-4" />
                    Lihat halaman hasil
                  </Link>
                )}

                <p className="text-xs text-landing-cream-muted">
                  Publikasi mengirim notifikasi ke semua anggota dan mengunci
                  status pemilihan menjadi Dipublikasikan.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-landing-border bg-landing-surface/75 shadow-none">
              <CardHeader className="border-b border-landing-border pb-3">
                <CardTitle className="font-display text-lg font-medium text-landing-fg">
                  Aturan & status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-0.5">
                <InfoRow
                  label="Status"
                  value={electionStatusLabel[election.status] ?? election.status}
                  icon={<IconClock className="size-4" />}
                />
                <InfoRow
                  label="Aturan menang"
                  value={winnerRuleLabel[election.winnerRule] ?? election.winnerRule}
                  icon={<IconTrophy className="size-4" />}
                />
                <InfoRow
                  label="Quorum"
                  value={
                    election.quorumPercent == null
                      ? "Tanpa quorum"
                      : `${election.quorumPercent}% turnout`
                  }
                  icon={<IconPercentage className="size-4" />}
                />
                <InfoRow
                  label="Visibilitas hasil"
                  value={
                    resultVisibilityLabel[election.resultVisibility] ??
                    election.resultVisibility
                  }
                  icon={<IconEye className="size-4" />}
                />
                <InfoRow
                  label="Voting ditutup"
                  value={formatElectionDateTime(election.closedAt)}
                  icon={<IconClock className="size-4" />}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminManagementShell>
  );
};

export default AdminElectionResults;
