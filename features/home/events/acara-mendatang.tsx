import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { RenderAcara } from "./render-event";

const AcaraMendatang = () => {
  return (
    <section className="flex h-full flex-col gap-4">
      <div className="flex items-end justify-between gap-4 border-b border-landing-border pb-3">
        <h2 className="truncate font-display text-xl font-normal tracking-[-0.015em] text-landing-fg sm:text-2xl">
          Kegiatan Terbaru
        </h2>

        <Link
          href="/home/acara"
          className="group inline-flex shrink-0 items-center gap-1 text-xs font-medium text-landing-cream-muted underline decoration-landing-border underline-offset-4 transition-colors hover:text-landing-fg hover:decoration-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
        >
          Semua kegiatan
          <IconArrowUpRight
            className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </Link>
      </div>

      <div className="min-w-0 flex-1">
        <RenderAcara />
      </div>
    </section>
  );
};

export default AcaraMendatang;
