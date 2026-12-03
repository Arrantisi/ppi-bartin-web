"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { toast } from "sonner";

import {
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
import { ConfirmStatusDialog } from "./confirm-status-dialog";

const statusLabel: Record<string, string> = {
  DRAFT: "Draft",
  SCHEDULED: "Terjadwal",
  OPEN: "Dibuka",
  CLOSED: "Ditutup",
  PUBLISHED: "Dipublikasikan",
  ARCHIVED: "Arsip",
};

const statusClass: Record<string, string> = {
  DRAFT: "border-warning/40 text-warning",
  SCHEDULED: "border-info/40 text-info",
  OPEN: "border-success/40 text-success",
  CLOSED: "border-border text-text-secondary",
  PUBLISHED: "border-info/40 text-info",
  ARCHIVED: "border-border text-text-disabled",
};

const scopeLabel: Record<string, string> = {
  MEMBERS: "Semua member aktif",
  PENGURUS: "Pengurus & admin",
  CUSTOM: "Daftar pemilih kustom",
};

const ruleLabel: Record<string, string> = {
  PLURALITY: "Suara terbanyak (plurality)",
  ABSOLUTE_MAJORITY: "Mayoritas absolut (>50%)",
};

const visibilityLabel: Record<string, string> = {
  AFTER_CLOSE: "Setelah voting ditutup",
  ADMIN_ONLY: "Hanya admin",
  LIVE: "Live selama voting",
};

const formatDate = (date?: Date | string | null) =>
  date
    ? format(new Date(date), "d MMM yyyy · HH:mm", { locale: idLocale })
    : "-";

const percent = (value: number) => `${(value * 100).toFixed(1)}%`;

function StatCard({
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
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium tracking-wide text-text-secondary uppercase">
          {label}
        </p>
        <span className="text-accent">{icon}</span>
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold text-text-primary">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-text-secondary">{hint}</p>}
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
      <span className="mt-0.5 text-text-disabled">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-medium tracking-wide text-text-secondary uppercase">
          {label}
        </p>
        <div className="text-sm text-text-primary">{value}</div>
      </div>
    </div>
  );
}

const AdminElectionResults = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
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
        percent(t.percent),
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
        <p className="text-text-secondary">Memuat...</p>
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
          href="/dashboard/pemilihan"
          className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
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
      : `Target ${results.quorumPercent}% · turnout ${percent(turnout)}`;

  const bannerTone =
    !results || totalVotes === 0
      ? { border: "border-border", icon: "border-border text-text-secondary" }
      : winner
        ? {
            border: "border-success/40",
            icon: "border-success/40 text-success",
          }
        : results.isTie
          ? {
              border: "border-warning/40",
              icon: "border-warning/40 text-warning",
            }
          : {
              border: "border-border",
              icon: "border-border text-text-secondary",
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
        ? `${winner.votes} suara (${percent(winner.percent)} dari ${totalVotes} suara sah).`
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
            href={`/dashboard/pemilihan/${slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            <IconArrowLeft className="size-4" aria-hidden />
            Kembali ke detail
          </Link>
          <span className="text-text-disabled">/</span>
          <Badge
            variant="outline"
            className={cn("capitalize", statusClass[election.status])}
          >
            {statusLabel[election.status] ?? election.status}
          </Badge>
          {election.period && (
            <Badge variant="secondary">{election.period}</Badge>
          )}
          {visibleToMembers && (
            <Badge variant="outline" className="border-info/40 text-info">
              <IconEye className="size-3" />
              Terlihat oleh anggota
            </Badge>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total suara"
            value={totalVotes}
            hint="Suara sah masuk"
            icon={<IconChartBar className="size-4" />}
          />
          <StatCard
            label="Pemilih"
            value={eligibleCount}
            hint={scopeLabel[election.voterScope] ?? election.voterScope}
            icon={<IconUsers className="size-4" />}
          />
          <StatCard
            label="Turnout"
            value={results ? percent(turnout) : "—"}
            hint={`${totalVotes} dari ${eligibleCount} pemilih`}
            icon={<IconPercentage className="size-4" />}
          />
          <StatCard
            label="Quorum"
            value={quorumValue}
            hint={quorumHint}
            icon={<IconCheck className="size-4" />}
          />
        </div>

        <Card className={cn("border", bannerTone.border)}>
          <CardContent className="flex flex-wrap items-center gap-4 p-5">
            <span
              className={cn(
                "flex size-12 shrink-0 items-center justify-center rounded-full border",
                bannerTone.icon,
              )}
            >
              {winner ? (
                <IconTrophy className="size-5" aria-hidden />
              ) : results?.isTie ? (
                <IconAlertTriangle className="size-5" aria-hidden />
              ) : (
                <IconChartBar className="size-5" aria-hidden />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium tracking-wide text-text-secondary uppercase">
                {resultIsFinal ? "Hasil akhir" : "Hasil sementara"}
              </p>
              <p className="text-lg font-semibold text-text-primary">
                {bannerTitle}
              </p>
              <p className="text-sm text-text-secondary">{bannerDescription}</p>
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
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Perolehan suara</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!results ? (
                <p className="text-sm text-text-secondary">
                  Memuat rekapitulasi...
                </p>
              ) : results.tallies.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border p-8 text-center">
                  <p className="text-sm font-medium text-text-secondary">
                    Belum ada calon
                  </p>
                  <p className="mt-1 text-xs text-text-disabled">
                    Tambahkan calon di halaman detail sebelum voting dibuka.
                  </p>
                  <Link
                    href={`/dashboard/pemilihan/${slug}`}
                    className={cn(
                      buttonVariants({ size: "sm", variant: "outline" }),
                      "mt-3",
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
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface font-mono text-sm text-text-secondary">
                              {t.number}
                            </span>
                            {t.imageKey ? (
                              <Image
                                src={
                                  t.imageKey.startsWith("http")
                                    ? t.imageKey
                                    : `https://utfs.io/f/${t.imageKey}`
                                }
                                alt=""
                                width={40}
                                height={40}
                                className="size-10 shrink-0 rounded-full object-cover"
                              />
                            ) : (
                              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card font-mono text-sm text-text-secondary">
                                {(t.name.trim()[0] ?? "?").toUpperCase()}
                              </span>
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-text-primary">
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
                              <p className="font-mono text-sm font-semibold text-text-primary">
                                {t.votes}
                              </p>
                              <p className="text-xs text-text-secondary">
                                {percent(t.percent)}
                              </p>
                            </div>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-muted">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all",
                                isWinner ? "bg-success" : "bg-text-disabled",
                              )}
                              style={{ width: percent(t.percent) }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div
                    className={cn(
                      "flex flex-wrap items-center gap-2 rounded-lg border px-3 py-2 text-xs",
                      reconciled
                        ? "border-border bg-surface text-text-secondary"
                        : "border-warning/40 bg-surface text-warning",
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

                  <p className="text-xs text-text-secondary">
                    Persentase dihitung dari total suara sah, bukan dari jumlah
                    pemilih.
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Aksi</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {canPublish ? (
                  <ConfirmStatusDialog
                    title="Publikasikan hasil pemilihan?"
                    description={
                      "Memublikasikan hasil memindahkan status pemilihan ke Dipublikasikan dan mengirim notifikasi ke semua anggota. Status tidak bisa dikembalikan ke Ditutup. Pastikan rekapitulasi sudah benar."
                    }
                    triggerLabel="Publikasikan hasil"
                    confirmLabel="Ya, publikasikan"
                    isPending={publish.isPending}
                    onConfirm={() => publish.mutate(electionId)}
                  />
                ) : published ? (
                  <div className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-secondary">
                    Hasil sudah dipublikasikan
                    {election.resultPublishedAt
                      ? ` pada ${formatDate(election.resultPublishedAt)}.`
                      : "."}
                  </div>
                ) : (
                  <p className="text-sm text-text-secondary">
                    Tutup voting terlebih dahulu untuk mempublikasikan hasil.
                  </p>
                )}

                <Button
                  variant="outline"
                  onClick={downloadCsv}
                  disabled={!results || totalVotes === 0}
                >
                  <IconDownload className="size-4" />
                  Export CSV
                </Button>

                {published && (
                  <Link
                    href={`/home/pemilihan/${slug}/hasil`}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "w-full",
                    )}
                  >
                    <IconEye className="size-4" />
                    Lihat halaman hasil
                  </Link>
                )}

                <p className="text-xs text-text-secondary">
                  Publikasi mengirim notifikasi ke semua anggota dan mengunci
                  status pemilihan menjadi Dipublikasikan.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Aturan & status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-0.5">
                <InfoRow
                  label="Status"
                  value={statusLabel[election.status] ?? election.status}
                  icon={<IconClock className="size-4" />}
                />
                <InfoRow
                  label="Aturan menang"
                  value={ruleLabel[election.winnerRule] ?? election.winnerRule}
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
                    visibilityLabel[election.resultVisibility] ??
                    election.resultVisibility
                  }
                  icon={<IconEye className="size-4" />}
                />
                <InfoRow
                  label="Voting ditutup"
                  value={formatDate(election.closedAt)}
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
