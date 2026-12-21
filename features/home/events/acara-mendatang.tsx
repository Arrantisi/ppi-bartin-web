import Link from "next/link";
import { IconArrowUpRight, IconCalendarWeek } from "@tabler/icons-react";
import { RenderAcara } from "./render-event";

const AcaraMendatang = () => {
  return (
    <section className="flex h-full flex-col gap-4 rounded-2xl border-2 border-landing-border bg-landing-surface/80 p-5 md:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-landing-border pb-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-8.5 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/80 text-landing-lamp-glow">
            <IconCalendarWeek className="size-4.5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-landing-cream-muted">
              Agenda Komunitas
            </p>
            <h2 className="truncate font-display text-xl font-medium tracking-[-0.015em] text-landing-fg">
              Kegiatan Terbaru
            </h2>
          </div>
        </div>

        <Link
          href="/home/acara"
          className="group inline-flex shrink-0 items-center gap-1 rounded-sm text-xs font-medium text-landing-cream-muted underline decoration-landing-border underline-offset-4 transition-colors hover:text-landing-fg hover:decoration-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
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
