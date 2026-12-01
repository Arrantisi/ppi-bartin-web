"use client";

import { useParams } from "next/navigation";
import { HomeLayoutComponent } from "@/components/layout/home-layout";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const TerimaKasihPage = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  return (
    <HomeLayoutComponent>
      <div className="max-w-xl mx-auto text-center space-y-4 py-12">
        <h1 className="text-2xl font-semibold">Suara Anda tercatat</h1>
        <p className="text-muted-foreground">
          Terima kasih telah berpartisipasi. Suara bersifat rahasia dan tidak dapat diubah.
        </p>
        <div className="flex gap-2 justify-center">
          <Link href={`/home/pemilihan/${slug}/hasil`} className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90">
            Lihat hasil (jika tersedia)
          </Link>
          <Link href="/home/pemilihan" className="inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm hover:bg-accent">Kembali</Link>
        </div>
      </div>
    </HomeLayoutComponent>
  );
};

export default TerimaKasihPage;