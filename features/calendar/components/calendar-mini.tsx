"use client";

import { DayPicker, type DayButtonProps } from "react-day-picker";
import { id } from "date-fns/locale/id";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { hasEventOnDate } from "@/utils/calendar-utils";
import type { CalendarEvent } from "@/types/calendar";

type Props = {
  selectedDate: Date;
  onSelect: (date: Date) => void;
  events: CalendarEvent[];
};

function DotDayButton({
  day,
  modifiers,
  className,
  ...buttonProps
}: DayButtonProps) {
  return (
    <button
      {...buttonProps}
      type="button"
      data-selected={modifiers.selected ? "true" : undefined}
      className={cn(
        className,
        modifiers.selected &&
          "font-semibold text-landing-cream hover:bg-landing-burgundy-hover active:bg-landing-burgundy-hover",
      )}
    >
      <span className="relative inline-flex items-center justify-center">
        <span>{day.date.getDate()}</span>
        {modifiers.hasEvent && (
          <span
            className={cn(
              "absolute top-full left-1/2 mb-1 block size-1.25 -translate-x-1/2 rounded-full",
              modifiers.selected ? "bg-landing-cream" : "bg-landing-lamp-glow",
            )}
          />
        )}
      </span>
    </button>
  );
}

export const CalendarMini = ({ selectedDate, onSelect, events }: Props) => {
  return (
    <DayPicker
      mode="single"
      selected={selectedDate}
      onSelect={(date) => date && onSelect(date)}
      locale={id}
      showOutsideDays={false}
      className="rounded-2xl border border-landing-border bg-landing-surface/70 p-4"
      classNames={{
        root: "w-full",
        months: "flex flex-col",
        month: "flex flex-col w-full",
        nav: "flex items-center justify-between mb-3",
        button_previous:
          "flex items-center justify-center size-8 rounded-full border border-landing-border bg-landing-bg/70 p-0 text-landing-cream-muted hover:text-landing-fg active:text-landing-fg transition-colors",
        button_next:
          "flex items-center justify-center size-8 rounded-full border border-landing-border bg-landing-bg/70 p-0 text-landing-cream-muted hover:text-landing-fg active:text-landing-fg transition-colors",
        month_caption: "flex items-center justify-center",
        caption_label:
          "font-display text-base font-medium text-landing-fg tracking-[-0.01em] select-none",
        month_grid: "",
        weekdays: "grid grid-cols-7",
        weekday:
          "text-center font-mono text-[10px] uppercase tracking-[0.1em] text-landing-cream-muted py-1.5 select-none",
        week: "grid grid-cols-7",
        day: "flex items-center justify-center h-9 text-center select-none data-selected:bg-landing-burgundy data-selected:rounded-xl",
        day_button:
          "h-9 w-full text-sm text-landing-fg-soft rounded-xl hover:bg-landing-bg/70 active:bg-landing-bg transition-colors data-selected:text-landing-cream data-selected:hover:bg-landing-burgundy-hover",
        today: "ring-1 ring-landing-lamp-glow/70 rounded-xl",
        outside: "text-landing-cream-muted opacity-40",
        disabled: "text-landing-cream-muted opacity-40",
        hidden: "invisible",
      }}
      formatters={{
        formatCaption: (date) =>
          date.toLocaleDateString("id-ID", {
            month: "long",
            year: "numeric",
          }),
      }}
      components={{
        DayButton: DotDayButton,
        Chevron: ({ orientation }) => {
          if (orientation === "left") {
            return <IconChevronLeft className="size-4" />;
          }
          return <IconChevronRight className="size-4" />;
        },
      }}
      modifiers={{
        hasEvent: (date) => hasEventOnDate(events, date),
      }}
    />
  );
};
