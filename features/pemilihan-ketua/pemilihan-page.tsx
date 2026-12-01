"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { useElections } from "@/hooks/use-pemilihan-ketua";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { format } from "date-fns";

const statusLabel: Record<string, string> = {
  DRAFT: "Draft",
  SCHEDULED: "Segera",
  OPEN: "Dibuka",
  CLOSED: "Ditutup",
  PUBLISHED: "Hasil",
  ARCHIVED: "Arsip",
};

const PemilihanPage = () => {
  const { data: elections, isLoading } = useElections();

  return (
    <HomeLayoutComponent>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Pemilihan Ketua PPI Bartin</h1>
          <p className="text-sm text-muted-foreground">
            Gunakan hak suara Anda. Satu akun, satu suara.
          </p>
        </div>

        {isLoading && <p className="text-muted-foreground">Memuat...</p>}

        {!isLoading && (!elections || elections.length === 0) && (
          <div className="text-center text-muted-foreground py-12">
            Belum ada pemilihan yang tersedia.
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {(elections ?? []).map((e: any) => (
            <Card key={e.id}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg">{e.title}</CardTitle>
                  <Badge variant="outline">{statusLabel[e.status] ?? e.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {e.period && <p className="text-sm text-muted-foreground">Periode: {e.period}</p>}
                {e.description && <p className="text-sm line-clamp-3">{e.description}</p>}
                <div className="text-xs text-muted-foreground">
                  {e.openAt && <div>Buka: {format(new Date(e.openAt), "dd MMM yyyy HH:mm")}</div>}
                  {e.closeAt && <div>Tutup: {format(new Date(e.closeAt), "dd MMM yyyy HH:mm")}</div>}
                  <div>Calon: {e._count?.candidates ?? 0}</div>
                </div>
                <Link href={`/home/pemilihan/${e.slug}`} className="inline-flex items-center justify-center rounded-md border px-2.5 py-1 text-xs hover:bg-accent">
                  Lihat detail
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </HomeLayoutComponent>
  );
};

export default PemilihanPage;