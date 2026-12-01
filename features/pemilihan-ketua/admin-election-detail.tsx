"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  useElectionById,
  useCandidates,
  useCreateCandidate,
  useDeleteCandidate,
  useSetElectionStatus,
  usePublishResults,
} from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const statusLabel: Record<string, string> = {
  DRAFT: "Draft",
  SCHEDULED: "Terjadwal",
  OPEN: "Dibuka",
  CLOSED: "Ditutup",
  PUBLISHED: "Dipublikasikan",
  ARCHIVED: "Arsip",
};

const AdminElectionDetail = () => {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const { data: election } = useElectionById(id);
  const { data: candidates } = useCandidates(id);

  const createCandidate = useCreateCandidate();
  const deleteCandidate = useDeleteCandidate();
  const setStatus = useSetElectionStatus();
  const publish = usePublishResults();

  const [form, setForm] = useState({
    number: "",
    name: "",
    imageKey: "",
    wakilName: "",
    vision: "",
    mission: "",
    program: "",
    bio: "",
    proposalFileKey: "",
  });

  const handleAddCandidate = async () => {
    if (!form.name || !form.number) {
      toast.error("Nomor dan nama wajib diisi");
      return;
    }
    const res: any = await createCandidate.mutateAsync({
      electionId: id,
      input: {
        number: Number(form.number),
        name: form.name,
        imageKey: form.imageKey || undefined,
        wakilName: form.wakilName || undefined,
        vision: form.vision || undefined,
        mission: form.mission || undefined,
        program: form.program || undefined,
        bio: form.bio || undefined,
        proposalFileKey: form.proposalFileKey || undefined,
      },
    });
    if (res?.success) {
      setForm({ number: "", name: "", imageKey: "", wakilName: "", vision: "", mission: "", program: "", bio: "", proposalFileKey: "" });
    }
  };

  if (!election) {
    return (
      <AdminManagementShell title="Pemilihan" description="Memuat...">
        <p className="text-muted-foreground">Memuat...</p>
      </AdminManagementShell>
    );
  }

  const editable = election.status === "DRAFT" || election.status === "SCHEDULED";

  return (
    <AdminManagementShell title={election.title} description="Kelola calon dan status pemilihan.">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge variant="outline">{statusLabel[election.status] ?? election.status}</Badge>
        {editable && (
          <>
            {election.status === "DRAFT" && election._count?.candidates >= 1 && election.openAt && election.closeAt && (
              <Button size="sm" onClick={() => setStatus.mutate({ electionId: id, to: "SCHEDULED" })}>
                Publikasikan
              </Button>
            )}
            {election.status === "SCHEDULED" && (
              <Button size="sm" onClick={() => setStatus.mutate({ electionId: id, to: "OPEN" })}>
                Buka Pemilihan
              </Button>
            )}
          </>
        )}
        {election.status === "OPEN" && (
          <Button size="sm" variant="secondary" onClick={() => setStatus.mutate({ electionId: id, to: "CLOSED" })}>
            Tutup Pemilihan
          </Button>
        )}
        {election.status === "CLOSED" && (
          <Button size="sm" onClick={() => publish.mutate(id)}>
            Publikasikan Hasil
          </Button>
        )}
        <Link href={`/dashboard/pemilihan/${id}/hasil`} className="inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm hover:bg-accent">
          Hasil
        </Link>
        <Link href={`/dashboard/pemilihan/${id}/pemilih`} className="inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm hover:bg-accent">
          Pemilih
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Daftar Calon</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {(candidates ?? []).length === 0 && (
              <p className="text-sm text-muted-foreground">Belum ada calon.</p>
            )}
            {(candidates ?? []).map((c: any) => (
              <div key={c.id} className="flex items-start justify-between gap-3 rounded-md border p-3">
                <div>
                  <p className="font-medium">
                    {c.number}. {c.name}
                  </p>
                  {c.wakilName && <p className="text-xs text-muted-foreground">Wakil: {c.wakilName}</p>}
                  {c.vision && <p className="text-xs mt-1 line-clamp-2">{c.vision}</p>}
                </div>
                {editable && (
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => {
                      if (confirm("Hapus calon ini?")) deleteCandidate.mutate(c.id);
                    }}
                  >
                    Hapus
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {editable && (
          <Card>
            <CardHeader>
              <CardTitle>Tambah Calon</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Nomor urut</Label>
                  <Input
                    type="number"
                    value={form.number}
                    onChange={(e) => setForm((f) => ({ ...f, number: e.target.value }))}
                  />
                </div>
                <div>
                  <Label>Nama ketua</Label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </div>
              </div>
              <div>
                <Label>Foto (fileKey UploadThing)</Label>
                <Input
                  value={form.imageKey}
                  onChange={(e) => setForm((f) => ({ ...f, imageKey: e.target.value }))}
                  placeholder="key dari upload"
                />
              </div>
              <div>
                <Label>Nama wakil (opsional)</Label>
                <Input
                  value={form.wakilName}
                  onChange={(e) => setForm((f) => ({ ...f, wakilName: e.target.value }))}
                />
              </div>
              <div>
                <Label>Visi</Label>
                <Textarea
                  value={form.vision}
                  onChange={(e) => setForm((f) => ({ ...f, vision: e.target.value }))}
                />
              </div>
              <div>
                <Label>Misi</Label>
                <Textarea
                  value={form.mission}
                  onChange={(e) => setForm((f) => ({ ...f, mission: e.target.value }))}
                />
              </div>
              <div>
                <Label>Program kerja</Label>
                <Textarea
                  value={form.program}
                  onChange={(e) => setForm((f) => ({ ...f, program: e.target.value }))}
                />
              </div>
              <div>
                <Label>Latar belakang</Label>
                <Textarea
                  value={form.bio}
                  onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
                />
              </div>
              <div>
                <Label>Proposal (fileKey PDF)</Label>
                <Input
                  value={form.proposalFileKey}
                  onChange={(e) => setForm((f) => ({ ...f, proposalFileKey: e.target.value }))}
                />
              </div>
              <Button onClick={handleAddCandidate} disabled={createCandidate.isPending}>
                {createCandidate.isPending ? "Menyimpan..." : "Tambah Calon"}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminManagementShell>
  );
};

export default AdminElectionDetail;