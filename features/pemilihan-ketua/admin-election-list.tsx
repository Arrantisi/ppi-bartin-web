"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import {
  IconCalendar,
  IconCalendarEvent,
  IconChartBar,
  IconCheck,
  IconClock,
  IconEye,
  IconPlus,
  IconSearch,
  IconSettings,
  IconTrash,
  IconTrophy,
  IconUsers,
} from "@tabler/icons-react";

import {
  useDeleteElection,
  useElections,
  usePublishResults,
  useSetElectionStatus,
} from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { ConfirmStatusDialog } from "@/features/pemilihan-ketua/confirm-status-dialog";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const statusLabel: Record<string, string> = {
  DRAFT: "Draft",
  SCHEDULED: "Terjadwal",
  OPEN: "Dibuka",
  CLOSED: "Ditutup",
  PUBLISHED: "Dipublikasikan",
  ARCHIVED: "Arsip",
};

const statusClass: Record<string, string> = {
  DRAFT: "border-warning/40 text-warning",
  SCHEDULED: "border-info/40 text-info",
  OPEN: "border-success/40 text-success",
  CLOSED: "border-border text-text-secondary",
  PUBLISHED: "border-info/40 text-info",
  ARCHIVED: "border-border text-text-disabled",
};

const typeLabel: Record<string, string> = {
  KETUA: "Ketua",
  PASANGAN: "Pasangan",
};

const scopeLabel: Record<string, string> = {
  MEMBERS: "Semua member aktif",
  PENGURUS: "Pengurus & admin",
  CUSTOM: "Daftar pemilih kustom",
};

const ruleLabel: Record<string, string> = {
  PLURALITY: "Plurality",
  ABSOLUTE_MAJORITY: "Mayoritas >50%",
};

const STATUS_FILTERS = [
  { value: "SEMUA", label: "Semua status" },
  { value: "DRAFT", label: "Draft" },
  { value: "SCHEDULED", label: "Terjadwal" },
  { value: "OPEN", label: "Dibuka" },
  { value: "CLOSED", label: "Ditutup" },
  { value: "PUBLISHED", label: "Dipublikasikan" },
  { value: "ARCHIVED", label: "Arsip" },
];

const formatDate = (date?: Date | string | null) =>
  date
    ? format(new Date(date), "d MMM yyyy · HH:mm", { locale: idLocale })
    : "-";

function StatCard({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium tracking-wide text-text-secondary uppercase">
          {label}
        </p>
        <span className="text-accent">{icon}</span>
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold text-text-primary">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-text-secondary">{hint}</p>}
    </div>
  );
}

const AdminElectionList = () => {
  const { data, isLoading } = useElections({ includeDrafts: true });
  const elections = useMemo(() => data ?? [], [data]);
  const setStatus = useSetElectionStatus();
  const publish = usePublishResults();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("SEMUA");

  const stats = useMemo(() => {
    const count = (status: string) =>
      elections.filter((e) => e.status === status).length;
    return {
      total: elections.length,
      open: count("OPEN"),
      pending: count("DRAFT") + count("SCHEDULED"),
      published: count("PUBLISHED") + count("ARCHIVED"),
      totalVotes: elections.reduce(
        (sum, e) => sum + (e._count?.receipts ?? 0),
        0,
      ),
    };
  }, [elections]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return elections.filter((e) => {
      const matchStatus = statusFilter === "SEMUA" || e.status === statusFilter;
      const matchSearch =
        !q ||
        [e.title, e.period, e.slug]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(q));
      return matchStatus && matchSearch;
    });
  }, [elections, search, statusFilter]);

  return (
    <AdminManagementShell
      title="Pemilihan Ketua"
      description="Kelola semua pemilihan ketua PPI Bartin, pantau progres, dan publikasikan hasil."
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-text-secondary">
            {isLoading
              ? "Memuat data pemilihan..."
              : `${stats.total} pemilihan · ${filtered.length} ditampilkan`}
          </p>
          <Link
            href="/dashboard/pemilihan/create"
            className={cn(buttonVariants({ size: "sm" }))}
          >
            <IconPlus className="size-4" aria-hidden />
            Buat pemilihan
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total pemilihan"
            value={stats.total}
            hint="Semua status"
            icon={<IconCalendarEvent className="size-4" />}
          />
          <StatCard
            label="Sedang dibuka"
            value={stats.open}
            hint="Voting aktif"
            icon={<IconCheck className="size-4" />}
          />
          <StatCard
            label="Menunggu"
            value={stats.pending}
            hint="Draft & terjadwal"
            icon={<IconClock className="size-4" />}
          />
          <StatCard
            label="Suara masuk"
            value={stats.totalVotes}
            hint={`${stats.published} hasil dipublikasikan`}
            icon={<IconChartBar className="size-4" />}
          />
        </div>

        <div className="flex flex-col gap-2 p-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <IconSearch
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-disabled"
              aria-hidden
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul, masa jabatan, atau slug..."
              className="pl-9"
              aria-label="Cari pemilihan"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger
              className="w-full sm:w-52"
              aria-label="Filter status"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_FILTERS.map((f) => (
                <SelectItem key={f.value} value={f.value}>
                  {f.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <Card>
            <CardContent className="space-y-3 p-10 text-center">
              <p className="text-sm font-medium text-text-secondary">
                {elections.length === 0
                  ? "Belum ada pemilihan"
                  : "Tidak ada pemilihan yang cocok"}
              </p>
              <p className="text-xs text-text-disabled">
                {elections.length === 0
                  ? "Buat pemilihan pertama untuk mulai mengelola kandidat dan pemilih."
                  : "Coba ubah kata kunci atau filter status."}
              </p>
              {elections.length === 0 ? (
                <Link
                  href="/dashboard/pemilihan/create"
                  className={cn(buttonVariants({ size: "sm" }), "mt-1")}
                >
                  <IconPlus className="size-4" aria-hidden />
                  Buat pemilihan pertama
                </Link>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("SEMUA");
                  }}
                >
                  Reset filter
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {filtered.map((e) => {
              const candidates = e._count?.candidates ?? 0;
              const votes = e._count?.receipts ?? 0;
              const base = `/dashboard/pemilihan/${e.slug}`;
              return (
                <Card key={e.id} className="overflow-hidden">
                  <CardContent className="space-y-4 p-4">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                      <div className="min-w-0 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-semibold text-text-primary">
                            {e.title}
                          </h3>
                          <Badge
                            variant="outline"
                            className={cn("capitalize", statusClass[e.status])}
                          >
                            {statusLabel[e.status] ?? e.status}
                          </Badge>
                          <Badge variant="secondary">
                            {typeLabel[e.type] ?? e.type}
                          </Badge>
                          {e.period && (
                            <Badge variant="secondary">{e.period}</Badge>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-secondary">
                          <span className="inline-flex items-center gap-1">
                            <IconCalendar className="size-3.5" aria-hidden />
                            {formatDate(e.openAt)} → {formatDate(e.closeAt)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <IconUsers className="size-3.5" aria-hidden />
                            {scopeLabel[e.voterScope] ?? e.voterScope}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <IconTrophy className="size-3.5" aria-hidden />
                            {ruleLabel[e.winnerRule] ?? e.winnerRule}
                            {e.quorumPercent != null
                              ? ` · quorum ${e.quorumPercent}%`
                              : ""}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          <div className="rounded-lg border border-border bg-surface px-3 py-2">
                            <p className="text-xs text-text-secondary">Calon</p>
                            <p className="font-mono text-sm font-semibold text-text-primary">
                              {candidates}
                            </p>
                          </div>
                          <div className="rounded-lg border border-border bg-surface px-3 py-2">
                            <p className="text-xs text-text-secondary">Suara</p>
                            <p className="font-mono text-sm font-semibold text-text-primary">
                              {votes}
                            </p>
                          </div>
                          <div className="rounded-lg border border-border bg-surface px-3 py-2">
                            <p className="text-xs text-text-secondary">
                              Pemilih
                            </p>
                            <p className="font-mono text-sm font-semibold text-text-primary">
                              {e.eligibleCount ?? "—"}
                            </p>
                          </div>
                          <div className="rounded-lg border border-border bg-surface px-3 py-2">
                            <p className="text-xs text-text-secondary">
                              Dibuat
                            </p>
                            <p className="text-sm font-semibold text-text-primary">
                              {formatDate(e.createdAt).split(" ·")[0]}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2 lg:w-44 lg:flex-col lg:items-stretch">
                        <Link
                          href={base}
                          className={cn(
                            buttonVariants({ size: "sm", variant: "default" }),
                            "w-full justify-center",
                          )}
                        >
                          <IconSettings className="size-4" aria-hidden />
                          Kelola
                        </Link>
                        <Link
                          href={`${base}/pemilih`}
                          className={cn(
                            buttonVariants({ size: "sm", variant: "outline" }),
                            "w-full justify-center",
                          )}
                        >
                          <IconUsers className="size-4" aria-hidden />
                          Pemilih
                        </Link>
                        <Link
                          href={`${base}/hasil`}
                          className={cn(
                            buttonVariants({ size: "sm", variant: "outline" }),
                            "w-full justify-center",
                          )}
                        >
                          <IconEye className="size-4" aria-hidden />
                          Hasil
                        </Link>
                      </div>
                    </div>

                    {(e.status === "DRAFT" ||
                      e.status === "SCHEDULED" ||
                      e.status === "OPEN" ||
                      e.status === "CLOSED") && (
                      <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
                        {e.status === "DRAFT" && (
                          <div className="flex items-center gap-1">
                            <ConfirmStatusDialog
                              title="Jadwalkan pemilihan ini?"
                              description={
                                "Menjadwalkan memindahkan status dari Draft ke Terjadwal. Setelah ini tidak bisa kembali ke Draft, dan voting bisa dibuka sesuai jadwal. Pastikan calon dan jadwal sudah benar."
                              }
                              triggerLabel="Jadwalkan"
                              triggerIcon={<IconCalendar className="size-4" />}
                              confirmLabel="Ya, jadwalkan"
                              isPending={setStatus.isPending}
                              onConfirm={() =>
                                setStatus.mutate({
                                  electionId: e.id,
                                  to: "SCHEDULED",
                                })
                              }
                            />
                            <p className=" text-xs text-text-secondary">
                              Jadwalkan pemilihan → status <b>Terjadwal</b>;
                              tidak bisa kembali ke Draft.
                            </p>
                          </div>
                        )}
                        {e.status === "SCHEDULED" && (
                          <div className="flex items-center gap-1">
                            <ConfirmStatusDialog
                              title="Buka voting sekarang?"
                              description={
                                "Membuka voting memindahkan status ke Dibuka dan memberitahu anggota. Setelah ini tidak bisa kembali ke Terjadwal; untuk mengakhiri harus menutup voting. Pastikan calon, jadwal, dan daftar pemilih sudah benar."
                              }
                              triggerLabel="Buka voting"
                              confirmLabel="Ya, buka voting"
                              isPending={setStatus.isPending}
                              onConfirm={() =>
                                setStatus.mutate({
                                  electionId: e.id,
                                  to: "OPEN",
                                })
                              }
                            />
                            <p className=" text-xs text-text-secondary">
                              Buka voting → status <b>Dibuka</b> + notifikasi
                              anggota; tidak bisa kembali ke Terjadwal.
                            </p>
                          </div>
                        )}
                        {e.status === "OPEN" && (
                          <div className="flex items-center gap-1">
                            <ConfirmStatusDialog
                              title="Tutup voting sekarang?"
                              description={
                                "Menutup voting memindahkan status ke Ditutup dan menghentikan semua pemilih. Setelah ini tidak bisa membuka voting kembali; untuk hasil harus mempublikasikan hasil. Pastikan semua suara sudah masuk."
                              }
                              triggerLabel="Tutup voting"
                              triggerVariant="secondary"
                              confirmLabel="Ya, tutup voting"
                              isPending={setStatus.isPending}
                              onConfirm={() =>
                                setStatus.mutate({
                                  electionId: e.id,
                                  to: "CLOSED",
                                })
                              }
                            />
                            <p className=" text-xs text-text-secondary">
                              Tutup voting → status <b>Ditutup</b> + hentikan
                              pemilih; tidak bisa membuka voting lagi.
                            </p>
                          </div>
                        )}
                        {e.status === "CLOSED" && (
                          <div className="flex items-center gap-1">
                            <ConfirmStatusDialog
                              title="Publikasikan hasil pemilihan?"
                              description={
                                "Memublikasikan hasil memindahkan status pemilihan ke Dipublikasikan dan mengirim notifikasi ke semua anggota. Status tidak bisa dikembalikan ke Ditutup. Pastikan rekapitulasi sudah benar."
                              }
                              triggerLabel="Publikasikan hasil"
                              triggerIcon={<IconTrophy className="size-4" />}
                              confirmLabel="Ya, publikasikan"
                              isPending={publish.isPending}
                              onConfirm={() => publish.mutate(e.id)}
                            />
                            <p className=" text-xs text-text-secondary">
                              Publikasikan hasil → status <b>Dipublikasikan</b>{" "}
                              + notifikasi; tidak bisa kembali ke Ditutup.
                            </p>
                          </div>
                        )}

                        {e.status === "DRAFT" && (
                          <div className="ml-auto">
                            <DeleteElectionDialog
                              electionId={e.id}
                              electionTitle={e.title}
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </AdminManagementShell>
  );
};

export default AdminElectionList;

function DeleteElectionDialog({
  electionId,
  electionTitle,
}: {
  electionId: string;
  electionTitle: string;
}) {
  const [open, setOpen] = useState(false);
  const deleteElection = useDeleteElection();

  return (
    <AlertDialog open={open} onOpenChange={(next) => setOpen(next)}>
      <AlertDialogTrigger render={<Button size="sm" variant="destructive" />}>
        <IconTrash className="size-4" />
        Hapus
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Hapus pemilihan ini?</AlertDialogTitle>
          <AlertDialogDescription>
            Pemilihan &ldquo;{electionTitle}&rdquo; akan dihapus permanen
            bersama calon, pemilih, dan suara. Aksi ini tidak bisa dibatalkan.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteElection.isPending}>
            Batal
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => deleteElection.mutate(electionId)}
            disabled={deleteElection.isPending}
          >
            {deleteElection.isPending ? "Menghapus..." : "Hapus"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
