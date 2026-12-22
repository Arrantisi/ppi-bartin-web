/* eslint-disable react-hooks/incompatible-library */
"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { IconDownload, IconSearch, IconUsers } from "@tabler/icons-react";
import { useState } from "react";

import { Tparticipants } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DialogDescription,
  DialogHeader,
  DialogPopup,
  DialogTitle,
} from "@/components/animate-ui/components/base/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth/client";

type TparticipantRow = Tparticipants[number];

const columns: ColumnDef<TparticipantRow>[] = [
  {
    accessorKey: "user",
    header: "Profile",
    filterFn: (row, columnId, filterValue: string) => {
      const user = row.getValue(columnId) as TparticipantRow["user"];
      const search = filterValue.toLowerCase();

      return (
        user.name?.toLowerCase().includes(search) ||
        user.username?.toLowerCase().includes(search) ||
        false
      );
    },
    cell: ({ row }) => {
      const { image, name, username } = row.original.user;
      const initials = (name || username || "?")
        .trim()
        .slice(0, 2)
        .toUpperCase();

      return (
        <div className="flex min-w-0 items-center gap-3">
          <span className="w-5 shrink-0 text-right font-mono text-[11px] text-landing-cream-muted">
            {String(row.index + 1).padStart(2, "0")}
          </span>
          <Avatar className="size-9 shrink-0 border border-landing-border">
            <AvatarImage src={image || ""} alt="" />
            <AvatarFallback className="bg-landing-burgundy font-mono text-[11px] font-semibold text-landing-cream">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="truncate text-sm font-medium text-landing-fg">
              {username || name || "Peserta"}
            </p>
            {name && username ? (
              <p className="truncate text-xs text-landing-cream-muted">
                {name}
              </p>
            ) : null}
          </div>
        </div>
      );
    },
  },
];

type DialogTableParticipantProps = {
  participants: Tparticipants;
  eventId: string;
  judul: string;
  userCreatorId: string;
};

export const DialogTableParticipant = ({
  userCreatorId,
  judul,
  eventId,
  participants,
}: DialogTableParticipantProps) => {
  const [columnFilters, setColumnFilter] = useState<ColumnFiltersState>([]);

  const { data: session } = authClient.useSession();
  const userId = session?.user.id;

  const table = useReactTable({
    data: participants ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnFiltersChange: setColumnFilter,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      columnFilters,
    },
  });

  const handleDownload = () => {
    window.location.href = `/api/export/participants?eventId=${eventId}`;
  };

  const rows = table.getRowModel().rows;

  return (
    <DialogPopup showCloseButton className="sm:max-w-lg">
      <DialogHeader className="items-start gap-2 pr-8 text-left">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-landing-cream-muted">
            <IconUsers className="size-3.5 text-landing-lamp-glow" aria-hidden />
            Daftar Peserta
          </span>
          <span className="rounded-full border border-landing-border bg-landing-bg/70 px-2 py-0.5 font-mono text-[10px] text-landing-fg">
            {participants.length} terdaftar
          </span>
        </div>
        <DialogTitle className="line-clamp-2">{judul}</DialogTitle>
        <DialogDescription>
          Anggota PPI Bartın yang sudah mendaftar pada kegiatan ini.
        </DialogDescription>
      </DialogHeader>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <IconSearch
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-landing-cream-muted"
          />
          <Input
            placeholder="Cari nama atau username..."
            aria-label="Cari peserta"
            value={(table.getColumn("user")?.getFilterValue() as string) ?? ""}
            onChange={(e) =>
              table.getColumn("user")?.setFilterValue(e.target.value)
            }
            className="h-10 w-full rounded-xl border-landing-border bg-landing-bg/70 pl-10 text-landing-fg placeholder:text-landing-cream-muted focus-visible:border-landing-fg/30 focus-visible:ring-landing-lamp-glow"
          />
        </div>

        {userCreatorId === userId && (
          <Button
            variant="outline"
            onClick={handleDownload}
            className="h-10 w-full shrink-0 rounded-full border-landing-border bg-landing-bg/70 px-4 text-xs font-medium text-landing-fg hover:border-landing-fg/25 hover:bg-landing-bg sm:h-10 sm:w-auto"
          >
            <IconDownload className="size-4" aria-hidden />
            Export CSV
          </Button>
        )}
      </div>

      <div className="max-h-72 overflow-y-auto rounded-2xl border border-landing-border bg-landing-bg/45">
        {rows.length > 0 ? (
          <ul className="divide-y divide-landing-border">
            {rows.map((row) => (
              <li
                key={row.id}
                className="px-3.5 py-2.5 transition-colors hover:bg-landing-bg/70"
              >
                {row.getVisibleCells().map((cell) => (
                  <div key={cell.id} className="min-w-0">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </div>
                ))}
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center gap-1.5 px-4 py-10 text-center">
            <IconUsers
              className="size-6 text-landing-cream-muted/60"
              aria-hidden
            />
            <p className="text-sm font-medium text-landing-fg">
              Tidak ada peserta yang cocok
            </p>
            <p className="text-xs text-landing-cream-muted">
              Coba kata kunci nama atau username yang lain.
            </p>
          </div>
        )}
      </div>
    </DialogPopup>
  );
};
