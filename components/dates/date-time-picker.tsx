"use client";

import { useState } from "react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { IconCalendar } from "@tabler/icons-react";
import type { Matcher } from "react-day-picker";

type TDateTimePickerProps = {
  value?: Date | null;
  onChange: (value: Date | null) => void;
  disabled?: Matcher | Matcher[];
  placeholder?: string;
};

export function DateTimePicker({
  value,
  onChange,
  disabled,
  placeholder = "Pilih tanggal & waktu",
}: TDateTimePickerProps) {
  const [open, setOpen] = useState(false);
  const selected = value ?? undefined;
  const timeValue = selected ? format(selected, "HH:mm") : "";

  const combine = (date: Date, time: string) => {
    const d = new Date(date);
    if (time) {
      const [h, m] = time.split(":").map(Number);
      if (!isNaN(h)) d.setHours(h, isNaN(m) ? 0 : m, 0, 0);
    }
    return d;
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className={cn(
            "w-full justify-start gap-2 font-normal",
            !selected && "text-muted-foreground",
          )}
        >
          <IconCalendar className="size-4 shrink-0" />
          <span className="truncate">
            {selected
              ? format(selected, "d MMM yyyy · HH:mm", { locale: idLocale })
              : placeholder}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <div className="flex max-sm:flex-col">
          <Calendar
            mode="single"
            selected={selected}
            defaultMonth={selected}
            disabled={disabled}
            onSelect={(d) => {
              if (!d) return;
              onChange(combine(d, timeValue));
            }}
          />
          <div className="flex items-center gap-2 border-t p-3 sm:border-l sm:border-t-0">
            <label className="text-xs font-medium text-muted-foreground">
              Jam
            </label>
            <Input
              type="time"
              value={timeValue}
              onChange={(e) => {
                if (!selected) return;
                onChange(combine(selected, e.target.value));
              }}
              className="w-28"
            />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}