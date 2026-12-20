"use client";

import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconMapPin,
  IconUsers,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import type { getPublicUpcomingEvents } from "@/server/data/events";
import type { getPublicRecentNews } from "@/server/data/news";
import { formattedDateNews } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";

type PublicNewsItem = Awaited<ReturnType<typeof getPublicRecentNews>>[number];
type PublicEventItem = Awaited<
  ReturnType<typeof getPublicUpcomingEvents>
>[number];

type NewsEventsClientProps = {
  recentNews: PublicNewsItem[];
  upcomingEvents: PublicEventItem[];
};

function EmptyFeedVector({
  kind,
  reduced,
}: {
  kind: "Berita" | "Acara";
  reduced: boolean;
}) {
  const href = kind === "Berita" ? "/berita" : "/acara";

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-landing-border bg-landing-bg/55 px-5 py-7 text-center">
      {kind === "Berita" ? (
        <svg
          width="148"
          height="104"
          viewBox="0 0 148 104"
          fill="none"
          aria-hidden="true"
          className="h-22 w-auto select-none"
        >
          <ellipse
            cx="74"
            cy="94"
            rx="50"
            ry="5"
            fill="var(--landing-cream)"
            fillOpacity="0.08"
          />
          {/* Kertas draf buletin naik-turun lembut */}
          <motion.g
            animate={reduced ? undefined : { y: [-3, 2, -3] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <rect
              x="44"
              y="14"
              width="60"
              height="52"
              rx="7"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.4"
            />
            <rect
              x="54"
              y="24"
              width="24"
              height="6"
              rx="3"
              fill="var(--landing-burgundy)"
            />
            <rect
              x="54"
              y="36"
              width="40"
              height="5"
              rx="2.5"
              fill="var(--landing-ink)"
              fillOpacity="0.7"
            />
            <rect
              x="54"
              y="46"
              width="28"
              height="5"
              rx="2.5"
              fill="var(--landing-wood)"
              fillOpacity="0.45"
            />
          </motion.g>
          {/* Badan mesin ketik / meja redaksi vektor 2D */}
          <rect
            x="32"
            y="56"
            width="84"
            height="32"
            rx="10"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.5"
          />
          <rect
            x="44"
            y="65"
            width="60"
            height="14"
            rx="5"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          {/* Bintang berkelip */}
          <motion.path
            d="M118 22L120 27L125 29L120 31L118 36L116 31L111 29L116 27L118 22Z"
            fill="var(--landing-lamp-glow)"
            style={{ transformOrigin: "118px 29px" }}
            animate={
              reduced
                ? undefined
                : { scale: [0.85, 1.15, 0.85], opacity: [0.5, 1, 0.5] }
            }
            transition={
              reduced
                ? undefined
                : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
            }
          />
        </svg>
      ) : (
        <svg
          width="148"
          height="104"
          viewBox="0 0 148 104"
          fill="none"
          aria-hidden="true"
          className="h-22 w-auto select-none"
        >
          <ellipse
            cx="74"
            cy="94"
            rx="52"
            ry="5"
            fill="var(--landing-cream)"
            fillOpacity="0.08"
          />
          {/* Kalender meja menunggu jadwal */}
          <rect
            x="36"
            y="24"
            width="64"
            height="62"
            rx="10"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <path
            d="M36 34C36 28.4772 40.4772 24 46 24H90C95.5228 24 100 28.4772 100 34V40H36V34Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <line
            x1="52"
            y1="18"
            x2="52"
            y2="28"
            stroke="var(--landing-cream)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <line
            x1="84"
            y1="18"
            x2="84"
            y2="28"
            stroke="var(--landing-cream)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <rect
            x="48"
            y="50"
            width="12"
            height="10"
            rx="2.5"
            fill="var(--landing-ink)"
            fillOpacity="0.16"
          />
          <motion.rect
            x="66"
            y="50"
            width="12"
            height="10"
            rx="2.5"
            fill="var(--landing-leaf)"
            animate={reduced ? undefined : { opacity: [0.55, 1, 0.55] }}
            transition={
              reduced
                ? undefined
                : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <rect
            x="48"
            y="66"
            width="30"
            height="6"
            rx="3"
            fill="var(--landing-wood)"
            fillOpacity="0.4"
          />

          {/* Pot tunas tanaman kecil bergoyang di samping kalender */}
          <motion.g
            style={{ transformOrigin: "112px 68px" }}
            animate={reduced ? undefined : { rotate: [-2.5, 2.5, -2.5] }}
            transition={
              reduced
                ? undefined
                : { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d="M111 66C103 62 99 54 101 46C108 48 111 55 111 66Z"
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
            />
            <path
              d="M113 66C121 61 125 53 123 45C116 47 113 55 113 66Z"
              fill="var(--landing-leaf-light)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
            />
          </motion.g>
          <path
            d="M103 68H121L119 86H105L103 68Z"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      )}

      <p className="mt-2 font-display text-base font-medium text-landing-cream">
        Belum ada {kind.toLowerCase()} terbaru
      </p>
      <p className="mt-1 max-w-xs text-xs leading-relaxed text-landing-cream-muted">
        Konten baru akan langsung tampil otomatis di sini begitu pengurus
        mempublikasikannya.
      </p>
      <Button
        className="mt-4 h-8.5 rounded-full border-landing-border bg-landing-surface px-4 text-xs text-landing-cream hover:border-landing-cream/30 hover:bg-landing-surface"
        render={<Link href={href} />}
        size="sm"
        variant="outline"
      >
        Buka halaman {kind.toLowerCase()}
        <IconArrowRight aria-hidden className="size-3.5" />
      </Button>
    </div>
  );
}

export function NewsEventsClient({
  recentNews,
  upcomingEvents,
}: NewsEventsClientProps) {
  const reduced = Boolean(useReducedMotion());

  return (
    <section
      id="berita"
      aria-labelledby="news-events-heading"
      className="landing-grain relative isolate flex min-h-[calc(100svh-3.5rem)] w-full scroll-mt-14 items-center overflow-hidden border-b border-landing-border bg-landing-bg py-12 sm:py-16"
    >
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 56% 46% at 24% 32%, color-mix(in srgb, var(--landing-burgundy-deep) 26%, transparent) 0%, transparent 72%), radial-gradient(ellipse 46% 42% at 82% 70%, color-mix(in srgb, var(--landing-lamp-glow) 8%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4">
        {/* Header Section + Vektor Siaran & Tombol Aksi */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
              <span className="relative flex size-2" aria-hidden="true">
                {!reduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-landing-leaf-light opacity-75" />
                )}
                <span className="relative inline-flex size-2 rounded-full bg-landing-leaf-light" />
              </span>
              Live dari Database
            </span>

            <h2
              id="news-events-heading"
              className="mt-3 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-cream sm:text-4xl"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              Berita dan{" "}
              <em className="italic text-landing-lamp-glow">agenda terbaru</em>.
            </h2>

            <p className="mt-2 max-w-md text-pretty text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
              Diperbarui langsung oleh pengurus, tanpa menunggu broadcast ulang
              di grup chat.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              render={<Link href="/berita" />}
              size="sm"
              className="group h-9 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover"
            >
              Semua berita
              <span className="ml-0.5 flex size-6 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
                <IconArrowRight
                  aria-hidden
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Button>

            <Button
              render={<Link href="/acara" />}
              size="sm"
              variant="outline"
              className="h-9 rounded-full border-landing-border bg-landing-surface/65 px-4 text-xs text-landing-cream hover:border-landing-cream/30 hover:bg-landing-surface"
            >
              Semua acara
            </Button>
          </div>
        </motion.div>

        {/* Papan Dua Kolom: Berita (Kiri) & Agenda (Kanan) */}
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.12fr_0.88fr]">
          {/* KOLOM KIRI: BERITA TERBARU */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-4 sm:p-5"
          >
            <div className="mb-3.5 flex items-center justify-between border-b border-landing-border pb-3">
              <div className="flex items-center gap-2.5">
                {/* Ikon Buletin Vektor 2D */}
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="size-6 shrink-0"
                >
                  <rect
                    x="2"
                    y="3"
                    width="20"
                    height="18"
                    rx="5"
                    fill="var(--landing-cream)"
                    stroke="var(--landing-ink)"
                    strokeWidth="2"
                  />
                  <rect
                    x="6"
                    y="7"
                    width="6"
                    height="4"
                    rx="1.5"
                    fill="var(--landing-burgundy)"
                  />
                  <line
                    x1="6"
                    y1="14"
                    x2="18"
                    y2="14"
                    stroke="var(--landing-ink)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="6"
                    y1="17.5"
                    x2="14"
                    y2="17.5"
                    stroke="var(--landing-ink)"
                    strokeOpacity="0.55"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-landing-cream">
                  Berita Organisasi
                </h3>
              </div>

              <span className="rounded-full border border-landing-border bg-landing-bg/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-landing-cream-muted">
                {`${recentNews.length.toString().padStart(2, "0")} artikel`}
              </span>
            </div>

            {recentNews.length === 0 ? (
              <EmptyFeedVector kind="Berita" reduced={reduced} />
            ) : (
              <div className="flex flex-col gap-2.5">
                {recentNews.map((news) => (
                  <Link
                    key={news.slug}
                    href={`/berita/${news.slug}`}
                    className="group flex items-start gap-3 rounded-xl border border-landing-border bg-landing-bg/75 p-2.5 transition-all hover:border-landing-cream/30 hover:bg-landing-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
                  >
                    <div className="relative size-17 shrink-0 overflow-hidden rounded-lg border border-landing-border bg-landing-surface sm:size-18">
                      {news.environment && news.environment !== "production" && (
                        <span className="absolute top-1 left-1 z-10 rounded bg-landing-ink/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-landing-cream">
                          {news.environment === "local" ? "LOCAL" : "PREVIEW"}
                        </span>
                      )}
                      <Image
                        src={imageUrl(news.fileKey)}
                        alt=""
                        fill
                        sizes="72px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-landing-lamp-glow">
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full bg-landing-burgundy-hover"
                          />
                          {news.catagory}
                        </span>
                        <IconArrowUpRight
                          aria-hidden
                          className="size-3.5 shrink-0 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-landing-cream"
                        />
                      </div>

                      <p className="mt-1 line-clamp-2 text-sm font-medium leading-snug text-landing-cream transition-colors group-hover:text-landing-lamp-glow">
                        {news.judul}
                      </p>

                      <p className="mt-1 font-mono text-[10.5px] text-landing-cream-muted">
                        {formattedDateNews(news.createdAt)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </motion.div>

          {/* KOLOM KANAN: AGENDA KEGIATAN */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-4 sm:p-5"
          >
            <div className="mb-3.5 flex items-center justify-between border-b border-landing-border pb-3">
              <div className="flex items-center gap-2.5">
                {/* Ikon Kalender Vektor 2D */}
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="size-6 shrink-0"
                >
                  <rect
                    x="2"
                    y="4"
                    width="20"
                    height="18"
                    rx="5"
                    fill="var(--landing-cream)"
                    stroke="var(--landing-ink)"
                    strokeWidth="2"
                  />
                  <path
                    d="M2 9C2 6.23858 4.23858 4 7 4H17C19.7614 4 22 6.23858 22 9V10H2V9Z"
                    fill="var(--landing-burgundy)"
                  />
                  <circle cx="8.5" cy="15.5" r="2" fill="var(--landing-leaf)" />
                  <circle
                    cx="15.5"
                    cy="15.5"
                    r="2"
                    fill="var(--landing-ink)"
                    fillOpacity="0.3"
                  />
                </svg>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-landing-cream">
                  Agenda Terdekat
                </h3>
              </div>

              <span className="rounded-full border border-landing-border bg-landing-bg/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-landing-cream-muted">
                {`${upcomingEvents.length.toString().padStart(2, "0")} acara`}
              </span>
            </div>

            {upcomingEvents.length === 0 ? (
              <EmptyFeedVector kind="Acara" reduced={reduced} />
            ) : (
              <div className="flex flex-col gap-2.5">
                {upcomingEvents.map((event) => {
                  const eventDate = new Date(event.date);

                  return (
                    <Link
                      key={event.id}
                      href={`/acara/${event.slug}`}
                      className="group flex items-start gap-3 rounded-xl border border-landing-border bg-landing-bg/75 p-2.5 transition-all hover:border-landing-cream/30 hover:bg-landing-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
                    >
                      {/* Tile Tanggal Kalender Sobek Vektor 2D */}
                      <span className="flex w-13 shrink-0 flex-col overflow-hidden rounded-xl border-2 border-landing-ink bg-landing-cream text-center">
                        <span className="bg-landing-burgundy py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-landing-cream">
                          {format(eventDate, "LLL", { locale: localeId })}
                        </span>
                        <span className="py-1.5 font-display text-lg font-bold leading-none text-landing-ink">
                          {format(eventDate, "d")}
                        </span>
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-[13.5px] font-medium leading-snug text-landing-cream transition-colors group-hover:text-landing-lamp-glow">
                          {event.judul}
                        </p>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-landing-cream-muted">
                          <span className="inline-flex items-center gap-1">
                            <IconMapPin
                              aria-hidden
                              className="size-3 text-landing-lamp-glow"
                            />
                            <span className="truncate">{event.lokasi}</span>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <IconUsers
                              aria-hidden
                              className="size-3 text-landing-leaf-light"
                            />
                            {event._count.participants}/{event.maxCapacity}
                          </span>
                        </div>
                      </div>

                      <IconArrowRight
                        aria-hidden
                        className="mt-1 size-3.5 shrink-0 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:text-landing-cream"
                      />
                    </Link>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>

        {/* Catatan Bawah Menuju Portal */}
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-1.5 text-center text-xs text-landing-cream-muted">
          <Link
            href="/home"
            className="inline-flex items-center gap-1 font-medium text-landing-lamp-glow underline decoration-landing-lamp-glow/35 underline-offset-4 transition-colors hover:decoration-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
          >
            Masuk ke portal anggota
            <IconArrowRight aria-hidden className="size-3.5" />
          </Link>
          <span>untuk melihat riwayat lengkap dan mendaftar kegiatan.</span>
        </p>
      </div>
    </section>
  );
}
