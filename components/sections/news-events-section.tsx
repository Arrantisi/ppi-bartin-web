"use client";

import Link from "next/link";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import {
  IconArrowRight,
  IconCalendarOff,
  IconMapPin,
  IconNewsOff,
  IconUsers,
} from "@tabler/icons-react";
import { FrameNews } from "@/components/cards/card-news";
import { NewsCaratogorySkeleton } from "@/components/skeletons/news-catagory-skeleton";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useEvents } from "@/hooks/use-events";
import { useNews } from "@/hooks/use-news";

const EmptyPanel = ({ kind }: { kind: "Berita" | "Acara" }) => {
  const href = kind === "Berita" ? "/berita" : "/acara";
  const Icon = kind === "Berita" ? IconNewsOff : IconCalendarOff;

  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-border px-6 py-10 text-center">
      <Icon aria-hidden className="size-6 text-text-disabled" />
      <p className="mt-3 text-sm font-medium text-text-primary">
        Belum ada {kind.toLowerCase()}
      </p>
      <p className="mt-1 max-w-xs text-xs leading-relaxed text-text-disabled">
        Konten baru akan muncul di sini begitu pengurus mempublikasikannya.
      </p>
      <Button
        className="mt-4"
        render={<Link href={href} />}
        size="sm"
        variant="outline"
      >
        Buka halaman {kind.toLowerCase()}
        <IconArrowRight aria-hidden className="size-3.5" />
      </Button>
    </div>
  );
};

const AgendaSkeleton = () => {
  return (
    <div className="flex gap-3 border-b border-border py-3 last:border-b-0">
      <Skeleton className="size-12 shrink-0 rounded-md" />
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-3/4" />
        <Skeleton className="h-3 w-2/5" />
      </div>
    </div>
  );
};

export const NewsEventsSection = () => {
  const { data: newsData, isLoading: newsLoading } = useNews();
  const { data: eventsData, isLoading: eventsLoading } = useEvents();

  const recentNews = newsData?.slice(0, 4) ?? [];
  const upcomingEvents = eventsData?.slice(0, 3) ?? [];

  return (
    <section
      id="berita"
      className="scroll-mt-14 border-t border-border px-4 py-10 sm:py-14 lg:px-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
            Live dari database
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">
            Berita dan agenda terbaru
          </h2>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-text-secondary sm:text-sm">
            Diperbarui langsung oleh pengurus, tanpa menunggu broadcast ulang
            di grup chat.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            render={<Link href="/berita" />}
            size="sm"
            variant="outline"
          >
            Semua berita
            <IconArrowRight aria-hidden className="size-3.5" />
          </Button>
          <Button render={<Link href="/acara" />} size="sm" variant="ghost">
            Semua acara
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-0">
        <div className="lg:pr-8">
          <div className="flex items-center justify-between border-b border-border pb-2.5">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-text-secondary">
              Berita
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-disabled">
              {newsLoading
                ? "memuat"
                : `${recentNews.length.toString().padStart(2, "0")} artikel`}
            </span>
          </div>

          <div className="mt-3">
            {newsLoading ? (
              <div className="space-y-2.5">
                {Array.from({ length: 3 }).map((_, index) => (
                  <NewsCaratogorySkeleton key={index} />
                ))}
              </div>
            ) : recentNews.length === 0 ? (
              <EmptyPanel kind="Berita" />
            ) : (
              <div className="space-y-2.5">
                {recentNews.map((news) => (
                  <FrameNews
                    key={news.slug}
                    {...news}
                    hrefBase="/berita"
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <div className="flex items-center justify-between border-b border-border pb-2.5">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-text-secondary">
              Agenda
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-disabled">
              {eventsLoading
                ? "memuat"
                : `${upcomingEvents.length.toString().padStart(2, "0")} acara`}
            </span>
          </div>

          <div className="mt-1">
            {eventsLoading ? (
              <div>
                {Array.from({ length: 3 }).map((_, index) => (
                  <AgendaSkeleton key={index} />
                ))}
              </div>
            ) : upcomingEvents.length === 0 ? (
              <div className="mt-3">
                <EmptyPanel kind="Acara" />
              </div>
            ) : (
              <div>
                {upcomingEvents.map((event) => {
                  const eventDate = new Date(event.date);

                  return (
                    <Link
                      key={event.id}
                      className="group flex gap-3 border-b border-border py-3 last:border-b-0 focus-visible:outline-2 focus-visible:outline-ring"
                      href={`/acara/${event.slug}`}
                    >
                      <span className="flex size-12 shrink-0 flex-col items-center justify-center rounded-md border border-border bg-surface">
                        <span className="font-mono text-sm font-medium leading-none text-text-primary">
                          {format(eventDate, "d")}
                        </span>
                        <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.08em] text-text-disabled">
                          {format(eventDate, "LLL", { locale: localeId })}
                        </span>
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-[13px] font-semibold leading-snug tracking-[-0.01em] text-text-primary">
                          {event.judul}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.04em] text-text-disabled">
                          <span className="inline-flex items-center gap-1">
                            <IconMapPin aria-hidden className="size-3" />
                            <span className="truncate">{event.lokasi}</span>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <IconUsers aria-hidden className="size-3" />
                            {event.participants.length}/{event.maxCapacity}
                          </span>
                        </div>
                        <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-text-secondary transition-colors group-hover:text-text-primary">
                          Lihat detail
                          <IconArrowRight
                            aria-hidden
                            className="size-3 transition-transform group-hover:translate-x-0.5"
                          />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="mt-8 flex flex-wrap items-center justify-center gap-x-1 text-center text-[11px] leading-relaxed text-text-disabled">
        <Link
          className="inline-flex items-center gap-1 text-text-secondary underline-offset-4 transition-colors hover:text-text-primary hover:underline"
          href="/home"
        >
          Masuk ke portal
          <IconArrowRight aria-hidden className="size-3" />
        </Link>
        untuk melihat riwayat lengkap dan mendaftar kegiatan.
      </p>
    </section>
  );
};
