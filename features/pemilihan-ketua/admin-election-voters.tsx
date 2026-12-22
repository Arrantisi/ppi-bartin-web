"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { AdminElectionSkeleton } from "@/components/skeletons/admin-election-skeleton";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  IconArrowLeft,
  IconCheck,
  IconClock,
  IconSearch,
  IconUserMinus,
  IconUserPlus,
  IconUsers,
} from "@tabler/icons-react";

import {
  useAddElectionVoters,
  useElectionAdminBasePath,
  useElectionBySlug,
  useElectionVoters,
  useRemoveElectionVoter,
  useResetVoterVote,
  useSetElectionVoterScope,
  useVotedVoters,
  useVoterPool,
} from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { AdminSheetSyncCard } from "@/features/pemilihan-ketua/admin-sheet-sync-card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { voterScopeLabel } from "@/utils/pemilihan-ketua";

const scopeBadgeClass: Record<string, string> = {
  MEMBERS: "border-success/40 text-success",
  PENGURUS: "border-info/40 text-info",
  CUSTOM: "border-warning/40 text-warning",
};

const scopeDescription: Record<string, string> = {
  MEMBERS:
    "Semua member aktif yang sudah verifikasi otomatis menjadi pemilih. Member baru ikut otomatis tanpa perlu ditambahkan.",
  PENGURUS:
    "Hanya pengurus dan admin yang bisa memilih. Member biasa tidak masuk daftar pemilih.",
  CUSTOM:
    "Hanya orang yang dipilih manual di daftar kustom yang bisa memilih. Member lain tidak bisa memilih meskipun aktif.",
};

const initials = (name?: string | null) =>
  (name?.trim()?.[0] ?? "?").toUpperCase();

const matchesSearch = (user: any, query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [user.name, user.username, user.email, user.nomorSiswa]
    .filter(Boolean)
    .some((v: string) => v.toLowerCase().includes(q));
};

function StatCell({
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
    <div className="bg-landing-surface/75 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-medium tracking-[0.1em] text-landing-cream-muted uppercase">
          {label}
        </p>
        <span className="text-landing-lamp-glow">{icon}</span>
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-landing-fg">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-landing-cream-muted">{hint}</p>}
    </div>
  );
}

function VoterRow({
  user,
  badge,
  action,
}: {
  user: any;
  badge?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-landing-border bg-landing-surface/75 px-3 py-2.5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-landing-border bg-landing-bg/70 font-mono text-sm text-landing-cream-muted">
        {initials(user.name ?? user.username)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-landing-fg">
          {user.name ?? user.username ?? user.email}
        </p>
        <p className="truncate text-xs text-landing-cream-muted">
          {[user.nomorSiswa, user.statusPelajar].filter(Boolean).join(" · ") ||
            user.email}
        </p>
      </div>
      {badge}
      {action}
    </div>
  );
}

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-landing-border bg-landing-surface/50 p-8 text-center">
      <p className="text-sm font-medium text-landing-fg">{title}</p>
      <p className="mt-1 text-xs text-landing-cream-muted">{description}</p>
    </div>
  );
}

const AdminElectionVoters = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const basePath = useElectionAdminBasePath();
  const { data: election, isLoading } = useElectionBySlug(slug);
  const electionId = election?.id ?? "";

  const { data: pool } = useVoterPool(electionId);
  const { data: snapshot } = useElectionVoters(electionId);
  const { data: voted } = useVotedVoters(electionId);

  const setScope = useSetElectionVoterScope();
  const addVoters = useAddElectionVoters();
  const removeVoter = useRemoveElectionVoter();
  const resetVote = useResetVoterVote();

  const [selected, setSelected] = useState<string[]>([]);
  const [searchList, setSearchList] = useState("");
  const [searchAdd, setSearchAdd] = useState("");
  const [tab, setTab] = useState("daftar");
  const [removeTarget, setRemoveTarget] = useState<{
    id: string;
    label: string;
  } | null>(null);
  const [resetTarget, setResetTarget] = useState<{
    id: string;
    label: string;
  } | null>(null);

  const scope = election?.voterScope ?? "MEMBERS";
  const isCustom = scope === "CUSTOM";
  const activeTab = isCustom
    ? tab === "daftar"
      ? (snapshot?.length ?? 0) === 0
        ? "tambah"
        : "kustom"
      : tab
    : tab === "kustom" || tab === "tambah"
      ? "daftar"
      : tab;

  const canEditScope =
    election?.status === "DRAFT" || election?.status === "SCHEDULED";

  const eligibleCount = isCustom ? (snapshot?.length ?? 0) : (pool?.length ?? 0);
  const votedCount = voted?.length ?? 0;
  const remaining = Math.max(eligibleCount - votedCount, 0);
  const turnout =
    eligibleCount > 0 ? Math.min((votedCount / eligibleCount) * 100, 100) : 0;

  const filteredList = useMemo(() => {
    const users = isCustom ? (snapshot ?? []) : (pool ?? []);
    return users.filter((u: any) => matchesSearch(u, searchList));
  }, [isCustom, snapshot, pool, searchList]);

  const availableUsers = useMemo(
    () =>
      (pool ?? []).filter(
        (u: any) => !u.inSnapshot && matchesSearch(u, searchAdd),
      ),
    [pool, searchAdd],
  );

  const toggle = (uid: string) =>
    setSelected((prev) =>
      prev.includes(uid) ? prev.filter((id) => id !== uid) : [...prev, uid],
    );

  const selectAllVisible = () => {
    const ids = availableUsers.map((u: any) => u.id);
    setSelected((prev) => Array.from(new Set([...prev, ...ids])));
  };

  const handleAdd = async () => {
    if (selected.length === 0) {
      toast.error("Pilih minimal 1 pemilih");
      return;
    }
    const res: any = await addVoters.mutateAsync({
      electionId,
      voterIds: selected,
    });
    if (res?.success) setSelected([]);
  };

  if (isLoading) {
    return (
      <AdminManagementShell title="Pemilih" description="Memuat data pemilih...">
        <AdminElectionSkeleton label="Daftar pemilih" variant="list" />
      </AdminManagementShell>
    );
  }

  if (!election) {
    return (
      <AdminManagementShell
        title="Pemilih"
        description="Pemilihan tidak ditemukan."
      >
        <Link
          href={basePath}
          className="inline-flex items-center gap-1.5 text-sm text-landing-cream-muted transition-colors hover:text-landing-fg"
        >
          <IconArrowLeft className="size-4" aria-hidden />
          Kembali ke daftar pemilihan
        </Link>
      </AdminManagementShell>
    );
  }

  return (
    <AdminManagementShell
      title={`Pemilih: ${election.title}`}
      description="Kelola siapa yang berhak memilih dan pantau partisipasinya."
    >
      <div className="space-y-6">
        <Link
          href={`${basePath}/${slug}`}
          className="inline-flex items-center gap-1.5 text-sm text-landing-cream-muted transition-colors hover:text-landing-fg"
        >
          <IconArrowLeft className="size-4" aria-hidden />
          Kembali ke detail pemilihan
        </Link>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-landing-border bg-landing-border lg:grid-cols-4">
          <StatCell
            label="Total pemilih"
            value={eligibleCount}
            hint={voterScopeLabel[scope] ?? scope}
            icon={<IconUsers className="size-4" />}
          />
          <StatCell
            label="Sudah memilih"
            value={votedCount}
            hint="Suara sudah tercatat"
            icon={<IconCheck className="size-4" />}
          />
          <StatCell
            label="Belum memilih"
            value={remaining}
            hint="Masih punya hak pilih"
            icon={<IconClock className="size-4" />}
          />
          <StatCell
            label="Turnout"
            value={`${turnout.toFixed(1)}%`}
            hint="Partisipasi pemilih"
            icon={<IconUsers className="size-4" />}
          />
        </div>

        <Card className="rounded-2xl border border-landing-border bg-landing-surface/75 shadow-none">
          <CardHeader className="border-b border-landing-border pb-3">
            <CardTitle className="font-display text-lg font-medium text-landing-fg">
              Cakupan pemilih
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <Badge
                  variant="outline"
                  className={cn(scopeBadgeClass[scope])}
                >
                  {voterScopeLabel[scope] ?? scope}
                </Badge>
                <p className="max-w-2xl text-sm text-landing-cream-muted">
                  {scopeDescription[scope]}
                </p>
              </div>
              <Select
                value={scope}
                onValueChange={(value) =>
                  setScope.mutate({ electionId, scope: value as any })
                }
                disabled={!canEditScope || setScope.isPending}
              >
                <SelectTrigger
                  className="w-full rounded-xl border-landing-border bg-landing-bg/70 text-landing-fg sm:w-56"
                  aria-label="Ubah cakupan pemilih"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-landing-border bg-landing-surface text-landing-fg">
                  <SelectItem value="MEMBERS">Semua member aktif</SelectItem>
                  <SelectItem value="PENGURUS">Pengurus & admin</SelectItem>
                  <SelectItem value="CUSTOM">Daftar pemilih kustom</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {!canEditScope && (
              <p className="text-xs text-landing-cream-muted/80">
                Cakupan pemilih hanya bisa diubah saat status Draft atau
                Terjadwal.
              </p>
            )}
          </CardContent>
        </Card>

        <AdminSheetSyncCard
          key={election.id}
          electionId={election.id}
          electionStatus={election.status}
          voterScope={scope}
          initialSheetId={election.voterSheetId}
          initialSheetRange={election.voterSheetRange}
        />

        <Tabs value={activeTab} onValueChange={setTab}>
          <TabsList
            variant="line"
            className="w-full justify-start gap-6 rounded-none border-b border-landing-border bg-transparent p-0"
          >
            {isCustom ? (
              <>
                <TabsTrigger
                  value="kustom"
                  className="flex-none rounded-none border-0 bg-transparent px-0.5 py-2.5 text-sm font-medium text-landing-cream-muted after:bottom-0! after:bg-landing-burgundy hover:text-landing-fg data-active:bg-transparent! data-active:text-landing-fg!"
                >
                  Pemilih terpilih ({snapshot?.length ?? 0})
                </TabsTrigger>
                <TabsTrigger
                  value="tambah"
                  className="flex-none rounded-none border-0 bg-transparent px-0.5 py-2.5 text-sm font-medium text-landing-cream-muted after:bottom-0! after:bg-landing-burgundy hover:text-landing-fg data-active:bg-transparent! data-active:text-landing-fg!"
                >
                  Tambah pemilih
                  {availableUsers.length > 0 && ` (${availableUsers.length})`}
                </TabsTrigger>
              </>
            ) : (
              <TabsTrigger
                value="daftar"
                className="flex-none rounded-none border-0 bg-transparent px-0.5 py-2.5 text-sm font-medium text-landing-cream-muted after:bottom-0! after:bg-landing-burgundy hover:text-landing-fg data-active:bg-transparent! data-active:text-landing-fg!"
              >
                Daftar pemilih ({eligibleCount})
              </TabsTrigger>
            )}
            <TabsTrigger
              value="sudah"
              className="flex-none rounded-none border-0 bg-transparent px-0.5 py-2.5 text-sm font-medium text-landing-cream-muted after:bottom-0! after:bg-landing-burgundy hover:text-landing-fg data-active:bg-transparent! data-active:text-landing-fg!"
            >
              Sudah memilih ({votedCount})
            </TabsTrigger>
          </TabsList>

          {isCustom ? (
            <>
              <TabsContent value="kustom" className="space-y-3 pt-2">
                <div className="relative">
                  <IconSearch
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-disabled"
                    aria-hidden
                  />
                  <Input
                    value={searchList}
                    onChange={(e) => setSearchList(e.target.value)}
                    placeholder="Cari nama, username, atau nomor siswa..."
                    className="pl-9"
                    aria-label="Cari pemilih terpilih"
                  />
                </div>

                {filteredList.length === 0 ? (
                  <EmptyState
                    title={
                      (snapshot?.length ?? 0) === 0
                        ? "Belum ada pemilih terpilih"
                        : "Tidak ada hasil"
                    }
                    description={
                      (snapshot?.length ?? 0) === 0
                        ? "Buka tab Tambah pemilih untuk memilih siapa saja yang boleh memilih."
                        : "Coba kata kunci lain."
                    }
                  />
                ) : (
                  <div className="space-y-2">
                    {filteredList.map((u: any) => (
                      <VoterRow
                        key={u.id}
                        user={u}
                        badge={
                          u.hasVoted ? (
                            <Badge
                              variant="outline"
                              className="border-success/40 text-success"
                            >
                              Sudah memilih
                            </Badge>
                          ) : (
                            <Badge variant="outline">Belum memilih</Badge>
                          )
                        }
                        action={
                          <Button
                            size="icon"
                            variant="ghost"
                            aria-label={`Hapus ${u.name ?? u.email} dari daftar pemilih`}
                            disabled={
                              removeVoter.isPending || !canEditScope
                            }
                            onClick={() =>
                              setRemoveTarget({
                                id: u.id,
                                label: u.name ?? u.email ?? "pemilih ini",
                              })
                            }
                          >
                            <IconUserMinus className="size-4 text-destructive" />
                          </Button>
                        }
                      />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="tambah" className="space-y-3 pt-2">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="relative flex-1">
                    <IconSearch
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-disabled"
                      aria-hidden
                    />
                    <Input
                      value={searchAdd}
                      onChange={(e) => setSearchAdd(e.target.value)}
                      placeholder="Cari member aktif..."
                      className="pl-9"
                      aria-label="Cari member untuk ditambahkan"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={selectAllVisible}
                    disabled={availableUsers.length === 0}
                  >
                    Pilih semua hasil
                  </Button>
                </div>

                {availableUsers.length === 0 ? (
                  <EmptyState
                    title="Tidak ada member yang bisa ditambahkan"
                    description={
                      searchAdd
                        ? "Coba kata kunci lain."
                        : "Semua member aktif sudah masuk daftar pemilih kustom."
                    }
                  />
                ) : (
                  <div className="max-h-96 space-y-2 overflow-auto pr-1">
                    {availableUsers.map((u: any) => (
                      <label
                        key={u.id}
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-landing-border bg-landing-surface/75 px-3 py-2.5"
                      >
                        <Checkbox
                          checked={selected.includes(u.id)}
                          onCheckedChange={() => toggle(u.id)}
                          aria-label={`Pilih ${u.name ?? u.email}`}
                        />
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-landing-border bg-landing-bg/70 font-mono text-sm text-landing-cream-muted">
                          {initials(u.name ?? u.username)}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-landing-fg">
                            {u.name ?? u.username ?? u.email}
                          </span>
                          <span className="block truncate text-xs text-landing-cream-muted">
                            {[u.nomorSiswa, u.statusPelajar]
                              .filter(Boolean)
                              .join(" · ") || u.email}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 border-t border-landing-border pt-3">
                  <p className="text-xs text-landing-cream-muted">
                    {selected.length} dipilih
                  </p>
                  <Button
                    size="sm"
                    onClick={handleAdd}
                    disabled={
                      selected.length === 0 ||
                      addVoters.isPending ||
                      !canEditScope
                    }
                    className="rounded-full border-landing-burgundy bg-landing-burgundy px-4 text-landing-cream hover:bg-landing-burgundy-hover"
                  >
                    <IconUserPlus className="size-4" />
                    {addVoters.isPending
                      ? "Menambahkan..."
                      : `Tambahkan${selected.length > 0 ? ` (${selected.length})` : ""}`}
                  </Button>
                </div>
              </TabsContent>
            </>
          ) : (
            <TabsContent value="daftar" className="space-y-3 pt-2">
              <div className="relative">
                <IconSearch
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-disabled"
                  aria-hidden
                />
                <Input
                  value={searchList}
                  onChange={(e) => setSearchList(e.target.value)}
                  placeholder="Cari nama, username, atau nomor siswa..."
                  className="pl-9"
                  aria-label="Cari pemilih"
                />
              </div>

              {filteredList.length === 0 ? (
                <EmptyState
                  title="Tidak ada pemilih"
                  description={
                    searchList
                      ? "Coba kata kunci lain."
                      : "Belum ada member aktif yang memenuhi syarat."
                  }
                />
              ) : (
                <div className="max-h-96 space-y-2 overflow-auto pr-1">
                  {filteredList.map((u: any) => (
                    <VoterRow
                      key={u.id}
                      user={u}
                      badge={
                        u.hasVoted ? (
                          <Badge
                            variant="outline"
                            className="border-success/40 text-success"
                          >
                            Sudah memilih
                          </Badge>
                        ) : (
                          <Badge variant="outline">Belum memilih</Badge>
                        )
                      }
                    />
                  ))}
                </div>
              )}
              <p className="text-xs text-text-secondary">
                Pemilih pada cakupan ini ditentukan otomatis. Untuk memilih
                orang tertentu saja, ubah cakupan ke Daftar pemilih kustom.
              </p>
            </TabsContent>
          )}

          <TabsContent value="sudah" className="space-y-3 pt-2">
            {(voted?.length ?? 0) === 0 ? (
              <EmptyState
                title="Belum ada yang memilih"
                description="Daftar ini akan terisi saat pemilih mulai memberikan suara."
              />
            ) : (
              <div className="max-h-96 space-y-2 overflow-auto pr-1">
                {(voted ?? []).map((u: any) => (
                  <VoterRow
                    key={u.id}
                    user={u}
                    badge={
                      <Badge
                        variant="outline"
                        className="border-success/40 text-success"
                      >
                        Sudah memilih
                      </Badge>
                    }
                    action={
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={resetVote.isPending}
                        onClick={() =>
                          setResetTarget({
                            id: u.id,
                            label: u.name ?? u.email ?? "pemilih ini",
                          })
                        }
                      >
                        Reset
                      </Button>
                    }
                  />
                ))}
              </div>
            )}
            <p className="text-xs text-text-secondary">
              Reset membuka kembali hak pilih, tetapi suara anonim yang sudah
              masuk tidak bisa dihapus per pemilih.
            </p>
          </TabsContent>
        </Tabs>
      </div>

      <AlertDialog
        open={removeTarget !== null}
        onOpenChange={(open) => {
          if (!open) setRemoveTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus dari pemilih terpilih?</AlertDialogTitle>
            <AlertDialogDescription>
              <strong className="text-landing-fg">{removeTarget?.label}</strong>{" "}
              akan dihapus dari daftar pemilih terpilih pada pemilihan ini dan
              tidak dapat memilih kecuali ditambahkan kembali.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={removeVoter.isPending}>
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={removeVoter.isPending}
              onClick={() => {
                if (!removeTarget) return;
                removeVoter.mutate(
                  { electionId, voterId: removeTarget.id },
                  { onSettled: () => setRemoveTarget(null) },
                );
              }}
              className="border-danger bg-danger text-white hover:bg-danger/90"
            >
              {removeVoter.isPending ? "Menghapus..." : "Hapus pemilih"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={resetTarget !== null}
        onOpenChange={(open) => {
          if (!open) setResetTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset hak pilih pemilih?</AlertDialogTitle>
            <AlertDialogDescription>
              Hak pilih{" "}
              <strong className="text-landing-fg">{resetTarget?.label}</strong>{" "}
              akan dibuka kembali agar dapat memilih ulang. Suara anonim yang
              sudah masuk sebelumnya tidak dapat dihapus per pemilih.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={resetVote.isPending}>
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={resetVote.isPending}
              onClick={() => {
                if (!resetTarget) return;
                resetVote.mutate(
                  { electionId, voterId: resetTarget.id },
                  { onSettled: () => setResetTarget(null) },
                );
              }}
              className="border-danger bg-danger text-white hover:bg-danger/90"
            >
              {resetVote.isPending ? "Mereset..." : "Ya, reset hak pilih"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminManagementShell>
  );
};

export default AdminElectionVoters;
