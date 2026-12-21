"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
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
  useElectionAdminBasePath,
  useElections,
} from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { ElectionStatusAction } from "@/features/pemilihan-ketua/election-status-action";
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
import {
  electionStatusClass,
  electionStatusLabel,
  electionTypeLabel,
  formatElectionDate,
  formatElectionDateTime,
  voterScopeLabel,
  winnerRuleShortLabel,
} from "@/utils/pemilihan-ketua";

const STATUS_FILTERS = [
  { value: "SEMUA", label: "Semua status" },
  { value: "DRAFT", label: "Draft" },
  { value: "SCHEDULED", label: "Terjadwal" },
  { value: "OPEN", label: "Dibuka" },
  { value: "CLOSED", label: "Ditutup" },
  { value: "PUBLISHED", label: "Dipublikasikan" },
  { value: "ARCHIVED", label: "Arsip" },
];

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
    <div className="rounded-2xl border-2 border-landing-border bg-landing-surface/75 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-landing-cream-muted">
          {label}
        </p>
        <span className="flex size-8 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75 text-landing-lamp-glow">
          {icon}
        </span>
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold text-landing-fg">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-landing-cream-muted">{hint}</p>}
    </div>
  );
}

const AdminElectionList = () => {
  const basePath = useElectionAdminBasePath();
  const { data, isLoading } = useElections({ includeDrafts: true });
  const elections = useMemo(() => data ?? [], [data]);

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
          <p className="font-mono text-xs text-landing-cream-muted">
            {isLoading
              ? "Memuat data pemilihan..."
              : `${stats.total} pemilihan · ${filtered.length} ditampilkan`}
          </p>
          <Link
            href={`${basePath}/create`}
            className={cn(
              buttonVariants({ size: "sm" }),
              "rounded-full border-landing-burgundy bg-landing-burgundy px-4 text-landing-cream hover:bg-landing-burgundy-hover",
            )}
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

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <IconSearch
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-landing-cream-muted"
              aria-hidden
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul, masa jabatan, atau slug..."
              className="h-10 rounded-xl border-2 border-landing-border bg-landing-surface/75 pl-10 text-landing-fg placeholder:text-landing-cream-muted focus-visible:border-landing-fg/30 focus-visible:ring-landing-lamp-glow"
              aria-label="Cari pemilihan"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger
              className="h-10 w-full rounded-xl border-2 border-landing-border bg-landing-surface/75 text-landing-fg sm:w-52"
              aria-label="Filter status"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="border-landing-border bg-landing-surface text-landing-fg">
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
              <Skeleton
                key={i}
                className="h-32 w-full rounded-2xl bg-landing-fg/10"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <Card className="rounded-2xl border-2 border-landing-border bg-landing-surface/65 shadow-none">
            <CardContent className="space-y-3 p-10 text-center">
              <p className="font-display text-lg font-medium text-landing-fg">
                {elections.length === 0
                  ? "Belum ada pemilihan"
                  : "Tidak ada pemilihan yang cocok"}
              </p>
              <p className="text-xs text-landing-cream-muted">
                {elections.length === 0
                  ? "Buat pemilihan pertama untuk mulai mengelola kandidat dan pemilih."
                  : "Coba ubah kata kunci atau filter status."}
              </p>
              {elections.length === 0 ? (
                <Link
                  href={`${basePath}/create`}
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "mt-1 rounded-full border-landing-burgundy bg-landing-burgundy px-4 text-landing-cream hover:bg-landing-burgundy-hover",
                  )}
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
                  className="rounded-full border-landing-border bg-landing-bg/70 text-landing-fg"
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
              const base = `${basePath}/${e.slug}`;
              return (
                <Card
                  key={e.id}
                  className="overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/75 shadow-none"
                >
                  <CardContent className="space-y-4 p-4 sm:p-5">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                      <div className="min-w-0 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-medium text-landing-fg">
                            {e.title}
                          </h3>
                          <Badge
                            variant="outline"
                            className={cn("capitalize", electionStatusClass[e.status])}
                          >
                            {electionStatusLabel[e.status] ?? e.status}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="border-landing-border bg-landing-bg/65 text-landing-fg-soft"
                          >
                            {electionTypeLabel[e.type] ?? e.type}
                          </Badge>
                          {e.period && (
                            <Badge
                              variant="outline"
                              className="border-landing-border bg-landing-bg/65 font-mono text-landing-cream-muted"
                            >
                              {e.period}
                            </Badge>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-landing-cream-muted">
                          <span className="inline-flex items-center gap-1">
                            <IconCalendar
                              className="size-3.5 text-landing-lamp-glow"
                              aria-hidden
                            />
                            {formatElectionDateTime(e.openAt)} →{" "}
                            {formatElectionDateTime(e.closeAt)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <IconUsers
                              className="size-3.5 text-landing-lamp-glow"
                              aria-hidden
                            />
                            {voterScopeLabel[e.voterScope] ?? e.voterScope}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <IconTrophy
                              className="size-3.5 text-landing-lamp-glow"
                              aria-hidden
                            />
                            {winnerRuleShortLabel[e.winnerRule] ?? e.winnerRule}
                            {e.quorumPercent != null
                              ? ` · quorum ${e.quorumPercent}%`
                              : ""}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          <div className="rounded-xl border border-landing-border bg-landing-bg/60 px-3 py-2">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-landing-cream-muted">
                              Calon
                            </p>
                            <p className="font-mono text-sm font-semibold text-landing-fg">
                              {candidates}
                            </p>
                          </div>
                          <div className="rounded-xl border border-landing-border bg-landing-bg/60 px-3 py-2">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-landing-cream-muted">
                              Suara
                            </p>
                            <p className="font-mono text-sm font-semibold text-landing-fg">
                              {votes}
                            </p>
                          </div>
                          <div className="rounded-xl border border-landing-border bg-landing-bg/60 px-3 py-2">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-landing-cream-muted">
                              Pemilih
                            </p>
                            <p className="font-mono text-sm font-semibold text-landing-fg">
                              {e.eligibleCount ?? "-"}
                            </p>
                          </div>
                          <div className="rounded-xl border border-landing-border bg-landing-bg/60 px-3 py-2">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-landing-cream-muted">
                              Dibuat
                            </p>
                            <p className="font-mono text-xs font-semibold text-landing-fg">
                              {formatElectionDate(e.createdAt)}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2 lg:w-44 lg:flex-col lg:items-stretch">
                        <Link
                          href={base}
                          className={cn(
                            buttonVariants({ size: "sm", variant: "default" }),
                            "w-full justify-center rounded-full border-landing-burgundy bg-landing-burgundy text-landing-cream hover:bg-landing-burgundy-hover",
                          )}
                        >
                          <IconSettings className="size-4" aria-hidden />
                          Kelola
                        </Link>
                        <Link
                          href={`${base}/pemilih`}
                          className={cn(
                            buttonVariants({ size: "sm", variant: "outline" }),
                            "w-full justify-center rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25",
                          )}
                        >
                          <IconUsers className="size-4" aria-hidden />
                          Pemilih
                        </Link>
                        <Link
                          href={`${base}/hasil`}
                          className={cn(
                            buttonVariants({ size: "sm", variant: "outline" }),
                            "w-full justify-center rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25",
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
                      <div className="flex flex-wrap items-end justify-between gap-3 border-t border-landing-border pt-3">
                        <ElectionStatusAction
                          electionId={e.id}
                          status={e.status}
                          allowArchive={false}
                        />
                        {e.status === "DRAFT" && (
                          <DeleteElectionDialog
                            electionId={e.id}
                            electionTitle={e.title}
                          />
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
