import Link from "next/link";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCalendarEvent,
  IconChartBar,
  IconMapPin,
  IconNews,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

const previewItems = [
  {
    icon: IconNews,
    title: "Pengumuman organisasi",
    meta: "Berita · dari pengurus",
  },
  {
    icon: IconCalendarEvent,
    title: "Agenda kegiatan",
    meta: "Acara · jadwal terbaru",
  },
  {
    icon: IconChartBar,
    title: "Transparansi keuangan",
    meta: "Laporan · terbuka untuk anggota",
  },
];

export const Hero = () => {
  return (
    <section className="relative px-4 pt-14 pb-12 sm:pt-20 sm:pb-16 lg:px-8">
      <div className="max-w-2xl">
        <Link
          className="group inline-flex items-center gap-2 rounded-md border border-border bg-surface p-1 pr-3 transition-colors hover:bg-surface-hover"
          href="/#about"
        >
          <span className="rounded-[4px] border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-text-primary">
            PPI
          </span>
          <span className="text-[11px] text-text-secondary">
            Portal resmi PPI Bartın · Türkiye
          </span>
          <IconArrowRight
            aria-hidden
            className="size-3 text-text-disabled transition-transform group-hover:translate-x-0.5"
          />
        </Link>

        <h1 className="mt-6 text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-text-primary sm:text-4xl lg:text-[2.75rem]">
          Info penting nggak seharusnya nyangkut di grup WhatsApp.
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
          Pengumuman acara, info beasiswa, atau kegiatan organisasi sering
          tersebar di banyak grup dan story — gampang ke-skip, gampang
          ketinggalan. Portal PPI Bartın ngumpulin semuanya jadi satu tempat,
          biar kamu cukup buka satu aplikasi aja.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-2">
          <Button
            render={<Link href="/home" />}
            size="lg"
          >
            Masuk ke Portal
            <IconArrowRight aria-hidden className="size-4" />
          </Button>
          <Button
            render={<Link href="/berita" />}
            size="lg"
            variant="outline"
          >
            Lihat Berita
          </Button>
        </div>
      </div>

      <LandingPreview />
    </section>
  );
};

const LandingPreview = () => {
  return (
    <div className="relative mt-12 sm:mt-16">
      <div
        aria-hidden
        className="absolute inset-x-8 -top-3 h-px bg-border"
      />
      <div className="overflow-hidden rounded-xl border border-border bg-bg">
        <div className="flex items-center gap-1.5 border-b border-border bg-surface px-4 py-2.5">
          <span className="size-2 rounded-full border border-border bg-bg" />
          <span className="size-2 rounded-full border border-border bg-bg" />
          <span className="size-2 rounded-full border border-border bg-bg" />
          <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
            Portal PPI Bartın
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-text-disabled">
            <span className="size-1.5 rounded-full bg-success" />
            Pratinjau
          </span>
        </div>

        <div className="grid sm:grid-cols-[1.15fr_0.85fr]">
          <div className="border-b border-border p-4 sm:border-b-0 sm:border-r sm:p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-text-primary">Beranda</p>
              <span className="font-mono text-[10px] text-text-disabled">
                Hari ini
              </span>
            </div>

            <div className="mt-4 space-y-2">
              {previewItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 rounded-lg border border-border bg-surface p-2.5"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg">
                      <Icon
                        aria-hidden
                        className="size-4 text-text-secondary"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-medium text-text-primary">
                        {item.title}
                      </p>
                      <p className="truncate text-[10px] text-text-disabled">
                        {item.meta}
                      </p>
                    </div>
                    <IconArrowRight
                      aria-hidden
                      className="ml-auto size-3.5 shrink-0 text-text-disabled"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-4 sm:p-5">
            <p className="text-xs font-semibold text-text-primary">
              Agenda mendatang
            </p>

            <div className="mt-4 rounded-lg border border-border bg-surface p-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-disabled">
                Kegiatan PPI
              </p>
              <p className="mt-1 text-xs font-medium text-text-primary">
                Jadwal acara & pendaftaran
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-[10px] text-text-secondary">
                <IconMapPin aria-hidden className="size-3" />
                Bartın, Türkiye
              </div>
            </div>

            <div className="mt-3 rounded-lg border border-dashed border-border p-3">
              <p className="text-[10px] text-text-disabled">
                Transparansi keuangan
              </p>
              <p className="mt-1 text-xs font-medium text-text-primary">
                Laporan bisa diakses anggota
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-[10px] text-text-secondary">
                Lihat laporan
                <IconArrowUpRight aria-hidden className="size-3" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
        Gambaran portal anggota
      </p>
    </div>
  );
};
