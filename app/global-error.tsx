"use client";

import { useEffect } from "react";
import Link from "next/link";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app/global-error]", error);
  }, [error]);

  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 py-16 text-text-primary antialiased">
        <main className="w-full max-w-lg border border-border bg-surface px-6 py-10 text-center sm:px-10 sm:py-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
            Kesalahan Sistem
          </p>
          <h1 className="mt-4 text-balance text-2xl font-semibold tracking-[-0.02em] text-text-primary">
            Terjadi gangguan pada aplikasi
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-balance text-sm leading-relaxed text-text-secondary">
            Maaf, terjadi kesalahan tak terduga. Silakan coba muat ulang halaman
            atau kembali ke beranda.
          </p>
          {error.digest ? (
            <p className="mt-4 font-mono text-[11px] text-text-disabled">
              Kode: {error.digest}
            </p>
          ) : null}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-bg px-4 text-sm font-medium text-text-primary transition-colors hover:bg-surface"
            >
              Coba lagi
            </button>
            <Link
              href="/"
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Ke beranda
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
