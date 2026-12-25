"use client";

import Image from "next/image";
import Link from "next/link";
import { differenceInCalendarDays, format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { IconMapPin, IconUsers } from "@tabler/icons-react";
import {
  Dialog,
  DialogTrigger,
} from "@/components/animate-ui/components/base/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
} from "@/components/ui/carousel";
import { EventActionButton } from "@/features/events/acara/action-button-event";
import AvatarParticipant from "@/features/events/acara/avatars/avatar-participant";
import { DialogTableParticipant } from "@/features/events/acara/avatars/table-participant";
import { HomeEmptyVector } from "@/features/home/home-empty-vector";
import { useEventsHome } from "@/hooks/use-events";
import { authClient } from "@/lib/auth/client";
import { cn } from "@/lib/utils";
import type { TgetAllEvent } from "@/server/data/events";
import { formatDateTime } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";

function HomeEventSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat kegiatan terbaru"
      className="overflow-hidden rounded-xl border border-landing-border bg-landing-bg/70"
    >
      <div className="h-52 w-full animate-pulse bg-landing-border" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-20 animate-pulse rounded bg-landing-border" />
        <div className="h-5 w-3/4 animate-pulse rounded bg-landing-border" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-landing-border" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-7 w-20 animate-pulse rounded-full bg-landing-border" />
          <div className="h-9 w-32 animate-pulse rounded-full bg-landing-border" />
        </div>
      </div>
      <span className="sr-only">Memuat kegiatan terbaru…</span>
    </div>
  );
}

function HomeEventCard({
  event,
  sessionUserId,
}: {
  event: TgetAllEvent;
  sessionUserId?: string;
}) {
  const isJoined = Boolean(
    sessionUserId &&
      event.participants.some((p) => p.user.id === sessionUserId),
  );
  const isFull = event.participants.length >= event.maxCapacity;
  const deadlineDate = new Date(event.batasDaftar);
  const daysLeft = differenceInCalendarDays(deadlineDate, new Date());
  const isClosed = isFull || daysLeft < 0;
  const rawDate = new Date(event.date);

  const metaDate =
    rawDate.getHours() === 0 && rawDate.getMinutes() === 0
      ? format(rawDate, "EEEE, d LLL yyyy", { locale: localeId })
      : formatDateTime(rawDate);

  const deadlineLabel =
    deadlineDate.getHours() === 0 && deadlineDate.getMinutes() === 0
      ? format(deadlineDate, "E, d LLL", { locale: localeId })
      : formatDateTime(deadlineDate);

  const deadlineCopy = isClosed
    ? "Pendaftaran Berakhir"
    : daysLeft <= 1
      ? "Pendaftaran ditutup hari ini"
      : daysLeft <= 3
        ? `Daftar sebelum ${deadlineLabel} (${daysLeft} hari lagi)`
        : `Daftar sebelum ${deadlineLabel}`;

  const deadlineTone = isClosed
    ? "text-landing-cream-muted"
    : daysLeft <= 1
      ? "text-danger"
      : daysLeft <= 7
        ? "text-warning"
        : "text-landing-leaf-light";

  const deadlineDot = isClosed
    ? "bg-landing-cream-muted"
    : daysLeft <= 1
      ? "bg-danger"
      : daysLeft <= 7
        ? "bg-warning"
        : "bg-landing-leaf-light";

  return (
    <Dialog>
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-landing-border bg-landing-surface/75 transition-colors hover:border-landing-fg/25">
        <Link
          href={`/home/acara/${event.slug}`}
          className="group flex grow flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
        >
          <div className="relative h-54 w-full overflow-hidden bg-landing-surface">
            <Image
              src={imageUrl(event.fileKey)}
              alt={event.judul}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />

            {/* Tile Tanggal Kalender */}
            <span className="absolute top-3 left-3 flex w-11 flex-col overflow-hidden rounded-lg border border-landing-ink/20 bg-landing-cream text-center">
              <span className="bg-landing-burgundy py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-landing-cream">
                {format(rawDate, "LLL", { locale: localeId })}
              </span>
              <span className="py-1 font-display text-base font-bold leading-none text-landing-ink">
                {format(rawDate, "d")}
              </span>
            </span>

            {/* Badge Kapasitas & Environment */}
            <div className="absolute top-3 right-3 inline-flex items-center gap-1.5">
              {event.environment && event.environment !== "production" && (
                <span className="rounded-md border border-landing-cream/20 bg-landing-ink/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-landing-cream backdrop-blur-xs">
                  {event.environment === "local" ? "LOCAL" : "PREVIEW"}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/90 px-2.5 py-1 font-mono text-[11px] font-medium text-landing-fg backdrop-blur-xs">
                <IconUsers className="size-3.5 text-landing-lamp-glow" />
                {event.participants.length}/{event.maxCapacity}
              </span>
            </div>
          </div>

          <div className="flex grow flex-col space-y-2 p-4">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-landing-lamp-glow">
              {metaDate}
            </p>

            <h3 className="mb-auto line-clamp-2 font-display text-lg font-medium leading-snug tracking-[-0.015em] text-landing-fg transition-colors group-hover:text-landing-lamp-glow">
              {event.judul}
            </h3>

            <p className="inline-flex items-center gap-1.5 text-xs text-landing-cream-muted">
              <IconMapPin
                aria-hidden
                className="size-3.5 shrink-0 text-landing-cream-muted"
              />
              <span className="line-clamp-1">{event.lokasi}</span>
            </p>

            <div
              className={cn(
                "inline-flex items-center gap-1.5 font-mono text-[11px]",
                deadlineTone,
              )}
            >
              <span
                aria-hidden
                className={cn("size-1.5 shrink-0 rounded-full", deadlineDot)}
              />
              <span className="line-clamp-1">{deadlineCopy}</span>
            </div>
          </div>
        </Link>

        <div className="flex items-center justify-between gap-3 border-t border-landing-border px-4 py-3">
          <DialogTrigger className="cursor-pointer rounded-full px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow">
            <AvatarParticipant
              participant={event.participants.map((data) => ({
                image: data.user.image || "",
              }))}
              avatarClassName="border-2 border-landing-surface"
              fallbackClassName="bg-landing-burgundy text-landing-cream text-[10px]"
            />
          </DialogTrigger>

          {isClosed && !isJoined ? (
            <span className="font-mono text-xs font-medium text-landing-cream-muted">
              Ditutup
            </span>
          ) : (
            <EventActionButton
              event={event}
              sessionUserId={sessionUserId}
              appearance="landing"
            />
          )}
        </div>
      </article>

      <DialogTableParticipant
        userCreatorId={event.creator.id}
        judul={event.judul}
        participants={event.participants}
        eventId={event.id}
      />
    </Dialog>
  );
}

export const RenderAcara = () => {
  const { data, isLoading } = useEventsHome();
  const { data: session } = authClient.useSession();

  if (isLoading) {
    return <HomeEventSkeleton />;
  }

  if (!data || data.length === 0) {
    return <HomeEmptyVector kind="Acara" />;
  }

  return (
    <Carousel
      autoplay
      autoplayDelay={5000}
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-3">
        {data.slice(0, 3).map((event) => (
          <CarouselItem key={event.slug} className="basis-full pl-3">
            <HomeEventCard event={event} sessionUserId={session?.user.id} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselDots />
    </Carousel>
  );
};
