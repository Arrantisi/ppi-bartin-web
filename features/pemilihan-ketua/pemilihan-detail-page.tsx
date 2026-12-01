"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useParams, useRouter } from "next/navigation";
import { HomeLayoutComponent } from "@/components/layout/home-layout";
import {
  useElectionBySlug,
  useCandidates,
  useMyElectionState,
  useCastVote,
  useElectionResults,
} from "@/hooks/use-pemilihan-ketua";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { format } from "date-fns";
import Link from "next/link";
import Image from "next/image";

const statusLabel: Record<string, string> = {
  DRAFT: "Draft",
  SCHEDULED: "Segera dibuka",
  OPEN: "Dibuka",
  CLOSED: "Ditutup",
  PUBLISHED: "Hasil tersedia",
  ARCHIVED: "Arsip",
};

const PemilihanDetailPage = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const router = useRouter();

  const { data: election, isLoading } = useElectionBySlug(slug);
  const electionId = election?.id ?? "";
  const { data: candidates } = useCandidates(electionId);
  const { data: myState } = useMyElectionState(electionId);
  const { data: results } = useElectionResults(electionId);
  const castVote = useCastVote();

  const [selected, setSelected] = useState<string | null>(null);

  if (isLoading) {
    return (
      <HomeLayoutComponent>
        <p className="text-muted-foreground">Memuat...</p>
      </HomeLayoutComponent>
    );
  }
  if (!election) {
    return (
      <HomeLayoutComponent>
        <p className="text-muted-foreground">Pemilihan tidak ditemukan.</p>
      </HomeLayoutComponent>
    );
  }

  const showResults =
    election.status === "PUBLISHED" ||
    election.resultVisibility === "LIVE" ||
    election.resultVisibility === "AFTER_CLOSE";

  const handleVote = async () => {
    if (!selected) return;
    const res: any = await castVote.mutateAsync({
      electionId: election.id,
      candidateId: selected,
    });
    if (res?.success) {
      router.push(`/home/pemilihan/${slug}/terima-kasih`);
    }
  };

  return (
    <HomeLayoutComponent>
      <div className="space-y-6">
        <div>
          <Link href="/home/pemilihan" className="text-sm text-muted-foreground hover:underline">
            ← Kembali
          </Link>
          <h1 className="text-2xl font-semibold mt-2">{election.title}</h1>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="outline">{statusLabel[election.status] ?? election.status}</Badge>
            {election.period && <Badge variant="secondary">{election.period}</Badge>}
          </div>
          {election.description && <p className="mt-3 text-sm">{election.description}</p>}
          <div className="mt-3 text-xs text-muted-foreground space-y-1">
            {election.openAt && <div>Buka: {format(new Date(election.openAt), "dd MMM yyyy HH:mm")}</div>}
            {election.closeAt && <div>Tutup: {format(new Date(election.closeAt), "dd MMM yyyy HH:mm")}</div>}
            <div>Syarat: {election.voterScope === "MEMBERS" ? "Semua member aktif" : election.voterScope}</div>
          </div>
        </div>

        {myState && !myState.eligible && (
          <div className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm">
            Anda tidak termasuk daftar pemilih. {myState.reason}
          </div>
        )}
        {myState?.voted && (
          <div className="rounded-md border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm">
            Anda sudah memilih. Terima kasih. Suara bersifat rahasia.
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {(candidates ?? []).map((c: any) => {
            const isSelected = selected === c.id;
            const canVote = !!myState?.canVote;
            return (
              <Card key={c.id} className={isSelected ? "ring-2 ring-primary" : ""}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    {c.imageKey && (
                      <Image
                        src={c.imageKey.startsWith("http") ? c.imageKey : `https://utfs.io/f/${c.imageKey}`}
                        alt={c.name}
                        width={56}
                        height={56}
                        className="rounded-full object-cover"
                      />
                    )}
                    <div>
                      <CardTitle className="text-base">
                        {c.number}. {c.name}
                      </CardTitle>
                      {c.wakilName && (
                        <p className="text-xs text-muted-foreground">Wakil: {c.wakilName}</p>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  {c.vision && (
                    <div>
                      <p className="font-medium">Visi</p>
                      <p className="text-muted-foreground whitespace-pre-wrap">{c.vision}</p>
                    </div>
                  )}
                  {c.mission && (
                    <div>
                      <p className="font-medium">Misi</p>
                      <p className="text-muted-foreground whitespace-pre-wrap">{c.mission}</p>
                    </div>
                  )}
                  {c.program && (
                    <div>
                      <p className="font-medium">Program Kerja</p>
                      <p className="text-muted-foreground whitespace-pre-wrap">{c.program}</p>
                    </div>
                  )}
                  {c.bio && (
                    <div>
                      <p className="font-medium">Latar Belakang</p>
                      <p className="text-muted-foreground whitespace-pre-wrap">{c.bio}</p>
                    </div>
                  )}
                  {c.proposalFileKey && (
                    <a
                      href={c.proposalFileKey.startsWith("http") ? c.proposalFileKey : `https://utfs.io/f/${c.proposalFileKey}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary underline text-xs"
                    >
                      Unduh proposal
                    </a>
                  )}
                  {canVote && (
                    <Button
                      size="sm"
                      variant={isSelected ? "default" : "outline"}
                      onClick={() => setSelected(c.id)}
                    >
                      {isSelected ? "Dipilih" : "Pilih"}
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {myState?.canVote && selected && (
          <Button
            onClick={() => {
              if (window.confirm("Suara Anda tidak dapat diubah setelah dikirim. Lanjutkan?")) {
                handleVote();
              }
            }}
            disabled={castVote.isPending}
          >
            {castVote.isPending ? "Mengirim..." : "Kirim suara"}
          </Button>
        )}

        {showResults && results && (
          <Card>
            <CardHeader>
              <CardTitle>Hasil</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Total suara: {results.totalVotes} / Pemilih: {results.eligibleCount} (turnout{" "}
                {(results.turnout * 100).toFixed(1)}%)
              </p>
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
              {results.quorumMet === false && (
                <p className="text-xs text-destructive">Quorum tidak tercapai.</p>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </HomeLayoutComponent>
  );
};

export default PemilihanDetailPage;