"use client";

import Link from "next/link";
import { IconAlertTriangle, IconArrowRight, IconRefresh } from "@tabler/icons-react";
import { DecorIcon } from "@/components/efferd/decor-icon";
import { Button } from "@/components/ui/button";

interface ErrorContentProps {
  digest?: string;
  onReset: () => void;
}

export function ErrorContent({ digest, onReset }: ErrorContentProps) {
  return (
    <section className="flex w-full flex-1 items-center justify-center px-4 py-16 sm:py-24">
      <div className="relative w-full max-w-lg border border-border bg-bg px-6 py-10 text-center sm:px-10 sm:py-12">
        <DecorIcon className="size-3.5" position="top-left" />
        <DecorIcon className="size-3.5" position="top-right" />
        <DecorIcon className="size-3.5" position="bottom-left" />
        <DecorIcon className="size-3.5" position="bottom-right" />

        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
          Terjadi Kesalahan
        </p>

        <span className="mx-auto mt-5 flex size-12 items-center justify-center rounded-full border border-border bg-surface">
          <IconAlertTriangle aria-hidden className="size-5 text-danger" />
        </span>

        <h1 className="mt-5 text-balance text-2xl font-semibold tracking-[-0.02em] text-text-primary sm:text-3xl">
          Halaman gagal dimuat
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-balance text-sm leading-relaxed text-text-secondary">
          Ada kendala tak terduga saat memuat halaman ini. Silakan coba muat
          ulang atau kembali ke beranda.
        </p>

        {digest ? (
          <p className="mt-4 font-mono text-[11px] text-text-disabled">
            Kode: {digest}
          </p>
        ) : null}

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          <Button type="button" variant="outline" onClick={onReset}>
            <IconRefresh aria-hidden className="size-4" />
            Coba lagi
          </Button>
          <Button render={<Link href="/" />}>
            Ke beranda
            <IconArrowRight aria-hidden className="size-4" />
          </Button>
        </div>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.08em] text-text-disabled">
          PPI Bartın · Bartın, Türkiye
        </p>
      </div>
    </section>
  );
}
