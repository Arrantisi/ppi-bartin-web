"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  useEligibleVoters,
  useVotedVoters,
  useAddElectionVoters,
  useResetVoterVote,
} from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const AdminElectionVoters = () => {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const { data: eligible } = useEligibleVoters(id);
  const { data: voted } = useVotedVoters(id);
  const addVoters = useAddElectionVoters();
  const resetVote = useResetVoterVote();

  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (uid: string) => {
    setSelected((prev) =>
      prev.includes(uid) ? prev.filter((x) => x !== uid) : [...prev, uid],
    );
  };

  const handleAdd = async () => {
    if (selected.length === 0) {
      toast.error("Pilih minimal 1 pemilih");
      return;
    }
    await addVoters.mutateAsync({ electionId: id, voterIds: selected });
    setSelected([]);
  };

  return (
    <AdminManagementShell title="Pemilih" description="Kelola daftar pemilih dan partisipasi.">
      <div className="mb-4">
        <Link href={`/dashboard/pemilihan/${id}`} className="inline-flex items-center justify-center rounded-md border px-2.5 py-1 text-xs hover:bg-accent">
          Kembali
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Daftar Pemilih ({eligible?.length ?? 0})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-xs text-muted-foreground">
              Untuk scope CUSTOM, tambahkan pemilih dari daftar di bawah. Scope MEMBERS/PENGURUS otomatis.
            </p>
            <div className="max-h-80 overflow-auto space-y-1">
              {(eligible ?? []).map((u: any) => (
                <label key={u.id} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={selected.includes(u.id)}
                    onChange={() => toggle(u.id)}
                  />
                  <span>{u.name ?? u.username ?? u.email}</span>
                  <span className="text-xs text-muted-foreground">{u.nomorSiswa}</span>
                </label>
              ))}
            </div>
            <Button size="sm" onClick={handleAdd} disabled={addVoters.isPending}>
              {addVoters.isPending ? "Menyimpan..." : "Tambahkan ke daftar"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sudah Memilih ({voted?.length ?? 0})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-xs text-muted-foreground">
              Menampilkan siapa yang sudah memilih (tanpa pilihan). Aksi reset membuka hak pilih kembali,
              namun suara anonim sebelumnya tidak bisa dihapus.
            </p>
            <div className="max-h-80 overflow-auto space-y-1">
              {(voted ?? []).map((u: any) => (
                <div key={u.id} className="flex items-center justify-between text-sm">
                  <span>
                    {u.name ?? u.username ?? u.email}{" "}
                    <span className="text-xs text-muted-foreground">{u.nomorSiswa}</span>
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (confirm("Reset hak pilih pemilih ini?")) resetVote.mutate({ electionId: id, voterId: u.id });
                    }}
                  >
                    Reset
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminManagementShell>
  );
};

export default AdminElectionVoters;