import Link from "next/link";
import { IconArrowRight, IconUsers } from "@tabler/icons-react";
import { DecorIcon } from "@/components/efferd/decor-icon";
import { Button } from "@/components/ui/button";

export const CtaSection = () => {
  return (
    <section className="border-t border-border px-4 py-10 sm:py-14 lg:px-8">
      <div className="relative border border-border px-6 py-10 text-center sm:px-10 sm:py-14">
        <DecorIcon className="size-3.5" position="top-left" />
        <DecorIcon className="size-3.5" position="top-right" />
        <DecorIcon className="size-3.5" position="bottom-left" />
        <DecorIcon className="size-3.5" position="bottom-right" />

        <span className="mx-auto flex size-9 items-center justify-center rounded-full border border-border bg-surface">
          <IconUsers aria-hidden className="size-4 text-text-secondary" />
        </span>

        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
          Portal anggota
        </p>
        <h2 className="mx-auto mt-2 max-w-lg text-balance text-2xl font-semibold leading-tight tracking-[-0.02em] text-text-primary sm:text-3xl">
          Sudah jadi bagian dari PPI Bartın?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-balance text-sm leading-relaxed text-text-secondary">
          Masuk dengan akun Google kamu untuk melengkapi profil, mendaftar
          kegiatan, dan dapat notifikasi setiap ada yang baru.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <Button render={<Link href="/home" />} size="lg">
            Masuk ke Portal
            <IconArrowRight aria-hidden className="size-4" />
          </Button>
          <Button render={<Link href="/berita" />} size="lg" variant="outline">
            Lihat Berita
          </Button>
        </div>

        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-text-disabled">
          Masuk untuk seluruh anggota PPI Bartın
        </p>
      </div>
    </section>
  );
};
