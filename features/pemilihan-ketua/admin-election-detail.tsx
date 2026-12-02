"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

import {
  useAuditLog,
  useCreateCandidate,
  useDeleteCandidate,
  useElectionBySlug,
  usePublishResults,
  useSetElectionStatus,
  useUpdateCandidate,
} from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { ConfirmStatusDialog } from "@/features/pemilihan-ketua/confirm-status-dialog";
import {
  UploadCandidateImage,
  UploadCandidatePdf,
} from "@/features/uploads/upload-candidate-asset";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  IconArchive,
  IconArrowLeft,
  IconCalendar,
  IconCheck,
  IconClock,
  IconEye,
  IconFileText,
  IconHistory,
  IconPencil,
  IconPlus,
  IconTrash,
  IconTrophy,
  IconUsers,
  IconX,
} from "@tabler/icons-react";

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

const scopeLabel: Record<string, string> = {
  MEMBERS: "Semua member aktif",
  PENGURUS: "Pengurus & admin",
  CUSTOM: "Daftar pemilih kustom",
};

const ruleLabel: Record<string, string> = {
  PLURALITY: "Suara terbanyak (plurality)",
  ABSOLUTE_MAJORITY: "Mayoritas absolut (>50%)",
};

const visibilityLabel: Record<string, string> = {
  AFTER_CLOSE: "Setelah voting ditutup",
  ADMIN_ONLY: "Hanya admin",
  LIVE: "Live selama voting",
};

const auditLabel: Record<string, string> = {
  CREATE_ELECTION: "Pemilihan dibuat",
  UPDATE_ELECTION: "Pemilihan diperbarui",
  SET_STATUS_SCHEDULED: "Status → terjadwal",
  SET_STATUS_OPEN: "Voting dibuka",
  SET_STATUS_CLOSED: "Voting ditutup",
  SET_STATUS_PUBLISHED: "Hasil dipublikasikan",
  ADD_CANDIDATE: "Calon ditambahkan",
  UPDATE_CANDIDATE: "Calon diperbarui",
  DELETE_CANDIDATE: "Calon dihapus",
  ADD_VOTERS: "Pemilih ditambahkan",
  REMOVE_VOTER: "Pemilih dihapus",
  PUBLISH_RESULTS: "Hasil dipublikasikan",
  RESET_VOTER_VOTE: "Hak pilih dibuka kembali",
};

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
        <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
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

function InfoRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 py-2">
      <span className="mt-0.5 text-text-disabled">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
          {label}
        </p>
        <div className="text-sm text-text-primary">{value}</div>
      </div>
    </div>
  );
}

const emptyForm = {
  number: "",
  name: "",
  imageKey: "",
  wakilName: "",
  wakilImageKey: "",
  vision: "",
  mission: "",
  program: "",
  bio: "",
  proposalFileKey: "",
};

const AdminElectionDetail = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const { data: election, isLoading } = useElectionBySlug(slug);
  const electionId = election?.id ?? "";
  const { data: auditLog } = useAuditLog(electionId);

  const createCandidate = useCreateCandidate();
  const updateCandidate = useUpdateCandidate();
  const deleteCandidate = useDeleteCandidate();
  const setStatus = useSetElectionStatus();
  const publish = usePublishResults();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const closeForm = () => {
    setShowForm(false);
    resetForm();
  };

  const startCreate = () => {
    resetForm();
    setShowForm(true);
  };

  const startEdit = (c: any) => {
    setForm({
      number: String(c.number),
      name: c.name ?? "",
      imageKey: c.imageKey ?? "",
      wakilName: c.wakilName ?? "",
      wakilImageKey: c.wakilImageKey ?? "",
      vision: c.vision ?? "",
      mission: c.mission ?? "",
      program: c.program ?? "",
      bio: c.bio ?? "",
      proposalFileKey: c.proposalFileKey ?? "",
    });
    setEditingId(c.id);
    setShowForm(true);
  };

  const handleSubmitCandidate = async () => {
    if (!form.name || !form.number) {
      toast.error("Nomor dan nama wajib diisi");
      return;
    }
    const input = {
      number: Number(form.number),
      name: form.name,
      imageKey: form.imageKey || undefined,
      wakilName: form.wakilName || undefined,
      wakilImageKey: form.wakilImageKey || undefined,
      vision: form.vision || undefined,
      mission: form.mission || undefined,
      program: form.program || undefined,
      bio: form.bio || undefined,
      proposalFileKey: form.proposalFileKey || undefined,
    };
    const res: any = editingId
      ? await updateCandidate.mutateAsync({ id: editingId, input })
      : await createCandidate.mutateAsync({ electionId, input });
    if (res?.success) closeForm();
  };

  if (isLoading) {
    return (
      <AdminManagementShell
        title="Pemilihan"
        description="Memuat detail pemilihan..."
      >
        <p className="text-text-secondary">Memuat...</p>
      </AdminManagementShell>
    );
  }

  if (!election) {
    return (
      <AdminManagementShell
        title="Pemilihan"
        description="Data tidak ditemukan."
      >
        <Link
          href="/dashboard/pemilihan"
          className={buttonVariants({ variant: "outline" })}
        >
          Kembali ke daftar pemilihan
        </Link>
      </AdminManagementShell>
    );
  }

  const editable =
    election.status === "DRAFT" || election.status === "SCHEDULED";
  const candidates = election.candidates ?? [];
  const canSchedule =
    election.status === "DRAFT" &&
    candidates.length >= 1 &&
    election.openAt &&
    election.closeAt;

  return (
    <AdminManagementShell
      title={election.title}
      description={
        election.description || "Kelola calon, jadwal, dan status pemilihan."
      }
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/dashboard/pemilihan"
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            <IconArrowLeft className="size-4" aria-hidden />
            Kembali ke daftar
          </Link>
          <span className="text-text-disabled">/</span>
          <Badge
            variant="outline"
            className={cn("capitalize", statusClass[election.status])}
          >
            {statusLabel[election.status] ?? election.status}
          </Badge>
          {election.period && (
            <Badge variant="secondary">{election.period}</Badge>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Calon"
            value={candidates.length}
            hint="Kandidat terdaftar"
            icon={<IconUsers className="size-4" />}
          />
          <StatCard
            label="Suara masuk"
            value={election._count?.receipts ?? 0}
            hint="Pemilih yang sudah memilih"
            icon={<IconCheck className="size-4" />}
          />
          <StatCard
            label="Pemilih"
            value={election.eligibleCount ?? "-"}
            hint={scopeLabel[election.voterScope] ?? election.voterScope}
            icon={<IconUsers className="size-4" />}
          />
          <StatCard
            label="Aturan"
            value={
              election.winnerRule === "ABSOLUTE_MAJORITY" ? ">50%" : "Plurality"
            }
            hint={
              election.quorumPercent
                ? `Quorum ${election.quorumPercent}%`
                : "Tanpa quorum"
            }
            icon={<IconTrophy className="size-4" />}
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Informasi pemilihan</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
              <InfoRow
                label="Jadwal buka"
                value={formatDate(election.openAt)}
                icon={<IconCalendar className="size-4" />}
              />
              <InfoRow
                label="Jadwal tutup"
                value={formatDate(election.closeAt)}
                icon={<IconClock className="size-4" />}
              />
              <InfoRow
                label="Aturan menang"
                value={ruleLabel[election.winnerRule] ?? election.winnerRule}
                icon={<IconTrophy className="size-4" />}
              />
              <InfoRow
                label="Cakupan pemilih"
                value={scopeLabel[election.voterScope] ?? election.voterScope}
                icon={<IconUsers className="size-4" />}
              />
              <InfoRow
                label="Visibilitas hasil"
                value={
                  visibilityLabel[election.resultVisibility] ??
                  election.resultVisibility
                }
                icon={<IconEye className="size-4" />}
              />
              <InfoRow
                label="Slug"
                value={
                  <span className="font-mono text-xs">{election.slug}</span>
                }
                icon={<IconFileText className="size-4" />}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Aksi</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {canSchedule && (
                <ConfirmStatusDialog
                  title="Jadwalkan pemilihan ini?"
                  description={
                    "Menjadwalkan memindahkan status dari Draft ke Terjadwal. Setelah ini tidak bisa kembali ke Draft, dan voting bisa dibuka sesuai jadwal. Pastikan calon dan jadwal sudah benar."
                  }
                  triggerLabel="Jadwalkan pemilihan"
                  triggerIcon={<IconCalendar className="size-4" />}
                  confirmLabel="Ya, jadwalkan"
                  isPending={setStatus.isPending}
                  onConfirm={() => setStatus.mutate({ electionId, to: "SCHEDULED" })}
                />
              )}
              {election.status === "SCHEDULED" && (
                <ConfirmStatusDialog
                  title="Buka voting sekarang?"
                  description={
                    "Membuka voting memindahkan status ke Dibuka dan memberitahu anggota. Setelah ini tidak bisa kembali ke Terjadwal; untuk mengakhiri harus menutup voting. Pastikan calon, jadwal, dan daftar pemilih sudah benar."
                  }
                  triggerLabel="Buka voting"
                  confirmLabel="Ya, buka voting"
                  isPending={setStatus.isPending}
                  onConfirm={() => setStatus.mutate({ electionId, to: "OPEN" })}
                />
              )}
              {election.status === "OPEN" && (
                <ConfirmStatusDialog
                  title="Tutup voting sekarang?"
                  description={
                    "Menutup voting memindahkan status ke Ditutup dan menghentikan semua pemilih. Setelah ini tidak bisa membuka voting kembali; untuk hasil harus mempublikasikan hasil. Pastikan semua suara sudah masuk."
                  }
                  triggerLabel="Tutup voting"
                  triggerVariant="secondary"
                  confirmLabel="Ya, tutup voting"
                  isPending={setStatus.isPending}
                  onConfirm={() => setStatus.mutate({ electionId, to: "CLOSED" })}
                />
              )}
              {election.status === "CLOSED" && (
                <ConfirmStatusDialog
                  title="Publikasikan hasil pemilihan?"
                  description={
                    "Memublikasikan hasil memindahkan status pemilihan ke Dipublikasikan dan mengirim notifikasi ke semua anggota. Status tidak bisa dikembalikan ke Ditutup. Pastikan rekapitulasi sudah benar."
                  }
                  triggerLabel="Publikasikan hasil"
                  confirmLabel="Ya, publikasikan"
                  isPending={publish.isPending}
                  onConfirm={() => publish.mutate(electionId)}
                />
              )}
              {election.status === "PUBLISHED" && (
                <ConfirmStatusDialog
                  title="Arsipkan pemilihan ini?"
                  description={
                    "Mengarsipkan memindahkan status pemilihan ke Arsip. Pemilihan tidak bisa dibuka kembali atau dikembalikan ke status sebelumnya, dan anggota tidak bisa memilih lagi. Hasil tetap bisa dilihat. Lanjutkan?"
                  }
                  triggerLabel="Arsipkan"
                  triggerIcon={<IconArchive className="size-4" />}
                  confirmLabel="Ya, arsipkan"
                  isPending={setStatus.isPending}
                  onConfirm={() => setStatus.mutate({ electionId, to: "ARCHIVED" })}
                />
              )}
              <Link
                href={`/dashboard/pemilihan/${slug}/hasil`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                <IconTrophy className="size-4" />
                Lihat hasil
              </Link>
              <Link
                href={`/dashboard/pemilihan/${slug}/pemilih`}
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                <IconUsers className="size-4" />
                Kelola pemilih
              </Link>
              {editable && (
                <Link
                  href={`/dashboard/pemilihan/${slug}/edit`}
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  <IconPencil className="size-4" />
                  Edit pemilihan
                </Link>
              )}
              {editable && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    showForm && !editingId ? closeForm() : startCreate()
                  }
                >
                  {showForm && !editingId ? (
                    <>
                      <IconX className="size-4" /> Tutup form calon
                    </>
                  ) : (
                    <>
                      <IconPlus className="size-4" /> Tambah calon
                    </>
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        <section className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="subheadline text-text-primary">Daftar calon</h2>
              <p className="footnote text-text-secondary">
                {candidates.length} calon terdaftar. Calon hanya bisa diubah
                saat status draft atau terjadwal.
              </p>
            </div>
          </div>

          {candidates.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-8 text-center">
              <p className="text-sm text-text-disabled">Belum ada calon.</p>
              {editable && (
                <Button
                  size="sm"
                  className="mt-3"
                  onClick={startCreate}
                >
                  <IconPlus className="size-4" /> Tambah calon pertama
                </Button>
              )}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {candidates.map((c: any) => (
                <Card key={c.id} className="overflow-hidden">
                  <CardContent className="space-y-3 p-4">
                    <div className="flex items-start gap-3">
                      {c.imageKey ? (
                        <Image
                          src={
                            c.imageKey.startsWith("http")
                              ? c.imageKey
                              : `https://utfs.io/f/${c.imageKey}`
                          }
                          alt={c.name}
                          width={64}
                          height={64}
                          className="size-16 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-border bg-muted font-mono text-lg text-text-secondary">
                          {c.number}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-xs text-text-secondary">
                          Calon #{c.number}
                        </p>
                        <p className="truncate font-semibold text-text-primary">
                          {c.name}
                        </p>
                        {c.wakilName && (
                          <p className="text-xs text-text-secondary">
                            Wakil: {c.wakilName}
                          </p>
                        )}
                      </div>
                      {editable && (
                        <div className="flex shrink-0 items-center gap-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            aria-label={`Edit calon ${c.name}`}
                            onClick={() => startEdit(c)}
                          >
                            <IconPencil className="size-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            aria-label={`Hapus calon ${c.name}`}
                            onClick={() => {
                              if (confirm(`Hapus calon ${c.name}?`))
                                deleteCandidate.mutate(c.id);
                            }}
                          >
                            <IconTrash className="size-4 text-destructive" />
                          </Button>
                        </div>
                      )}
                    </div>

                    <div className="grid gap-2 text-sm">
                      {c.vision && (
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
                            Visi
                          </p>
                          <p className="line-clamp-2 text-text-primary">
                            {c.vision}
                          </p>
                        </div>
                      )}
                      {c.mission && (
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
                            Misi
                          </p>
                          <p className="line-clamp-2 text-text-primary">
                            {c.mission}
                          </p>
                        </div>
                      )}
                      {c.program && (
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
                            Program
                          </p>
                          <p className="line-clamp-2 text-text-primary">
                            {c.program}
                          </p>
                        </div>
                      )}
                    </div>

                    {c.proposalFileKey && (
                      <a
                        href={
                          c.proposalFileKey.startsWith("http")
                            ? c.proposalFileKey
                            : `https://utfs.io/f/${c.proposalFileKey}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex text-xs font-medium text-primary underline-offset-4 hover:underline"
                      >
                        Lihat proposal
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        {editable && showForm && (
          <Card>
            <CardHeader>
              <CardTitle>
                {editingId ? "Edit calon" : "Tambah calon"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="candidate-number">
                    Nomor urut <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    id="candidate-number"
                    type="number"
                    min={1}
                    value={form.number}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, number: e.target.value }))
                    }
                  />
                  <FieldDescription>
                    Nomor unik calon di pemilihan ini.
                  </FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="candidate-name">
                    Nama ketua <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    id="candidate-name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                  />
                  <FieldDescription>
                    Nama lengkap yang tampil di surat suara.
                  </FieldDescription>
                </Field>
                <Field className="sm:col-span-2">
                  <FieldLabel htmlFor="candidate-wakil">Nama wakil</FieldLabel>
                  <Input
                    id="candidate-wakil"
                    value={form.wakilName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, wakilName: e.target.value }))
                    }
                  />
                  <FieldDescription>
                    Opsional, untuk pemilihan tipe pasangan.
                  </FieldDescription>
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel>Foto ketua</FieldLabel>
                  <UploadCandidateImage
                    value={form.imageKey}
                    onChange={(key) =>
                      setForm((f) => ({ ...f, imageKey: key }))
                    }
                    deleteOnRemove={!editingId}
                  />
                  <FieldDescription>
                    Opsional. Ditampilkan di surat suara dan halaman calon.
                  </FieldDescription>
                </Field>
                <Field>
                  <FieldLabel>Foto wakil</FieldLabel>
                  <UploadCandidateImage
                    value={form.wakilImageKey}
                    onChange={(key) =>
                      setForm((f) => ({ ...f, wakilImageKey: key }))
                    }
                    deleteOnRemove={!editingId}
                  />
                  <FieldDescription>
                    Opsional, untuk pemilihan tipe pasangan.
                  </FieldDescription>
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="candidate-vision">Visi</FieldLabel>
                  <Textarea
                    id="candidate-vision"
                    value={form.vision}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, vision: e.target.value }))
                    }
                  />
                  <FieldDescription>Visi singkat calon.</FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="candidate-mission">Misi</FieldLabel>
                  <Textarea
                    id="candidate-mission"
                    value={form.mission}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, mission: e.target.value }))
                    }
                  />
                  <FieldDescription>
                    Misi utama yang ingin dijalankan.
                  </FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="candidate-program">
                    Program kerja
                  </FieldLabel>
                  <Textarea
                    id="candidate-program"
                    value={form.program}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, program: e.target.value }))
                    }
                  />
                  <FieldDescription>Program kerja prioritas.</FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="candidate-bio">
                    Latar belakang
                  </FieldLabel>
                  <Textarea
                    id="candidate-bio"
                    value={form.bio}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, bio: e.target.value }))
                    }
                  />
                  <FieldDescription>
                    Ringkasan pengalaman atau latar belakang calon.
                  </FieldDescription>
                </Field>
              </div>

              <Field>
                <FieldLabel>Proposal (PDF)</FieldLabel>
                <UploadCandidatePdf
                  value={form.proposalFileKey}
                  onChange={(key) =>
                    setForm((f) => ({ ...f, proposalFileKey: key }))
                  }
                  deleteOnRemove={!editingId}
                />
                <FieldDescription>
                  Opsional. Dokumen proposal yang bisa diunduh anggota.
                </FieldDescription>
              </Field>

              <div className="flex justify-end gap-2 border-t border-border pt-4">
                <Button variant="outline" onClick={closeForm}>
                  Batal
                </Button>
                <Button
                  onClick={handleSubmitCandidate}
                  disabled={createCandidate.isPending || updateCandidate.isPending}
                >
                  {createCandidate.isPending || updateCandidate.isPending
                    ? "Menyimpan..."
                    : editingId
                      ? "Simpan perubahan"
                      : "Simpan calon"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconHistory className="size-4 text-accent" /> Riwayat aktivitas
            </CardTitle>
          </CardHeader>
          <CardContent>
            {(auditLog ?? []).length === 0 ? (
              <p className="text-sm text-text-disabled">Belum ada aktivitas.</p>
            ) : (
              <ol className="space-y-3">
                {(auditLog ?? []).map((log: any) => (
                  <li key={log.id} className="flex items-start gap-3 text-sm">
                    <span
                      className="mt-1 size-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden
                    />
                    <div>
                      <p className="text-text-primary">
                        {auditLabel[log.action] ?? log.action}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {formatDate(log.createdAt)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminManagementShell>
  );
};

export default AdminElectionDetail;
