"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import parse from "html-react-parser";
import linkifyHtml from "linkify-html";
import { sanitizeArticleHtml } from "@/utils/sanitize-rich-text";
import { differenceInCalendarDays, endOfDay, format, isBefore } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconArrowsMaximize,
  IconChevronRight,
  IconClock,
  IconDots,
  IconMapPin,
  IconUsers,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { toast } from "sonner";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { AlertDEelete } from "@/components/shared/confirm-delete-dialog";
import { DrawerOpsi } from "@/components/shared/content-actions-drawer";
import { SharePopover } from "@/components/shared/share-popover";
import { ImageLightbox } from "@/components/shared/image-lightbox";
import {
  Dialog,
  DialogTrigger,
} from "@/components/animate-ui/components/base/dialog";
import { EventMissingVector } from "@/components/sections/event-detail-illustration/event-missing-vector";
import { EventActionButton } from "@/features/events/acara/action-button-event";
import AvatarParticipant from "@/features/events/acara/avatars/avatar-participant";
import { DialogTableParticipant } from "@/features/events/acara/avatars/table-participant";
import { RelatedEvents } from "./related-events";
import { useEventBySlug } from "@/hooks/use-events";
import type { TgetEventBySlug } from "@/server/data/events";
import { authClient } from "@/lib/auth/client";
import { cn } from "@/lib/utils";
import { formattedDate, formatDateTime } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";
import { getTwoWords } from "@/utils/get-twowords";

/**
 * Linkify + DOMPurify: menyatukan sanitasi artikel dan tautan lokasi.
 */
const processHtmlContent = (rawText: string, customAnchorClass?: string) => {
  const htmlWithLinks = linkifyHtml(rawText, {
    target: "_blank",
    attributes: {
      rel: "noopener noreferrer",
      ...(customAnchorClass ? { class: customAnchorClass } : {}),
    },
    validate: {
      url: (value) => /^(http|https):\/\//.test(value) || value.includes("."),
    },
  });

  return sanitizeArticleHtml(htmlWithLinks);
};

const landingShellClass =
  "landing-grain relative isolate min-h-[calc(100svh-3.5rem)] w-full overflow-hidden border-b border-landing-border bg-landing-bg";

const landingAmbientStyle: CSSProperties = {
  background:
    "radial-gradient(ellipse 54% 42% at 80% 8%, color-mix(in srgb, var(--landing-burgundy-deep) 26%, transparent) 0%, transparent 72%), radial-gradient(ellipse 44% 38% at 12% 58%, color-mix(in srgb, var(--landing-lamp-glow) 6%, transparent) 0%, transparent 70%)",
};

const landingProseStyle = {
  color: "var(--landing-cream-muted)",
  "--tw-prose-body": "var(--landing-cream-muted)",
  "--tw-prose-headings": "var(--landing-fg)",
  "--tw-prose-lead": "var(--landing-cream-muted)",
  "--tw-prose-links": "var(--landing-lamp-glow)",
  "--tw-prose-bold": "var(--landing-fg)",
  "--tw-prose-counters": "var(--landing-lamp-glow)",
  "--tw-prose-bullets": "var(--landing-lamp-glow)",
  "--tw-prose-hr": "var(--landing-border)",
  "--tw-prose-quotes": "var(--landing-fg-soft)",
  "--tw-prose-quote-borders": "var(--landing-lamp-glow)",
  "--tw-prose-captions": "var(--landing-cream-muted)",
  "--tw-prose-code": "var(--landing-lamp-glow)",
  "--tw-prose-pre-code": "var(--landing-fg)",
  "--tw-prose-pre-bg": "var(--landing-surface)",
  "--tw-prose-th-borders": "var(--landing-border)",
  "--tw-prose-td-borders": "var(--landing-border)",
} as CSSProperties;

const shareTriggerClass =
  "border-landing-border bg-landing-surface/65 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg";

const shareContentClass =
  "border-landing-border bg-landing-surface text-landing-fg";

const shareItemClass =
  "bg-landing-surface text-landing-fg hover:bg-landing-bg hover:text-landing-lamp-glow focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-surface";

function LandingAmbient() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
      style={landingAmbientStyle}
    />
  );
}

export const EventDetail = ({
  slug,
  readOnly = false,
  embedded = false,
  initialData,
}: {
  slug: string;
  readOnly?: boolean;
  embedded?: boolean;
  initialData?: TgetEventBySlug;
}) => {
  const { data: session } = authClient.useSession();
  const isPublicVisitor = readOnly || !session;
  const hrefBase = isPublicVisitor ? "/acara" : "/home/acara";
  const shellClass = embedded ? "relative w-full" : landingShellClass;
  const containerClass = embedded
    ? "relative z-10 mx-auto w-full max-w-5xl py-2 sm:py-4"
    : "relative z-10 mx-auto w-full max-w-5xl px-4 py-10 sm:py-14";
  const emptyHeightClass = embedded
    ? "min-h-[calc(100svh-14rem)] py-10"
    : "min-h-[calc(100svh-3.5rem)] px-4 py-14";

  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const [isOpenImageDialog, setIsOpenImageDialog] = useState(false);
  const [isOpenDrawer, setIsOpenDrawer] = useState(false);

  const { data, isLoading } = useEventBySlug({ slug, initialData });
  const reduced = Boolean(useReducedMotion());

  const cleanDeskripsi = useMemo(
    () => processHtmlContent(data?.deskripsi || ""),
    [data?.deskripsi],
  );

  if (isLoading) {
    return (
      <div className={shellClass}>
        {!embedded && <LandingAmbient />}
        <div
          role="status"
          aria-live="polite"
          className={containerClass}
        >
          <span className="sr-only">Memuat acara…</span>
          <div aria-hidden="true">
            <div className="h-8 w-28 rounded-full border border-landing-border bg-landing-surface/70 motion-safe:animate-pulse" />
            <div className="mt-6 h-11 w-11/12 rounded-xl bg-landing-surface/80 motion-safe:animate-pulse" />
            <div className="mt-3 h-11 w-2/3 rounded-xl bg-landing-surface/65 motion-safe:animate-pulse" />
            <div className="mt-4 flex items-center gap-2">
              <div className="h-6 w-20 rounded-full bg-landing-surface/70 motion-safe:animate-pulse" />
              <div className="h-6 w-36 rounded-full bg-landing-surface/70 motion-safe:animate-pulse" />
            </div>
            <div className="mt-6 flex items-center justify-between gap-4 border-y border-landing-border py-4">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-landing-surface motion-safe:animate-pulse" />
                <div className="space-y-2">
                  <div className="h-3 w-32 rounded bg-landing-surface motion-safe:animate-pulse" />
                  <div className="h-2.5 w-24 rounded bg-landing-surface/70 motion-safe:animate-pulse" />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="size-10 rounded-full bg-landing-surface/70 motion-safe:animate-pulse" />
                <div className="h-10 w-20 rounded-full bg-landing-surface/70 motion-safe:animate-pulse" />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-10 lg:gap-y-8">
              <div className="aspect-[16/10] w-full rounded-2xl border border-landing-border bg-landing-surface/70 motion-safe:animate-pulse sm:aspect-[16/9] lg:col-span-7" />
              <div className="rounded-2xl border border-landing-border bg-landing-surface/65 p-5 motion-safe:animate-pulse lg:col-span-5 lg:row-span-2">
                <div className="flex items-center gap-3.5">
                  <div className="h-14 w-12 rounded-xl bg-landing-surface" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-40 rounded bg-landing-surface" />
                    <div className="h-3 w-32 rounded bg-landing-surface/70" />
                  </div>
                </div>
                <div className="my-4 h-px w-full bg-landing-border" />
                <div className="space-y-2">
                  <div className="h-2.5 w-16 rounded bg-landing-surface/70" />
                  <div className="h-3.5 w-48 rounded bg-landing-surface" />
                </div>
                <div className="my-4 h-px w-full bg-landing-border" />
                <div className="space-y-2.5">
                  <div className="h-2.5 w-24 rounded bg-landing-surface/70" />
                  <div className="h-1.5 w-full rounded-full bg-landing-surface" />
                  <div className="h-9 w-full rounded-xl bg-landing-surface/70" />
                </div>
                <div className="my-4 h-px w-full bg-landing-border" />
                <div className="h-10 w-full rounded-full bg-landing-surface" />
              </div>
              <div className="space-y-3 lg:col-span-7">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div
                    key={index}
                    className={cn(
                      "h-3.5 rounded bg-landing-surface/70 motion-safe:animate-pulse",
                      index === 4 ? "w-2/3" : "w-full",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className={shellClass}>
        {!embedded && <LandingAmbient />}
        <div
          className={cn(
            "relative z-10 mx-auto flex w-full max-w-xl flex-col items-center justify-center text-center",
            emptyHeightClass,
          )}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/70 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-landing-lamp-glow"
            />
            Acara
          </span>

          <div className="mt-6">
            <EventMissingVector />
          </div>

          <h1
            className="mt-5 text-balance font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Acara <em className="italic text-landing-lamp-glow">tidak</em>{" "}
            ditemukan
          </h1>
          <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-landing-cream-muted">
            Acara dengan tautan ini mungkin sudah dihapus atau tidak tersedia.
          </p>

          <Button
            render={<Link href={hrefBase} />}
            className="group mt-6 h-10 rounded-full border-landing-burgundy bg-landing-burgundy pr-5 pl-1.5 text-sm font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-10"
          >
            <span className="mr-0.5 flex size-7 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
              <IconArrowLeft
                aria-hidden
                className="size-4 transition-transform group-hover:-translate-x-0.5"
              />
            </span>
            Kembali ke acara
          </Button>
        </div>
      </div>
    );
  }

  const myParticipation = data.participants.find(
    (p) => p.user.id === session?.user.id,
  );
  const isJoined = !!myParticipation;
  const isCapacityFull = data.participants.length >= data.maxCapacity;
  const deadlineDate = new Date(data.batasDaftar);
  const isDeadlinePassed = isBefore(endOfDay(deadlineDate), new Date());
  const daysLeft = differenceInCalendarDays(deadlineDate, new Date());
  const isClosed = isCapacityFull || isDeadlinePassed;
  const shouldGateContent = !isPublicVisitor && !isJoined;

  const deadlineCopy = isCapacityFull
    ? "Kapasitas Penuh"
    : isDeadlinePassed
      ? "Pendaftaran Berakhir"
      : daysLeft <= 1
        ? "Pendaftaran ditutup hari ini"
        : `Daftar sebelum ${formatDateTime(deadlineDate)}`;

  const deadlinePillClass = isClosed
    ? "border-landing-border bg-landing-surface/65 text-landing-cream-muted"
    : daysLeft <= 1
      ? "border-landing-burgundy-hover/60 bg-landing-burgundy/25 text-landing-fg"
      : daysLeft <= 7
        ? "border-landing-border bg-landing-surface/70 text-landing-lamp-glow"
        : "border-landing-border bg-landing-surface/65 text-landing-fg-soft";

  const deadlineDotClass = isClosed
    ? "bg-landing-cream-muted/60"
    : daysLeft <= 7
      ? "bg-landing-lamp-glow"
      : "bg-landing-leaf-light";

  const handleOpenDelete = () => {
    setIsOpenDrawer(false);
    setTimeout(() => setIsOpenAlert(true), 300);
  };

  const handleGatedClick = () => {
    toast.info("Informasi terkunci", {
      description:
        "Tekan dan tahan tombol daftar pada panel pendaftaran untuk mengakses detail ini.",
    });
  };

  // Peserta terdaftar boleh membuka tautan lokasi. User login yang belum daftar
  // melihat tautan disensor; pengunjung publik sudah ditangani di bawah.
  const renderLokasiContent = () => {
    const lokasiStr = data.lokasi || "";
    if (!lokasiStr) return "-";
    if (isPublicVisitor) {
      return (
        <span className="text-landing-cream-muted">
          Masuk untuk melihat lokasi
        </span>
      );
    }

    if (isJoined) {
      return parse(
        processHtmlContent(
          lokasiStr,
          "font-semibold text-landing-fg underline decoration-landing-lamp-glow/50 underline-offset-2 break-all hover:decoration-landing-lamp-glow",
        ),
      );
    }

    const URL_REGEX = /(https?:\/\/[^\s]+|www\.[^\s]+)/g;
    const parts = lokasiStr.split(URL_REGEX);

    return (
      <span className="break-all">
        {parts.map((part, index) => {
          if (!/^(https?:\/\/|www\.)/.test(part)) {
            return <span key={index}>{part}</span>;
          }
          return (
            <span key={index}>
              <span className="font-medium text-landing-cream-muted line-through decoration-landing-cream-muted/60">
                {part}
              </span>
              <span className="mt-0.5 block font-mono text-[0.6875rem] text-landing-cream-muted sm:mt-0">
                {" "}
                (daftar terlebih dahulu untuk mengakses)
              </span>
            </span>
          );
        })}
      </span>
    );
  };

  const participantImages = data.participants.map((p) => ({
    image: p.user.image || "",
  }));

  const eventDate = new Date(data.date);
  const eventDay = format(eventDate, "d", { locale: idLocale });
  const eventMonth = format(eventDate, "LLL", { locale: idLocale });
  const participantCount = data.participants.length;
  const remainingSeats = Math.max(0, data.maxCapacity - participantCount);
  const fillPercent =
    data.maxCapacity > 0
      ? Math.min(100, Math.round((participantCount / data.maxCapacity) * 100))
      : 0;
  const heroImageSrc = imageUrl(data.fileKey);

  return (
    <>
      <div className={shellClass}>
        {!embedded && <LandingAmbient />}
        <article className={containerClass}>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-landing-cream-muted"
            >
              <Link
                href={hrefBase}
                className="group inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/65 px-3 py-1.5 text-landing-fg transition-colors hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
              >
                <IconArrowLeft
                  aria-hidden
                  className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                />
                Acara
              </Link>
              <IconChevronRight
                aria-hidden
                className="size-3.5 shrink-0 text-landing-cream-muted/60"
              />
              <span className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-landing-cream-muted">
                Detail acara
              </span>
            </nav>

            <header className="mt-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/70 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-landing-lamp-glow">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-landing-burgundy-hover"
                  />
                  Acara
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em]",
                    deadlinePillClass,
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      deadlineDotClass,
                    )}
                  />
                  {deadlineCopy}
                </span>
              </div>

              <h1
                className="mt-4 max-w-4xl text-balance wrap-anywhere font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl lg:text-[2.85rem]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
              >
                {data.judul}
              </h1>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-landing-border py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar className="size-10 shrink-0 ring-2 ring-landing-border ring-offset-2 ring-offset-landing-bg">
                    <AvatarImage src={data.creator.image || ""} />
                    <AvatarFallback className="border border-landing-border bg-landing-surface text-xs font-medium text-landing-fg">
                      {getTwoWords(data.creator.name || "PP").slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium capitalize text-landing-fg">
                      {getTwoWords(data.creator.name!)}
                    </p>
                    <p className="font-mono text-[11px] text-landing-cream-muted">
                      {formattedDate(data.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <SharePopover
                    title={data.judul}
                    sharePath={`/acara/${data.slug}`}
                    triggerClassName={shareTriggerClass}
                    contentClassName={shareContentClass}
                    itemClassName={shareItemClass}
                  />
                  {!isPublicVisitor && (
                    <Drawer open={isOpenDrawer} onOpenChange={setIsOpenDrawer}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsOpenDrawer(true)}
                        className="h-10 rounded-full border-landing-border bg-landing-surface/65 px-4 text-xs font-medium text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-10"
                      >
                        <IconDots aria-hidden />
                        Opsi
                      </Button>
                      <DrawerOpsi
                        userId={session?.user.id || ""}
                        creatorId={data.creator.id}
                        slug={data.slug}
                        title="acara"
                        onDelete={handleOpenDelete}
                      />
                    </Drawer>
                  )}
                </div>
              </div>
            </header>
          </motion.div>

          <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-10 lg:gap-y-8">
            <motion.figure
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-7"
            >
              <button
                type="button"
                onClick={() => setIsOpenImageDialog(true)}
                aria-label={`Lihat foto penuh untuk ${data.judul}`}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-landing-border bg-landing-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
                  <Image
                    src={heroImageSrc}
                    alt={data.judul}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-landing-stage-bg/45 via-landing-stage-bg/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-landing-cream/20 bg-landing-stage-bg/75 px-3 py-1.5 text-[11px] font-medium text-landing-cream backdrop-blur-md transition-all duration-200 group-hover:border-landing-cream/35 group-hover:bg-landing-stage-bg/90"
                >
                  <IconArrowsMaximize className="size-3.5 shrink-0" />
                  <span>Lihat penuh</span>
                </span>
              </button>
            </motion.figure>

            <motion.aside
              aria-label="Ringkasan dan pendaftaran acara"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden rounded-2xl border border-landing-border bg-landing-surface/70 lg:sticky lg:top-24 lg:col-span-5 lg:row-span-2"
            >
              {/* Waktu & Batas Pendaftaran */}
              <div className="flex items-start gap-3.5 p-4 sm:p-5">
                <div
                  aria-hidden="true"
                  className="flex w-12 shrink-0 flex-col items-center rounded-xl border border-landing-border bg-landing-cream py-1.5 text-center leading-none"
                >
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-landing-burgundy">
                    {eventMonth}
                  </span>
                  <span
                    className="mt-1 font-display text-xl font-medium text-landing-ink"
                    style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
                  >
                    {eventDay}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
                    Jadwal acara
                  </p>
                  <p className="mt-0.5 text-sm font-medium leading-snug text-landing-fg">
                    {formatDateTime(eventDate)}
                  </p>
                  <p
                    className={cn(
                      "mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] leading-snug",
                      isClosed
                        ? "text-landing-cream-muted/80"
                        : "text-landing-cream-muted",
                    )}
                  >
                    <IconClock
                      className="size-3.5 shrink-0 text-landing-lamp-glow"
                      aria-hidden
                    />
                    <span>Batas daftar · {formatDateTime(deadlineDate)}</span>
                  </p>
                </div>
              </div>

              {/* Lokasi */}
              <div className="flex items-start gap-3.5 border-t border-landing-border px-4 py-4 sm:px-5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/70 text-landing-lamp-glow">
                  <IconMapPin className="size-4" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
                    Lokasi
                  </p>
                  <div className="mt-0.5 text-sm leading-relaxed break-words text-landing-fg">
                    {renderLokasiContent()}
                  </div>
                </div>
              </div>

              {/* Kuota & Daftar Peserta */}
              <div className="border-t border-landing-border px-4 py-4 sm:px-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
                    <IconUsers
                      className="size-3.5 text-landing-lamp-glow"
                      aria-hidden
                    />
                    Kuota peserta
                  </span>
                  <span className="font-mono text-xs font-medium text-landing-fg">
                    {participantCount} / {data.maxCapacity}
                    <span className="ml-1.5 font-normal text-landing-cream-muted">
                      · {isCapacityFull ? "penuh" : `${remainingSeats} tersisa`}
                    </span>
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-landing-bg/85"
                >
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500 ease-out",
                      isClosed
                        ? "bg-landing-cream-muted/55"
                        : "bg-landing-burgundy-hover",
                    )}
                    style={{ width: `${fillPercent}%` }}
                  />
                </div>

                {!isPublicVisitor && (
                  <Dialog>
                    <DialogTrigger
                      aria-label={`Lihat daftar peserta (${participantCount})`}
                      className="group mt-3 flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-landing-border bg-landing-bg/45 px-3 py-2 text-left transition-colors hover:border-landing-fg/20 hover:bg-landing-bg/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-surface"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        {participantCount > 0 ? (
                          <AvatarParticipant
                            participant={participantImages}
                            avatarClassName="size-7 ring-2 ring-landing-border ring-offset-1 ring-offset-landing-surface"
                            fallbackClassName="border-landing-border bg-landing-surface text-[9px] font-medium text-landing-fg"
                          />
                        ) : (
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-landing-border bg-landing-surface text-landing-cream-muted">
                            <IconUsers className="size-3.5" aria-hidden />
                          </span>
                        )}
                        <span className="truncate text-xs font-medium text-landing-fg-soft transition-colors group-hover:text-landing-fg">
                          {participantCount > 0
                            ? `Lihat daftar peserta (${participantCount})`
                            : "Belum ada peserta"}
                        </span>
                      </div>
                      <IconChevronRight
                        aria-hidden
                        className="size-4 shrink-0 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:text-landing-fg"
                      />
                    </DialogTrigger>
                    <DialogTableParticipant
                      userCreatorId={data.creator.id}
                      judul={data.judul}
                      participants={data.participants}
                      eventId={data.id}
                    />
                  </Dialog>
                )}
              </div>

              {/* Footer Aksi Pendaftaran / Login */}
              {!isPublicVisitor ? (
                <div className="border-t border-landing-border bg-landing-bg/35 p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch">
                    <div className="space-y-0.5">
                      <p className="font-display text-base font-medium leading-snug tracking-[-0.01em] text-landing-fg">
                        Pendaftaran acara
                      </p>
                      <p className="text-xs leading-relaxed text-landing-cream-muted">
                        {isJoined
                          ? "Kamu sudah terdaftar. Tekan dan tahan untuk membatalkan."
                          : isClosed
                            ? deadlineCopy
                            : "Tekan dan tahan tombol untuk mendaftar."}
                      </p>
                    </div>
                    <EventActionButton
                      event={data}
                      sessionUserId={session?.user.id}
                      appearance="landing"
                    />
                  </div>
                </div>
              ) : (
                <div className="border-t border-landing-border bg-landing-bg/35 p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch">
                    <div className="flex items-start gap-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-landing-border bg-landing-surface text-landing-lamp-glow">
                        <IconArrowUpRight aria-hidden className="size-4" />
                      </span>
                      <div className="space-y-0.5">
                        <p className="font-display text-base font-medium leading-snug tracking-[-0.01em] text-landing-fg">
                          Ikuti acara di portal
                        </p>
                        <p className="text-xs leading-relaxed text-landing-cream-muted">
                          Masuk untuk melihat lokasi, mendaftar, dan akses
                          detail lengkap.
                        </p>
                      </div>
                    </div>
                    <Button
                      render={<Link href="/login" />}
                      size="sm"
                      className="group h-9 shrink-0 self-start rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-9 sm:self-auto lg:self-end"
                    >
                      Masuk
                      <span className="ml-0.5 flex size-6 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
                        <IconArrowRight
                          aria-hidden
                          className="size-3.5 transition-transform group-hover:translate-x-0.5"
                        />
                      </span>
                    </Button>
                  </div>
                </div>
              )}
            </motion.aside>

            <section
              aria-labelledby="event-description-heading"
              className="relative lg:col-span-7"
            >
              <div className="mb-4 flex items-center gap-3">
                <h2
                  id="event-description-heading"
                  className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-landing-cream-muted"
                >
                  Tentang acara
                </h2>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-landing-border"
                />
              </div>

              <div className="relative">
                {shouldGateContent && (
                  <button
                    type="button"
                    aria-label="Informasi terkunci, daftar untuk mengakses"
                    onClick={handleGatedClick}
                    className="absolute inset-0 z-20 h-full w-full cursor-pointer bg-transparent"
                  />
                )}
                <div
                  className={cn(
                    "prose prose-sm max-w-none wrap-anywhere text-landing-cream-muted sm:prose-base",
                    "prose-headings:font-display prose-headings:font-normal prose-headings:tracking-[-0.02em] prose-headings:text-landing-fg",
                    "prose-strong:text-landing-fg",
                    "prose-a:text-landing-lamp-glow prose-a:underline-offset-4 prose-a:decoration-landing-lamp-glow/40 hover:prose-a:decoration-landing-lamp-glow",
                    "prose-img:rounded-2xl prose-img:border prose-img:border-landing-border",
                    "prose-pre:border prose-pre:border-landing-border prose-pre:bg-landing-surface",
                    "prose-code:text-landing-lamp-glow",
                    "prose-th:text-landing-fg",
                    "prose-hr:border-landing-border",
                    "prose-blockquote:border-landing-lamp-glow/50 prose-blockquote:text-landing-fg-soft",
                    "[&_p]:block",
                  )}
                  style={landingProseStyle}
                >
                  {parse(cleanDeskripsi)}
                </div>
              </div>
            </section>
          </div>

          <RelatedEvents currentSlug={data.slug} hrefBase={hrefBase} />
        </article>
      </div>

      <ImageLightbox
        open={isOpenImageDialog}
        onOpenChange={setIsOpenImageDialog}
        src={heroImageSrc}
        alt={data.judul}
        caption={data.judul}
      />

      {!isPublicVisitor && (
        <AlertDEelete
          type="acara"
          id={data.id}
          href={hrefBase}
          open={isOpenAlert}
          onOpenChange={setIsOpenAlert}
          onClick={() => setIsOpenAlert(false)}
        />
      )}
    </>
  );
};
