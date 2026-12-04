import Link from "next/link";
import { IconArrowRight, IconError404 } from "@tabler/icons-react";
import { ButtonPreviusePage } from "@/components/buttons";
import { DecorIcon } from "@/components/efferd/decor-icon";
import { Button } from "@/components/ui/button";

export function NotFoundContent() {
  return (
    <section className="flex w-full flex-1 items-center justify-center px-4 py-16 sm:py-24">
      <div className="relative w-full max-w-lg border border-border bg-bg px-6 py-10 text-center sm:px-10 sm:py-12">
        <DecorIcon className="size-3.5" position="top-left" />
        <DecorIcon className="size-3.5" position="top-right" />
        <DecorIcon className="size-3.5" position="bottom-left" />
        <DecorIcon className="size-3.5" position="bottom-right" />

        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
          Error 404
        </p>

        <span className="mx-auto mt-5 flex size-12 items-center justify-center rounded-full border border-border bg-surface">
          <IconError404 aria-hidden className="size-5 text-text-secondary" />
        </span>

        <h1 className="mt-5 text-balance text-2xl font-semibold tracking-[-0.02em] text-text-primary sm:text-3xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-balance text-sm leading-relaxed text-text-secondary">
          Alamat ini mungkin salah ketik, sudah dipindahkan, atau memang tidak
          pernah ada. Kamu bisa kembali ke halaman sebelumnya atau langsung ke
          beranda.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          <ButtonPreviusePage fallbackHref="/" variant="outline" />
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
