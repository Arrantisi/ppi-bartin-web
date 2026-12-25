"use client";

import { TgetAllEvent } from "@/server/data/events";
import { HoldButtonCancel, HoldButtonJoin } from "@/components/buttons";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { IconClockOff, IconUserOff } from "@tabler/icons-react";
import { endOfDay } from "date-fns/endOfDay";
import { isBefore } from "date-fns/isBefore";

interface EventActionButtonProps {
  event: TgetAllEvent;
  sessionUserId?: string;
  /** Gaya tombol untuk halaman detail berpalet landing. */
  appearance?: "default" | "landing";
}

const landingJoinClass =
  "h-10 w-fit rounded-full border-landing-burgundy bg-landing-burgundy px-4 py-0 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg";

const landingCancelClass =
  "h-10 w-fit rounded-full border-landing-border bg-landing-surface/65 px-4 py-0 text-xs font-medium text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg";

const landingStatusClass =
  "border-landing-border bg-landing-surface/65 text-landing-cream-muted";

export const EventActionButton = ({
  event,
  sessionUserId,
  appearance = "default",
}: EventActionButtonProps) => {
  const isLanding = appearance === "landing";
  const myParticipation = event.participants.find(
    (p) => p.user.id === sessionUserId,
  );
  const isJoined = !!myParticipation;
  const capacityFull = event.participants.length >= event.maxCapacity;
  const isExpired = isBefore(endOfDay(event.batasDaftar), new Date());

  if (isJoined) {
    return (
      <div className="flex justify-end">
        <HoldButtonCancel
          eventId={event.id}
          participantId={myParticipation.id}
          slug={event.slug}
          className={isLanding ? landingCancelClass : undefined}
          progressClassName="bg-danger/20"
        />
      </div>
    );
  }

  if (isExpired) {
    return (
      <div className="flex justify-end">
        <StatusBadge
          className={cn(
            isLanding ? landingStatusClass : "text-info border-info gap-1.5",
          )}
        >
          <IconClockOff className="h-3.5 w-3.5" />
          <span>Pendaftaran Berakhir</span>
        </StatusBadge>
      </div>
    );
  }

  if (capacityFull) {
    return (
      <div className="flex justify-end">
        <StatusBadge
          className={cn(
            isLanding ? landingStatusClass : "text-warning border-warning gap-1.5",
          )}
        >
          <IconUserOff className="h-3.5 w-3.5" />
          <span>Kapasitas Penuh</span>
        </StatusBadge>
      </div>
    );
  }

  return (
    <div className="flex justify-end">
      <HoldButtonJoin
        eventId={event.id}
        slug={event.slug}
        className={isLanding ? landingJoinClass : undefined}
        progressClassName={isLanding ? "bg-landing-cream/25" : undefined}
      >
        Tahan untuk daftar
      </HoldButtonJoin>
    </div>
  );
};

const StatusBadge = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      buttonVariants({
        variant: "outline",
        className:
          "inline-flex w-fit text-center text-sm rounded-full capitalize py-2.5 px-3",
      }),
      className,
    )}
  >
    {children}
  </div>
);
