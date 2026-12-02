"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";

import {
  useElectionBySlug,
  useElectionResults,
  usePublishResults,
} from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconArrowLeft, IconDownload } from "@tabler/icons-react";

const statusLabel: Record<string, string> = {
  DRAFT: "Draft",
  SCHEDULED: "Terjadwal",
  OPEN: "Dibuka",
  CLOSED: "Ditutup",
  PUBLISHED: "Dipublikasikan",
  ARCHIVED: "Arsip",
};

const AdminElectionResults = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const { data: election } = useElectionBySlug(slug);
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
        (t.percent * 100).toFixed(2) + "%",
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

  if (!election) {
    return (
      <AdminManagementShell title="Hasil" description="Memuat...">
        <p className="text-text-secondary">Memuat...</p>
      </AdminManagementShell>
    );
  }

  return (
    <AdminManagementShell
      title={`Hasil: ${election.title}`}
      description="Rekapitulasi suara dan publikasi hasil pemilihan."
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
          <span className="text-sm text-text-secondary">
            {statusLabel[election.status] ?? election.status}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={downloadCsv}
            disabled={!results}
          >
            <IconDownload className="size-4" />
            Export CSV
          </Button>
          {election.status === "CLOSED" && (
            <Button size="sm" onClick={() => publish.mutate(electionId)}>
              Publikasikan Hasil
            </Button>
          )}
        </div>

        {!results && <p className="text-text-secondary">Memuat...</p>}

        {results && (
          <Card>
            <CardHeader>
              <CardTitle>Rekapitulasi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-text-secondary">
                Status: {statusLabel[election.status] ?? election.status} ·
                Total suara: {results.totalVotes} · Pemilih:{" "}
                {results.eligibleCount} · Turnout:{" "}
                {(results.turnout * 100).toFixed(1)}%
              </p>
              {results.quorumMet === false && (
                <p className="text-xs text-destructive">Quorum tidak tercapai.</p>
              )}
              {results.isTie && (
                <p className="text-sm text-warning">Hasil seri.</p>
              )}
              {results.winnerId && (
                <p className="text-sm font-medium">
                  Pemenang:{" "}
                  {
                    results.tallies.find((t) => t.candidateId === results.winnerId)
                      ?.name
                  }
                </p>
              )}
              <div className="space-y-2">
                {results.tallies.map((t) => (
                  <div
                    key={t.candidateId}
                    className="flex items-center justify-between text-sm"
                  >
                    <span>
                      {t.number}. {t.name}
                    </span>
                    <span>
                      {t.votes} ({(t.percent * 100).toFixed(1)}%)
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-text-secondary">
                Rekonsiliasi: {results.totalVotes} suara (Vote) harus sama dengan
                jumlah VoteReceipt.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminManagementShell>
  );
};

export default AdminElectionResults;
