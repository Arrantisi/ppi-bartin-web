"use client";

import Image from "next/image";
import Link from "next/link";
import { differenceInCalendarDays, format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCalendarWeek,
  IconMapPin,
  IconUsers,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";

import { formatDateTime } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";
import { toMetaDescription } from "@/utils/meta-description";

export type PublicEventCard = {
  id: string;
  judul: string;
  slug: string;
  deskripsi: string;
  date: Date;
  batasDaftar: Date;
  maxCapacity: number;
  fileKey: string;
  environment: string;
  createdAt: Date;
  participants: { user: { image: string | null } }[];
};

function formatEventDate(date: Date) {
  const rawDate = new Date(date);
  if (rawDate.getHours() === 0 && rawDate.getMinutes() === 0) {
    return format(rawDate, "E, d LLL", { locale: localeId });
  }
  return formatDateTime(rawDate);
}

function getDeadlineInfo(event: PublicEventCard) {
  const isFull = event.participants.length >= event.maxCapacity;
  const deadlineDate = new Date(event.batasDaftar);
  const daysLeft = differenceInCalendarDays(deadlineDate, new Date());
  const isClosed = isFull || daysLeft < 0;
  const deadlineLabel =
    deadlineDate.getHours() === 0 && deadlineDate.getMinutes() === 0
      ? format(deadlineDate, "E, d LLL", { locale: localeId })
      : formatDateTime(deadlineDate);

  const copy = isFull
    ? "Kapasitas penuh"
    : isClosed
      ? "Pendaftaran berakhir"
      : daysLeft <= 1
        ? "Pendaftaran ditutup hari ini"
        : daysLeft <= 3
          ? `Daftar sebelum ${deadlineLabel} (${daysLeft} hari lagi)`
          : `Daftar sebelum ${deadlineLabel}`;

  const dotClass = isClosed
    ? "bg-landing-cream-muted/50"
    : daysLeft <= 7
      ? "bg-landing-lamp-glow"
      : "bg-landing-leaf-light";

  const textClass = isClosed
    ? "text-landing-cream-muted"
    : daysLeft <= 7
      ? "text-landing-lamp-glow"
      : "text-landing-cream-soft";

  return { copy, dotClass, textClass, isClosed };
}

function EventStatus({
  event,
  className,
}: {
  event: PublicEventCard;
  className?: string;
}) {
  const { copy, dotClass, textClass } = getDeadlineInfo(event);

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[10px] ${textClass}${className ? ` ${className}` : ""}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 shrink-0 rounded-full ${dotClass}`}
      />
      <span className="line-clamp-1">{copy}</span>
    </span>
  );
}

function EventTag() {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-landing-lamp-glow">
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-landing-burgundy-hover"
      />
      Acara
    </span>
  );
}

function EnvironmentBadge({
  environment,
}: {
  environment: PublicEventCard["environment"];
}) {
  if (!environment || environment === "production") return null;

  return (
    <span className="absolute top-2.5 left-2.5 z-10 rounded-md bg-landing-ink/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.06em] text-landing-cream backdrop-blur-sm">
      {environment === "local" ? "LOCAL" : "PREVIEW"}
    </span>
  );
}

function CapacityBadge({ event }: { event: PublicEventCard }) {
  return (
    <span className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 rounded-md border border-landing-border bg-landing-ink/85 px-2 py-0.5 font-mono text-[10px] font-medium text-landing-cream backdrop-blur-sm">
      <IconUsers aria-hidden className="size-3.5 text-landing-lamp-glow" />
      {event.participants.length} / {event.maxCapacity}
    </span>
  );
}

function EventDateTile({ date }: { date: Date }) {
  const rawDate = new Date(date);

  return (
    <div
      aria-hidden="true"
      className="inline-flex w-11 shrink-0 flex-col items-center rounded-lg border border-landing-border bg-landing-cream px-1 py-1 text-center leading-none"
    >
      <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.1em] text-landing-burgundy">
        {format(rawDate, "LLL", { locale: localeId })}
      </span>
      <span
        className="mt-0.5 font-display text-lg font-medium text-landing-ink"
        style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
      >
        {format(rawDate, "d", { locale: localeId })}
      </span>
    </div>
  );
}

function EventHero({ event }: { event: PublicEventCard }) {
  const excerpt = toMetaDescription(event.deskripsi, 168);
  const metaDate = formatEventDate(event.date);
  const deadline = getDeadlineInfo(event);

  return (
    <Link
      href={`/acara/${event.slug}`}
      className="group grid h-full overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/65 transition-colors duration-300 hover:border-landing-cream/30 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow lg:grid-cols-[1.12fr_0.88fr]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-landing-surface lg:aspect-auto lg:min-h-[320px]">
        <EnvironmentBadge environment={event.environment} />
        <CapacityBadge event={event} />
        <Image
          src={imageUrl(event.fileKey)}
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 620px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <EventTag />
          <span className="font-mono text-[11px] text-landing-cream-muted">
            {format(new Date(event.date), "LLL yyyy", { locale: localeId })}
          </span>
        </div>

        <h2
          className="text-balance font-display text-2xl font-normal leading-[1.08] tracking-[-0.02em] text-landing-cream transition-colors group-hover:text-landing-lamp-glow sm:text-[2rem]"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
        >
          {event.judul}
        </h2>

        {excerpt && (
          <p className="line-clamp-3 text-pretty text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
            {excerpt}
          </p>
        )}

        <div className="mt-auto space-y-2 pt-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-landing-cream-soft">
            <span className="inline-flex items-center gap-1.5">
              <IconCalendarWeek
                aria-hidden
                className="size-4 shrink-0 text-landing-lamp-glow"
              />
              {metaDate}
            </span>
            <span className="inline-flex items-center gap-1.5 text-landing-cream-muted">
              <IconMapPin
                aria-hidden
                className="size-4 shrink-0 text-landing-lamp-glow"
              />
              Masuk untuk detail lokasi
            </span>
          </div>

          <span
            className={`inline-flex max-w-full items-center gap-1.5 rounded-full border border-landing-border bg-landing-bg/55 px-2.5 py-1 ${deadline.textClass}`}
          >
            <span
              aria-hidden="true"
              className={`size-1.5 shrink-0 rounded-full ${deadline.dotClass}`}
            />
            <span className="line-clamp-1 font-mono text-[10px]">
              {deadline.copy}
            </span>
          </span>

          <span className="inline-flex items-center gap-2 pt-1 text-xs font-medium text-landing-cream">
            Lihat detail acara
            <span className="flex size-7 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy transition-transform duration-300 group-hover:translate-x-0.5">
              <IconArrowUpRight aria-hidden className="size-3.5" />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

function EventSidebarList({ items }: { items: PublicEventCard[] }) {
  return (
    <aside className="flex h-full flex-col rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-2 border-b border-landing-border pb-3">
        <h2 className="font-display text-lg font-medium tracking-[-0.015em] text-landing-cream">
          Agenda lain
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-landing-cream-muted">
          {items.length} acara
        </span>
      </div>

      <ol className="flex flex-1 flex-col justify-between">
        {items.map((event, index) => (
          <li
            key={event.id}
            className="border-b border-landing-border last:border-b-0"
          >
            <Link
              href={`/acara/${event.slug}`}
              className="group flex items-start gap-3 rounded-lg py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-surface"
            >
              <div className="flex flex-col items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] font-semibold tracking-[0.08em] text-landing-lamp-glow/75"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <EventDateTile date={event.date} />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <EventTag />
                <h3 className="line-clamp-2 text-[13px] font-medium leading-snug text-landing-cream transition-colors group-hover:text-landing-lamp-glow">
                  {event.judul}
                </h3>
                <span className="block font-mono text-[10px] text-landing-cream-muted">
                  {formatEventDate(event.date)}
                </span>
                <EventStatus event={event} />
              </div>
              <IconArrowUpRight
                aria-hidden
                className="mt-0.5 size-3.5 shrink-0 text-landing-cream-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-landing-cream"
              />
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}

function EventCard({ event }: { event: PublicEventCard }) {
  return (
    <Link
      href={`/acara/${event.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/65 transition-colors duration-300 hover:border-landing-cream/30 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-landing-surface">
        <EnvironmentBadge environment={event.environment} />
        <CapacityBadge event={event} />
        <Image
          src={imageUrl(event.fileKey)}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 320px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute bottom-2.5 left-2.5 z-10">
          <EventDateTile date={event.date} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <EventTag />
          <span className="font-mono text-[10px] text-landing-cream-muted">
            {formatEventDate(event.date)}
          </span>
        </div>

        <h3 className="mt-2 line-clamp-2 font-display text-lg font-medium leading-[1.2] tracking-[-0.015em] text-landing-cream transition-colors group-hover:text-landing-lamp-glow">
          {event.judul}
        </h3>

        <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-landing-cream-muted">
          <IconMapPin
            aria-hidden
            className="size-3.5 shrink-0 text-landing-lamp-glow"
          />
          Masuk untuk detail lokasi
        </p>

        <div className="mt-auto space-y-2 pt-3">
          <EventStatus event={event} />
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-landing-cream-muted transition-colors group-hover:text-landing-cream">
            Lihat detail
            <IconArrowRight
              aria-hidden
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function PublicEventsEditorial({ items }: { items: PublicEventCard[] }) {
  const reduced = Boolean(useReducedMotion());

  const [hero, ...rest] = items;
  if (!hero) return null;

  const sidebar = rest.slice(0, 3);
  const grid = rest.slice(3);

  return (
    <div className="space-y-5">
      <div
        className={
          sidebar.length > 0
            ? "grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)]"
            : "grid grid-cols-1 gap-4"
        }
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <EventHero event={hero} />
        </motion.div>

        {sidebar.length > 0 && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full min-w-0"
          >
            <EventSidebarList items={sidebar} />
          </motion.div>
        )}
      </div>

      {grid.length > 0 && (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {grid.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <EventCard event={event} />
            </motion.div>
          ))}
        </div>
      )}

      <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 pt-1 text-center text-xs text-landing-cream-muted">
        <Link
          href="/berita"
          className="inline-flex items-center gap-1.5 font-medium text-landing-lamp-glow underline decoration-landing-lamp-glow/35 underline-offset-4 transition-colors hover:decoration-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
        >
          <IconArrowUpRight aria-hidden className="size-3.5" />
          Baca kabar terbaru
        </Link>
        <span>dari pengurus PPI Bartın.</span>
      </p>
    </div>
  );
}
