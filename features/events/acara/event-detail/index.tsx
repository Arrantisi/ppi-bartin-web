"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import parse from "html-react-parser";
import linkifyHtml from "linkify-html";
import { sanitizeArticleHtml } from "@/utils/sanitize-rich-text";
import { differenceInCalendarDays, endOfDay, isBefore } from "date-fns";
import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconCalendarWeek,
  IconChevronRight,
  IconClock,
  IconDots,
  IconEye,
  IconMapPin,
  IconUsers,
  IconX,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { toast } from "sonner";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { AlertDEelete } from "@/components/shared/confirm-delete-dialog";
import { DrawerOpsi } from "@/components/shared/content-actions-drawer";
import { SharePopover } from "@/components/shared/share-popover";
import {
  Dialog,
  DialogClose,
  DialogPopup,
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
            <div className="mt-8 aspect-[16/9] w-full rounded-3xl border-2 border-landing-border bg-landing-surface/70 motion-safe:animate-pulse" />
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-20 rounded-2xl border border-landing-border bg-landing-surface/60 motion-safe:animate-pulse"
                />
              ))}
            </div>
            <div className="mx-auto mt-10 max-w-3xl space-y-3">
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
        "Tekan dan tahan tombol daftar di bawah untuk mengakses detail ini.",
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

          <motion.figure
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mt-8 overflow-hidden rounded-3xl border-2 border-landing-border bg-landing-surface"
          >
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={imageUrl(data.fileKey)}
                alt={data.judul}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
            <button
              type="button"
              aria-label="Perbesar gambar acara"
              onClick={() => setIsOpenImageDialog(true)}
              className="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full border border-landing-border bg-landing-bg/85 text-landing-fg transition-colors hover:border-landing-fg/25 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
            >
              <IconEye className="size-4" aria-hidden />
            </button>
          </motion.figure>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            <div className="flex items-start gap-3 rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75 text-landing-lamp-glow">
                <IconCalendarWeek className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 space-y-1">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-landing-cream-muted">
                  Tanggal acara
                </p>
                <p className="text-sm leading-relaxed text-landing-fg">
                  {formatDateTime(new Date(data.date))}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75 text-landing-lamp-glow">
                <IconMapPin className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 space-y-1">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-landing-cream-muted">
                  Lokasi
                </p>
                <p className="text-sm leading-relaxed break-words text-landing-fg">
                  {renderLokasiContent()}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75 text-landing-lamp-glow">
                <IconUsers className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 space-y-1">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-landing-cream-muted">
                  Kuota peserta
                </p>
                <p className="text-sm leading-relaxed text-landing-fg">
                  {data.participants.length} / {data.maxCapacity} peserta
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75 text-landing-lamp-glow">
                <IconClock className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 space-y-1">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-landing-cream-muted">
                  Batas pendaftaran
                </p>
                <p
                  className={cn(
                    "text-sm leading-relaxed",
                    isClosed
                      ? "text-landing-cream-muted"
                      : "text-landing-fg",
                  )}
                >
                  {formatDateTime(deadlineDate)}
                </p>
              </div>
            </div>
          </motion.div>

          {!isPublicVisitor && (
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-4"
            >
              <Dialog>
                <DialogTrigger
                  aria-label="Lihat daftar peserta"
                  className="cursor-pointer rounded-2xl px-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-surface"
                >
                  <AvatarParticipant
                    participant={participantImages}
                    avatarClassName="size-9 ring-2 ring-landing-border ring-offset-2 ring-offset-landing-surface"
                    fallbackClassName="border-landing-border bg-landing-surface text-[10px] font-medium text-landing-fg"
                  />
                </DialogTrigger>
                <DialogTableParticipant
                  userCreatorId={data.creator.id}
                  judul={data.judul}
                  participants={data.participants}
                  eventId={data.id}
                />
              </Dialog>
              <p className="text-xs text-landing-cream-muted">
                Lihat daftar peserta ({data.participants.length})
              </p>
            </motion.div>
          )}

          <div className="relative mt-10">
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

          {!isPublicVisitor ? (
            <motion.section
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-5"
            >
              <div className="space-y-1">
                <p className="font-display text-lg font-medium leading-snug tracking-[-0.01em] text-landing-fg">
                  Pendaftaran acara
                </p>
                <p className="text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
                  {isJoined
                    ? "Kamu sudah terdaftar. Gunakan tombol di samping untuk membatalkan."
                    : isClosed
                      ? deadlineCopy
                      : "Tekan dan tahan tombol di samping untuk mendaftar."}
                </p>
              </div>
              <EventActionButton
                event={data}
                sessionUserId={session?.user.id}
                appearance="landing"
              />
            </motion.section>
          ) : (
            <motion.aside
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-10 flex max-w-3xl flex-col gap-4 rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75 text-landing-lamp-glow">
                  <IconArrowUpRight aria-hidden className="size-4" />
                </span>
                <div className="space-y-1">
                  <p className="font-display text-lg font-medium leading-snug tracking-[-0.01em] text-landing-fg">
                    Ikuti acara di portal PPI Bartın
                  </p>
                  <p className="text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
                    Masuk untuk melihat lokasi, mendaftar, dan mengakses detail
                    lengkap.
                  </p>
                </div>
              </div>
              <Button
                render={<Link href="/login" />}
                size="sm"
                className="group h-9 shrink-0 self-start rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-9 sm:self-auto"
              >
                Masuk
                <span className="ml-0.5 flex size-6 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
                  <IconArrowRight
                    aria-hidden
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Button>
            </motion.aside>
          )}

          <RelatedEvents currentSlug={data.slug} hrefBase={hrefBase} />
        </article>
      </div>

      <Dialog open={isOpenImageDialog} onOpenChange={setIsOpenImageDialog}>
        <DialogPopup
          showCloseButton={false}
          className="relative border-landing-border bg-landing-surface p-4 sm:max-w-3xl"
        >
          <Image
            src={imageUrl(data.fileKey)}
            alt={data.judul}
            height={900}
            width={1600}
            className="z-0 h-auto max-h-[80svh] w-full rounded-2xl border border-landing-border object-contain"
          />
          <DialogClose
            aria-label="Tutup pratinjau gambar"
            className="absolute top-5 right-5 z-10 flex size-10 items-center justify-center rounded-full border border-landing-border bg-landing-bg/85 text-landing-fg transition-colors hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
          >
            <IconX size={16} aria-hidden />
          </DialogClose>
        </DialogPopup>
      </Dialog>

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
