"use client";

import { useParams } from "next/navigation";
import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { useElectionBySlug, useElectionResults } from "@/hooks/use-pemilihan-ketua";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const HasilPage = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const { data: election } = useElectionBySlug(slug);
  const { data: results, isLoading } = useElectionResults(election?.id ?? "");

  return (
    <HomeLayoutComponent>
      <div className="space-y-6">
        <Link href={`/home/pemilihan/${slug}`} className="text-sm text-text-secondary hover:underline">
          ← Kembali
        </Link>
        <h1 className="text-2xl font-semibold text-text-primary">Hasil Pemilihan</h1>
        {isLoading && <p className="text-text-secondary">Memuat...</p>}
        {!isLoading && !results && <p className="text-text-secondary">Hasil belum tersedia.</p>}
        {results && !results.published && (
          <p className="text-text-secondary">Hasil belum dipublikasikan.</p>
        )}
        {results && results.published && (
          <Card>
            <CardHeader>
              <CardTitle>{results.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-text-secondary">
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

export default HasilPage;