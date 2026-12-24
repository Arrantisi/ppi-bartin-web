"use client";

import {
  IconBan,
  IconCircleCheck,
  IconSearch,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  MobileTableCard,
  MobileTableEmpty,
  MobileTableList,
  MobileTableMetaItem,
} from "@/components/shared/responsive-table-card";
import { AdminColumnToggle } from "@/features/dashboard/components/admin-column-toggle";
import {
  AdminDetailDialog,
  AdminDetailField,
  AdminDetailSection,
} from "@/features/dashboard/components/admin-detail-dialog";
import { AdminRowActions } from "@/features/dashboard/components/admin-row-actions";
import { AdminTablePagination } from "@/features/dashboard/components/admin-table-pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useAdminUserDetail,
  useDeleteUser,
  useSetUserBan,
  useUpdateUserRole,
} from "@/hooks/use-admin-dashboard";
import type { TUpdateUserRoleInput } from "@/schemas/admin-dashboard";
import type { TAdminTablePage, TAdminUserRow } from "@/types/admin-dashboard";
import {
  formatDateFull,
  formatDateShort,
} from "@/utils/admin-dashboard";

const ROLES: TUpdateUserRoleInput["role"][] = [
  "USER",
  "ADMIN",
  "PENGURUS",
  "BENDAHARA",
  "KPU",
];

const COLUMNS = [
  { key: "user", label: "Pengguna" },
  { key: "role", label: "Role" },
  { key: "angkatan", label: "Angkatan / Fakultas" },
  { key: "status", label: "Status" },
  { key: "createdAt", label: "Bergabung" },
] as const;

type TUserColumnKey = (typeof COLUMNS)[number]["key"];

const allColumnsVisible = (): Record<TUserColumnKey, boolean> =>
  Object.fromEntries(COLUMNS.map((column) => [column.key, true])) as Record<
    TUserColumnKey,
    boolean
  >;

type TAdminUsersTableProps = {
  page: TAdminTablePage<TAdminUserRow>;
  query: string;
  role: string;
  currentUserId: string;
};

export function AdminUsersTable({
  page,
  query,
  role,
  currentUserId,
}: TAdminUsersTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [queryInput, setQueryInput] = useState(query);
  const [roleFilter, setRoleFilter] = useState(role);
  const [visibleColumns, setVisibleColumns] =
    useState<Record<TUserColumnKey, boolean>>(allColumnsVisible);
  const [selectedUser, setSelectedUser] = useState<TAdminUserRow | null>(null);
  const [banTarget, setBanTarget] = useState<TAdminUserRow | null>(null);
  const [banReason, setBanReason] = useState("");
  const [banExpires, setBanExpires] = useState("");

  const updateRole = useUpdateUserRole();
  const setBan = useSetUserBan();
  const removeUser = useDeleteUser();
  const detail = useAdminUserDetail(selectedUser?.id ?? null);

  useEffect(() => {
    setQueryInput(query);
  }, [query]);

  useEffect(() => {
    setRoleFilter(role);
  }, [role]);

  const visibleCount = COLUMNS.filter(
    (column) => visibleColumns[column.key],
  ).length;

  const buildHref = (next: { page?: number; query?: string; role?: string }) => {
    const params = new URLSearchParams();
    const nextQuery = next.query ?? queryInput;
    const nextRole = next.role ?? roleFilter;
    const nextPage = next.page ?? page.page;
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextRole !== "ALL") params.set("role", nextRole);
    if (nextPage > 1) params.set("page", String(nextPage));
    const search = params.toString();
    return search ? `${pathname}?${search}` : pathname;
  };

  const submitFilters = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(buildHref({ page: 1 }));
  };

  const resetFilters = () => {
    setQueryInput("");
    setRoleFilter("ALL");
    router.push(pathname);
  };

  const handleRoleChange = (userId: string, value: string) => {
    updateRole.mutate(
      { userId, role: value as TUpdateUserRoleInput["role"] },
      {
        onSuccess: (result) => {
          if (result.success) router.refresh();
        },
      },
    );
  };

  const handleUnban = (user: TAdminUserRow) => {
    setBan.mutate(
      { userId: user.id, banned: false },
      {
        onSuccess: (result) => {
          if (result.success) router.refresh();
        },
      },
    );
  };

  const handleBanConfirm = () => {
    if (!banTarget) return;

    let expiresIso: string | null = null;
    if (banExpires.trim()) {
      const date = new Date(banExpires);
      if (Number.isNaN(date.getTime())) {
        toast.error("Tanggal berakhir tidak valid");
        return;
      }
      expiresIso = date.toISOString();
    }

    setBan.mutate(
      {
        userId: banTarget.id,
        banned: true,
        banReason: banReason.trim() || null,
        banExpires: expiresIso,
      },
      {
        onSuccess: (result) => {
          if (!result.success) return;
          setBanTarget(null);
          setBanReason("");
          setBanExpires("");
          router.refresh();
        },
      },
    );
  };

  const handleDelete = async (userId: string) => {
    const result = await removeUser.mutateAsync({ userId });
    if (result.success) router.refresh();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <form
          className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center"
          onSubmit={submitFilters}
        >
          <div className="relative flex-1">
            <IconSearch
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-landing-cream-muted"
            />
            <Input
              value={queryInput}
              onChange={(event) => setQueryInput(event.target.value)}
              placeholder="Cari nama, email, username, atau no. siswa"
              aria-label="Cari user"
              className="h-10 rounded-xl border-landing-border bg-landing-surface/70 pl-10 text-landing-fg placeholder:text-landing-cream-muted focus-visible:border-landing-fg/30 focus-visible:ring-landing-lamp-glow"
            />
          </div>
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger
              className="h-10 w-full rounded-xl border-landing-border bg-landing-surface/70 text-landing-fg sm:w-40"
              aria-label="Filter role"
            >
              <SelectValue placeholder="Semua role" />
            </SelectTrigger>
            <SelectContent className="border-landing-border bg-landing-surface text-landing-fg">
              <SelectItem value="ALL">Semua role</SelectItem>
              {ROLES.map((roleOption) => (
                <SelectItem key={roleOption} value={roleOption}>
                  {roleOption}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Button
              type="submit"
              variant="outline"
              size="sm"
              className="h-10 flex-1 rounded-xl border-landing-border bg-landing-surface/70 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface sm:flex-initial"
            >
              Terapkan
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-10 flex-1 rounded-xl text-landing-cream-muted hover:text-landing-fg sm:flex-initial"
              onClick={resetFilters}
            >
              Reset
            </Button>
          </div>
        </form>
        <AdminColumnToggle
          columns={COLUMNS}
          visible={visibleColumns}
          onChange={setVisibleColumns}
          className="hidden lg:inline-flex"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-landing-cream-muted">
        <p>
          Menampilkan {page.rows.length} dari {page.total} user yang cocok
        </p>
        <p>
          Halaman {page.page} dari {page.totalPages}
        </p>
      </div>

      {/* Mobile (< lg): 2-line structured user cards */}
      <div className="lg:hidden">
        {page.rows.length === 0 ? (
          <MobileTableEmpty
            appearance="landing"
            message="Tidak ada user cocok."
            action={
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                Reset filter
              </Button>
            }
          />
        ) : (
          <MobileTableList>
            {page.rows.map((user) => {
              const isSelf = user.id === currentUserId;
              return (
                <MobileTableCard key={user.id} appearance="landing">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <button
                        type="button"
                        className="block max-w-full truncate text-left text-sm font-medium text-landing-fg hover:text-landing-lamp-glow hover:underline"
                        onClick={() => setSelectedUser(user)}
                      >
                        {user.name ?? user.username ?? "Tanpa nama"}
                      </button>
                      <p className="truncate text-xs text-landing-cream-muted">
                        {user.email}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <Badge
                        variant="outline"
                        className={
                          user.banned
                            ? "border-danger/30 text-danger"
                            : "border-success/30 text-success"
                        }
                      >
                        {user.banned ? "Diblokir" : "Aktif"}
                      </Badge>
                      <AdminRowActions
                        label={`Aksi ${user.name ?? user.username ?? user.email}`}
                        onDetail={() => setSelectedUser(user)}
                        deleteTitle="Hapus user ini?"
                        deleteDescription="Tiket CS, event, berita, peserta, dan file terkait ikut terhapus. Tindakan ini tidak dapat dibatalkan."
                        onDelete={() => handleDelete(user.id)}
                        deleteDisabled={removeUser.isPending || isSelf}
                      >
                        <DropdownMenuItem
                          disabled={setBan.isPending || isSelf}
                          onSelect={() =>
                            user.banned ? handleUnban(user) : setBanTarget(user)
                          }
                        >
                          {user.banned ? (
                            <IconCircleCheck aria-hidden />
                          ) : (
                            <IconBan aria-hidden />
                          )}
                          {user.banned ? "Buka blokir" : "Blokir"}
                        </DropdownMenuItem>
                      </AdminRowActions>
                    </div>
                  </div>

                  {isSelf || user.banExpires ? (
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      {isSelf ? (
                        <Badge
                          variant="outline"
                          className="border-border text-text-secondary"
                        >
                          Akun Anda
                        </Badge>
                      ) : null}
                      {user.banExpires ? (
                        <span className="footnote">
                          Blokir s/d {formatDateShort(user.banExpires)}
                        </span>
                      ) : null}
                    </div>
                  ) : null}

                  <div className="mt-2.5 grid grid-cols-1 items-end gap-2.5 border-t border-border pt-2.5 min-[380px]:grid-cols-2">
                    <MobileTableMetaItem
                      label="Angkatan / Fakultas"
                      value={
                        <span className="block truncate text-text-secondary">
                          {[user.angkatan, user.fakultas]
                            .filter(Boolean)
                            .join(" · ") || "—"}
                        </span>
                      }
                    />
                    <MobileTableMetaItem
                      label="Role"
                      value={
                        <Select
                          value={user.role}
                          onValueChange={(value) =>
                            handleRoleChange(user.id, value)
                          }
                          disabled={updateRole.isPending || isSelf}
                        >
                          <SelectTrigger
                            className="mt-0.5 h-8 w-full"
                            aria-label={`Role ${user.name ?? user.email}`}
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ROLES.map((roleOption) => (
                              <SelectItem key={roleOption} value={roleOption}>
                                {roleOption}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      }
                    />
                  </div>
                </MobileTableCard>
              );
            })}
          </MobileTableList>
        )}
      </div>

      {/* Desktop (lg+): original full table */}
      <div className="hidden overflow-hidden rounded-2xl border border-landing-border bg-landing-surface/70 lg:block">
        <Table>
          <TableHeader>
            <TableRow className="border-landing-border bg-landing-bg/55 hover:bg-landing-bg/55">
              {visibleColumns.user ? (
                <TableHead className="font-mono text-[11px] uppercase tracking-[0.08em] text-landing-cream-muted">
                  Pengguna
                </TableHead>
              ) : null}
              {visibleColumns.role ? (
                <TableHead className="font-mono text-[11px] uppercase tracking-[0.08em] text-landing-cream-muted">
                  Role
                </TableHead>
              ) : null}
              {visibleColumns.angkatan ? (
                <TableHead className="font-mono text-[11px] uppercase tracking-[0.08em] text-landing-cream-muted">
                  Angkatan / Fakultas
                </TableHead>
              ) : null}
              {visibleColumns.status ? (
                <TableHead className="font-mono text-[11px] uppercase tracking-[0.08em] text-landing-cream-muted">
                  Status
                </TableHead>
              ) : null}
              {visibleColumns.createdAt ? (
                <TableHead className="font-mono text-[11px] uppercase tracking-[0.08em] text-landing-cream-muted">
                  Bergabung
                </TableHead>
              ) : null}
              <TableHead className="text-right font-mono text-[11px] uppercase tracking-[0.08em] text-landing-cream-muted">
                Aksi
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {page.rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={visibleCount + 1} className="py-12 text-center">
                  <p className="text-sm text-landing-cream-muted">
                    Tidak ada user cocok.
                  </p>
                  <Button variant="ghost" size="sm" onClick={resetFilters}>
                    Reset filter
                  </Button>
                </TableCell>
              </TableRow>
            ) : (
              page.rows.map((user) => {
                const isSelf = user.id === currentUserId;
                return (
                  <TableRow
                    key={user.id}
                    className="border-landing-border hover:bg-landing-bg/45"
                  >
                    {visibleColumns.user ? (
                      <TableCell>
                        <div className="space-y-0.5">
                          <button
                            type="button"
                            className="text-left text-sm font-medium text-landing-fg hover:text-landing-lamp-glow hover:underline"
                            onClick={() => setSelectedUser(user)}
                          >
                            {user.name ?? user.username ?? "Tanpa nama"}
                          </button>
                          <p className="text-xs text-landing-cream-muted">
                            {user.email}
                          </p>
                        </div>
                      </TableCell>
                    ) : null}
                    {visibleColumns.role ? (
                      <TableCell>
                        <Select
                          value={user.role}
                          onValueChange={(value) => handleRoleChange(user.id, value)}
                          disabled={updateRole.isPending || isSelf}
                        >
                          <SelectTrigger
                            className="h-8 w-32"
                            aria-label={`Role ${user.name ?? user.email}`}
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ROLES.map((roleOption) => (
                              <SelectItem key={roleOption} value={roleOption}>
                                {roleOption}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                    ) : null}
                    {visibleColumns.angkatan ? (
                      <TableCell>
                        <p className="text-sm text-text-secondary">
                          {user.angkatan ?? "—"}
                        </p>
                        <p className="footnote">{user.fakultas ?? "—"}</p>
                      </TableCell>
                    ) : null}
                    {visibleColumns.status ? (
                      <TableCell>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge
                            variant="outline"
                            className={
                              user.banned
                                ? "border-danger/30 text-danger"
                                : "border-success/30 text-success"
                            }
                          >
                            {user.banned ? "Diblokir" : "Aktif"}
                          </Badge>
                          {isSelf ? (
                            <Badge
                              variant="outline"
                              className="border-border text-text-secondary"
                            >
                              Akun Anda
                            </Badge>
                          ) : null}
                        </div>
                        {user.banExpires ? (
                          <p className="footnote mt-1">
                            s/d {formatDateShort(user.banExpires)}
                          </p>
                        ) : null}
                      </TableCell>
                    ) : null}
                    {visibleColumns.createdAt ? (
                      <TableCell className="text-sm text-text-secondary">
                        {formatDateShort(user.createdAt)}
                      </TableCell>
                    ) : null}
                    <TableCell className="text-right">
                      <AdminRowActions
                        label={`Aksi ${user.name ?? user.username ?? user.email}`}
                        onDetail={() => setSelectedUser(user)}
                        deleteTitle="Hapus user ini?"
                        deleteDescription="Tiket CS, event, berita, peserta, dan file terkait ikut terhapus. Tindakan ini tidak dapat dibatalkan."
                        onDelete={() => handleDelete(user.id)}
                        deleteDisabled={removeUser.isPending || isSelf}
                      >
                        <DropdownMenuItem
                          disabled={setBan.isPending || isSelf}
                          onSelect={() =>
                            user.banned ? handleUnban(user) : setBanTarget(user)
                          }
                        >
                          {user.banned ? (
                            <IconCircleCheck aria-hidden />
                          ) : (
                            <IconBan aria-hidden />
                          )}
                          {user.banned ? "Buka blokir" : "Blokir"}
                        </DropdownMenuItem>
                      </AdminRowActions>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      <AdminTablePagination
        page={page.page}
        totalPages={page.totalPages}
        onNavigate={(nextPage) => router.push(buildHref({ page: nextPage }))}
      />

      <AdminDetailDialog
        open={selectedUser !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedUser(null);
        }}
        title={
          selectedUser?.name ?? selectedUser?.username ?? "Detail pengguna"
        }
        description="Informasi lengkap akun yang dipilih."
        isLoading={detail.isLoading}
        isError={detail.isError}
        data={detail.data}
        onRetry={() => void detail.refetch()}
      >
        {(user) => (
          <div className="space-y-5">
            <AdminDetailSection title="Identitas">
              <dl>
                <AdminDetailField label="Nama" value={user.name} />
                <AdminDetailField label="Username" value={user.username} />
                <AdminDetailField label="Email" value={user.email} mono />
                <AdminDetailField label="No. Siswa" value={user.nomorSiswa} mono />
                <AdminDetailField
                  label="No. Telepon"
                  value={user.noTelephone}
                  mono
                />
                <AdminDetailField label="Angkatan" value={user.angkatan} />
                <AdminDetailField label="Jurusan" value={user.jurusan} />
                <AdminDetailField label="Fakultas" value={user.fakultas} />
                <AdminDetailField
                  label="Jenis kelamin"
                  value={user.jenisKelamin}
                />
                <AdminDetailField
                  label="Status pelajar"
                  value={user.statusPelajar}
                />
                <AdminDetailField label="Alamat" value={user.alamat} />
                <AdminDetailField label="Bio" value={user.bio} />
              </dl>
            </AdminDetailSection>

            <AdminDetailSection title="Akun & akses">
              <dl>
                <AdminDetailField label="Role" value={user.role} />
                <AdminDetailField
                  label="Status email"
                  value={
                    user.emailVerified ? "Terverifikasi" : "Belum terverifikasi"
                  }
                />
                <AdminDetailField
                  label="Status akun"
                  value={user.banned ? "Diblokir" : "Aktif"}
                />
                <AdminDetailField label="Alasan blokir" value={user.banReason} />
                <AdminDetailField
                  label="Blokir hingga"
                  value={formatDateFull(user.banExpires)}
                />
              </dl>
            </AdminDetailSection>

            <AdminDetailSection title="Aktivitas">
              <dl>
                <AdminDetailField
                  label="Bergabung"
                  value={formatDateFull(user.createdAt)}
                />
                <AdminDetailField
                  label="Diperbarui"
                  value={formatDateFull(user.updatedAt)}
                />
              </dl>
            </AdminDetailSection>
          </div>
        )}
      </AdminDetailDialog>

      <Dialog
        open={banTarget !== null}
        onOpenChange={(open) => {
          if (!open) {
            setBanTarget(null);
            setBanReason("");
            setBanExpires("");
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Blokir {banTarget?.name ?? banTarget?.email}</DialogTitle>
            <DialogDescription>
              Alasan dan tanggal berakhir bersifat opsional. Kosongkan tanggal untuk
              blokir permanen.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="ban-reason">Alasan blokir</Label>
              <Input
                id="ban-reason"
                value={banReason}
                onChange={(event) => setBanReason(event.target.value)}
                maxLength={300}
                placeholder="Contoh: melanggar aturan komunitas"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ban-expires">Berlaku sampai</Label>
              <Input
                id="ban-expires"
                type="datetime-local"
                value={banExpires}
                onChange={(event) => setBanExpires(event.target.value)}
                className="font-mono"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBanTarget(null)}>
              Batal
            </Button>
            <Button
              variant="destructive"
              onClick={handleBanConfirm}
              disabled={setBan.isPending}
            >
              Blokir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
