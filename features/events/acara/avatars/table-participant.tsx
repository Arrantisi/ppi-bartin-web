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
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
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
          <Avatar className="shrink-0">
            <AvatarImage src={image || ""} alt="" />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="body truncate font-semibold text-text-primary">
              {username || name || "Peserta"}
            </p>
            {name && username ? (
              <p className="footnote truncate text-text-secondary">{name}</p>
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

  return (
    <DialogPopup showCloseButton={false}>
      <DialogHeader className="items-start space-y-3">
        <DialogTitle>{judul}</DialogTitle>
        <DialogDescription>List total {participants.length} orang yang telah mendaftar</DialogDescription>
      </DialogHeader>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Input
          placeholder="Cari nama atau username..."
          aria-label="Cari peserta"
          value={(table.getColumn("user")?.getFilterValue() as string) ?? ""}
          onChange={(e) =>
            table.getColumn("user")?.setFilterValue(e.target.value)
          }
          className="w-full"
        />

        {userCreatorId === userId && (
          <Button
            variant="outline"
            onClick={handleDownload}
            className="w-full shrink-0 sm:w-auto"
          >
            Export (.csv)
          </Button>
        )}
      </div>

      <div className="max-h-64 overflow-y-auto rounded-xl border border-border">
        <Table className="table-fixed">
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="min-w-0 whitespace-normal px-3 py-2.5"
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-text-disabled"
                >
                  Tidak ada peserta yang cocok.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </DialogPopup>
  );
};
