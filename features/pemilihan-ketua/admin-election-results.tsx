"use client";

import { useParams } from "next/navigation";
import { useElectionById, useElectionResults, usePublishResults } from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { toast } from "sonner";

const AdminElectionResults = () => {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const { data: election } = useElectionById(id);
  const { data: results } = useElectionResults(id);
  const publish = usePublishResults();

  const downloadCsv = () => {
    if (!results) return;
    const rows = [
      ["Kandidat", "Nomor", "Suara", "Persen"],
      ...results.tallies.map((t) => [t.name, String(t.number), String(t.votes), (t.percent * 100).toFixed(2) + "%"]),
      ["TOTAL", "", String(results.totalVotes), "100%"],
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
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
        <p className="text-muted-foreground">Memuat...</p>
      </AdminManagementShell>
    );
  }

  return (
    <AdminManagementShell title={`Hasil: ${election.title}`} description="Real-count dan publikasi hasil.">
      <div className="mb-4 flex flex-wrap gap-2">
        <Link href={`/dashboard/pemilihan/${id}`} className="inline-flex items-center justify-center rounded-md border px-2.5 py-1 text-xs hover:bg-accent">
          Kembali
        </Link>
        <Button size="sm" variant="outline" onClick={downloadCsv} disabled={!results}>
          Export CSV
        </Button>
        {election.status === "CLOSED" && (
          <Button size="sm" onClick={() => publish.mutate(id)}>
            Publikasikan Hasil
          </Button>
        )}
      </div>

      {!results && <p className="text-muted-foreground">Memuat...</p>}

      {results && (
        <Card>
          <CardHeader>
            <CardTitle>Rekapitulasi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Status: {election.status} · Total suara: {results.totalVotes} · Pemilih:{" "}
              {results.eligibleCount} · Turnout: {(results.turnout * 100).toFixed(1)}%
            </p>
            {results.quorumMet === false && <p className="text-xs text-destructive">Quorum tidak tercapai.</p>}
            {results.isTie && <p className="text-sm text-amber-600">Hasil seri.</p>}
            {results.winnerId && (
              <p className="text-sm font-medium">
                Pemenang: {results.tallies.find((t) => t.candidateId === results.winnerId)?.name}
              </p>
            )}
            <div className="space-y-2">
              {results.tallies.map((t) => (
                <div key={t.candidateId} className="flex items-center justify-between text-sm">
                  <span>
                    {t.number}. {t.name}
                  </span>
                  <span>
                    {t.votes} ({(t.percent * 100).toFixed(1)}%)
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Rekonsiliasi: {results.totalVotes} suara (Vote) harus sama dengan jumlah VoteReceipt.
            </p>
          </CardContent>
        </Card>
      )}
    </AdminManagementShell>
  );
};

export default AdminElectionResults;