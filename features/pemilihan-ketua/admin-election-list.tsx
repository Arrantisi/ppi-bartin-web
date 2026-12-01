"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useElections, useDeleteElection, useSetElectionStatus } from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

const statusLabel: Record<string, string> = {
  DRAFT: "Draft",
  SCHEDULED: "Terjadwal",
  OPEN: "Dibuka",
  CLOSED: "Ditutup",
  PUBLISHED: "Dipublikasikan",
  ARCHIVED: "Arsip",
};

const AdminElectionList = () => {
  const { data: elections, isLoading } = useElections({ includeDrafts: true });
  const deleteElection = useDeleteElection();
  const setStatus = useSetElectionStatus();

  return (
    <AdminManagementShell title="Pemilihan Ketua" description="Kelola pemilihan ketua PPI Bartin.">
      <div className="mb-4">
        <Link href="/dashboard/pemilihan/create" className="inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm hover:bg-accent">Buat Pemilihan</Link>
      </div>

      {isLoading && <p className="text-muted-foreground">Memuat...</p>}

      <div className="space-y-3">
        {(elections ?? []).map((e: any) => (
          <Card key={e.id}>
            <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium">{e.title}</p>
                  <Badge variant="outline">{statusLabel[e.status] ?? e.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {e.period ?? "-"} · Calon: {e._count?.candidates ?? 0} · Suara: {e._count?.receipts ?? 0}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/dashboard/pemilihan/${e.id}`} className="inline-flex items-center justify-center rounded-md border px-2.5 py-1 text-xs hover:bg-accent">
                  Kelola
                </Link>
                <Link href={`/dashboard/pemilihan/${e.id}/hasil`} className="inline-flex items-center justify-center rounded-md border px-2.5 py-1 text-xs hover:bg-accent">
                  Hasil
                </Link>
                {e.status === "DRAFT" && (
                  <>
                    <Button
                      size="sm"
                      onClick={() => setStatus.mutate({ electionId: e.id, to: "SCHEDULED" })}
                    >
                      Publikasikan
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => {
                        if (confirm("Hapus pemilihan ini?")) deleteElection.mutate(e.id);
                      }}
                    >
                      Hapus
                    </Button>
                  </>
                )}
                {e.status === "SCHEDULED" && (
                  <Button size="sm" onClick={() => setStatus.mutate({ electionId: e.id, to: "OPEN" })}>
                    Buka
                  </Button>
                )}
                {e.status === "OPEN" && (
                  <Button size="sm" variant="secondary" onClick={() => setStatus.mutate({ electionId: e.id, to: "CLOSED" })}>
                    Tutup
                  </Button>
                )}
                {e.status === "CLOSED" && (
                  <Button size="sm" onClick={() => setStatus.mutate({ electionId: e.id, to: "PUBLISHED" })}>
                    Publikasikan Hasil
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AdminManagementShell>
  );
};

export default AdminElectionList;