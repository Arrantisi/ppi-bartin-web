"use client";

import { memo } from "react";
import { differenceInCalendarDays, format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import Image from "next/image";
import Link from "next/link";
import { IconMapPin, IconUsers } from "@tabler/icons-react";
import {
  Dialog,
  DialogTrigger,
} from "@/components/animate-ui/components/base/dialog";
import { EventActionButton } from "@/features/events/acara/action-button-event";
import AvatarParticipant from "@/features/events/acara/avatars/avatar-participant";
import { DialogTableParticipant } from "@/features/events/acara/avatars/table-participant";
import { authClient } from "@/lib/auth/client";
import { cn } from "@/lib/utils";
import type { TgetAllEvent } from "@/server/data/events";
import { formatDateTime } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";

const CardEvent = ({
  hrefBase = "/acara",
  showActions = true,
  ...props
}: TgetAllEvent & { hrefBase?: string; showActions?: boolean }) => {
  const { data: session } = authClient.useSession();
  const isJoined = Boolean(
    session?.user.id &&
      props.participants.some((p) => p.user.id === session.user.id),
  );
  const isFull = props.participants.length >= props.maxCapacity;
  const deadlineDate = new Date(props.batasDaftar);
  const daysLeft = differenceInCalendarDays(deadlineDate, new Date());
  const isClosed = isFull || daysLeft < 0;
  const rawDate = new Date(props.date);

  const metaDate =
    rawDate.getHours() === 0 && rawDate.getMinutes() === 0
      ? format(rawDate, "E, d LLL yyyy", { locale: localeId })
      : formatDateTime(rawDate);

  const deadlineLabel =
    deadlineDate.getHours() === 0 && deadlineDate.getMinutes() === 0
      ? format(deadlineDate, "E, d LLL", { locale: localeId })
      : formatDateTime(deadlineDate);

  const deadlineCopy = isFull
    ? "Kapasitas penuh"
    : isClosed
      ? "Pendaftaran berakhir"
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

  const card = (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/80 transition-colors duration-300 hover:border-landing-fg/25 hover:bg-landing-surface">
      <Link
        href={`${hrefBase}/${props.slug}`}
        className="group flex w-full grow flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
      >
        <div className="relative h-54 w-full overflow-hidden bg-landing-bg">
          <Image
            src={imageUrl(props.fileKey)}
            alt={props.judul}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 380px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />

          {/* Tile Tanggal Kalender Sobek Vektor 2D */}
          <span className="absolute top-3 left-3 flex w-12 flex-col overflow-hidden rounded-xl border-2 border-landing-ink bg-landing-cream text-center">
            <span className="bg-landing-burgundy py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-landing-cream">
              {format(rawDate, "LLL", { locale: localeId })}
            </span>
            <span className="py-1 font-display text-base font-bold leading-none text-landing-ink">
              {format(rawDate, "d")}
            </span>
          </span>

          {/* Badge Environment & Kuota */}
          <div className="absolute top-3 right-3 inline-flex items-center gap-1.5">
            {props.environment && props.environment !== "production" && (
              <span className="rounded-md border border-landing-cream/20 bg-landing-ink/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-landing-cream backdrop-blur-xs">
                {props.environment === "local" ? "LOCAL" : "PREVIEW"}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/92 px-2.5 py-1 font-mono text-[11px] font-medium text-landing-fg backdrop-blur-xs">
              <IconUsers className="size-3.5 text-landing-lamp-glow" />
              <span>
                {props.participants.length}/{props.maxCapacity}
              </span>
            </span>
          </div>
        </div>

        <div className="flex grow flex-col space-y-2.5 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-landing-lamp-glow">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-landing-burgundy"
              />
              Acara
            </span>
            <span className="font-mono text-[11px] text-landing-cream-muted">
              {metaDate}
            </span>
          </div>

          <h3 className="mb-auto line-clamp-2 font-display text-lg font-medium leading-snug tracking-[-0.015em] text-landing-fg transition-colors group-hover:text-landing-lamp-glow">
            {props.judul}
          </h3>

          <div className="inline-flex items-center gap-1.5 text-xs text-landing-cream-muted">
            <IconMapPin aria-hidden className="size-3.5 shrink-0" />
            <span className="line-clamp-1">
              {showActions ? props.lokasi : "Masuk untuk detail lokasi"}
            </span>
          </div>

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

      {showActions ? (
        <div className="flex items-center justify-between gap-3 border-t border-landing-border px-4 py-3">
          <DialogTrigger className="cursor-pointer rounded-full px-1 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow">
            <AvatarParticipant
              participant={props.participants.map((data) => ({
                image: data.user.image || "",
              }))}
              avatarClassName="border-2 border-landing-surface"
              fallbackClassName="bg-landing-burgundy text-landing-cream text-[10px]"
            />
          </DialogTrigger>
          {isClosed && !isJoined ? (
            <div className="pointer-events-none font-mono text-xs font-medium text-landing-cream-muted">
              Ditutup
            </div>
          ) : (
            <div className="w-fit">
              <EventActionButton
                event={props}
                sessionUserId={session?.user.id}
                appearance="landing"
              />
            </div>
          )}
        </div>
      ) : (
        <div className="border-t border-landing-border px-4 py-3">
          <div className="text-xs text-landing-cream-muted">
            Baca detail acara untuk informasi lengkap.
          </div>
        </div>
      )}
    </article>
  );

  if (!showActions) {
    return card;
  }

  return (
    <Dialog>
      {card}
      <DialogTableParticipant
        userCreatorId={props.creator.id}
        judul={props.judul}
        participants={props.participants}
        eventId={props.id}
      />
    </Dialog>
  );
};

export default memo(CardEvent);
