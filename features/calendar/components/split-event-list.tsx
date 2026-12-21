"use client";

import Link from "next/link";
import { format } from "date-fns";
import { id } from "date-fns/locale/id";
import { cn } from "@/lib/utils";
import { CategoryDot } from "./category-dot";
import {
  formatDateHeader,
  sortEventsByDate,
  getEventsForDate,
  groupEventsByDate,
} from "@/utils/calendar-utils";
import type { CalendarEvent, ViewType } from "@/types/calendar";

type Props = {
  selectedDate: Date;
  view: ViewType;
  onViewChange: (view: ViewType) => void;
  participantEvents: CalendarEvent[];
  className?: string;
};

function ParticipantEventRow({ event }: { event: CalendarEvent }) {
  const time = event.time || format(event.date, "HH:mm");
  return (
    <Link
      href={`/home/acara/${event.slug}`}
      className="group flex min-h-11 w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-landing-bg/55 active:bg-landing-bg"
    >
      <span className="mt-0.5 flex items-center gap-3">
        <CategoryDot category={event.category} />
        <span className="w-10 shrink-0 font-mono text-xs leading-[1.4] tabular-nums text-landing-cream-muted">
          {time}
        </span>
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-landing-fg transition-colors group-hover:text-landing-lamp-glow">
          {event.title}
        </p>
      </div>
    </Link>
  );
}

function ParticipantDaily({
  events,
}: {
  events: CalendarEvent[];
}) {
  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
        <p className="text-sm text-landing-cream-muted">
          Belum terdaftar di event pada tanggal ini
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-landing-border">
      {events.map((event) => (
        <ParticipantEventRow key={event.id} event={event} />
      ))}
    </div>
  );
}

function ParticipantAgenda({
  events,
}: {
  events: CalendarEvent[];
}) {
  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
        <p className="text-sm text-landing-cream-muted">
          Belum terdaftar di event
        </p>
      </div>
    );
  }

  const grouped = groupEventsByDate(events);
  const sorted = [...grouped.entries()].sort(([a], [b]) =>
    a.localeCompare(b),
  );

  return (
    <div>
      {sorted.map(([dateKey, dateEvents]) => (
        <div key={dateKey}>
          <div className="border-b border-landing-border bg-landing-bg/45 px-4 py-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-landing-cream-muted">
              {format(new Date(dateKey + "T00:00:00"), "d MMMM yyyy", {
                locale: id,
              })}
            </p>
          </div>
          <div className="divide-y divide-landing-border">
            {sortEventsByDate(dateEvents).map((event) => (
              <ParticipantEventRow key={event.id} event={event} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export const SplitEventList = ({
  selectedDate,
  view,
  onViewChange,
  participantEvents,
  className,
}: Props) => {
  const participantDaily = sortEventsByDate(
    getEventsForDate(participantEvents, selectedDate),
  );

  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-landing-border bg-landing-bg/45 px-4 py-3">
        <p className="font-mono text-xs leading-[1.4] tracking-normal text-landing-cream-muted">
          {formatDateHeader(selectedDate)}
        </p>
        <div className="flex rounded-xl border border-landing-border bg-landing-surface/80 p-0.5">
          <button
            type="button"
            onClick={() => onViewChange("daily")}
            className={cn(
              "rounded-lg px-3 py-1 text-xs font-medium transition-colors",
              view === "daily"
                ? "bg-landing-burgundy text-landing-cream"
                : "text-landing-cream-muted hover:text-landing-fg",
            )}
          >
            Harian
          </button>
          <button
            type="button"
            onClick={() => onViewChange("agenda")}
            className={cn(
              "rounded-lg px-3 py-1 text-xs font-medium transition-colors",
              view === "agenda"
                ? "bg-landing-burgundy text-landing-cream"
                : "text-landing-cream-muted hover:text-landing-fg",
            )}
          >
            Agenda
          </button>
        </div>
      </div>

      <div className="px-4 pt-4 pb-2">
        <h4 className="font-display text-base font-medium text-landing-fg">
          Event Terdaftar
        </h4>
      </div>

      {view === "daily" ? (
        <ParticipantDaily events={participantDaily} />
      ) : (
        <ParticipantAgenda events={participantEvents} />
      )}
    </div>
  );
};
