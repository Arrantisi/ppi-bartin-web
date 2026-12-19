"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useForm } from "@tanstack/react-form";
import Link from "next/link";

import { createElection, updateElection } from "@/server/actions/pemilihan-ketua";
import { useElectionAdminBasePath } from "@/hooks/use-pemilihan-ketua";
import {
  createElectionSchema,
  updateElectionSchema,
} from "@/schemas/pemilihan-ketua";
import type { TElection } from "@/types/pemilihan-ketua";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DateTimePicker } from "@/components/dates/date-time-picker";
import { Switch } from "@/components/ui/switch";
import {
  IconCalendar,
  IconEye,
  IconFileText,
  IconPercentage,
  IconQrcode,
  IconTrophy,
  IconTypography,
  IconUsers,
} from "@tabler/icons-react";
import { ContentFormShell } from "@/components/layout/content-form-shell";

const SectionHeading = ({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description: string;
}) => (
  <div className="flex items-start gap-3">
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-bg font-mono text-[0.6875rem] text-text-secondary">
      {index}
    </span>
    <div className="space-y-1">
      <h2 className="subheadline text-text-primary">{title}</h2>
      <p className="footnote text-text-secondary">{description}</p>
    </div>
  </div>
);

export type TAdminElectionFormProps = {
  mode?: "create" | "edit";
  election?: TElection | null;
};

const AdminElectionForm = ({
  mode = "create",
  election,
}: TAdminElectionFormProps) => {
  const router = useRouter();
  const basePath = useElectionAdminBasePath();
  const [isLoading, setIsLoading] = useState(false);
  const isEdit = mode === "edit" && !!election;

  const form = useForm({
    defaultValues: {
      title: election?.title ?? "",
      description: election?.description ?? "",
      period: election?.period ?? "",
      type: (election?.type ?? "KETUA") as "KETUA" | "PASANGAN",
      openAt: (election?.openAt ? new Date(election.openAt) : null) as Date | null,
      closeAt: (election?.closeAt ? new Date(election.closeAt) : null) as Date | null,
      voterScope: (election?.voterScope ?? "MEMBERS") as "MEMBERS" | "PENGURUS" | "CUSTOM",
      winnerRule: (election?.winnerRule ?? "PLURALITY") as "PLURALITY" | "ABSOLUTE_MAJORITY",
      quorumPercent: election?.quorumPercent != null ? String(election.quorumPercent) : "",
      resultVisibility: (election?.resultVisibility ?? "AFTER_CLOSE") as "AFTER_CLOSE" | "ADMIN_ONLY" | "LIVE",
      requireQrScan: election?.requireQrScan ?? false,
    },
    validators: { onSubmit: (isEdit ? updateElectionSchema : createElectionSchema) as any },
    onSubmit: async ({ value }: any) => {
      setIsLoading(true);
      const payload: any = {
        title: value.title,
        description: value.description || undefined,
        period: value.period || undefined,
        type: value.type,
        openAt: value.openAt ?? null,
        closeAt: value.closeAt ?? null,
        voterScope: value.voterScope,
        winnerRule: value.winnerRule,
        quorumPercent: value.quorumPercent ? Number(value.quorumPercent) : null,
        resultVisibility: value.resultVisibility,
        requireQrScan: Boolean(value.requireQrScan),
      };
      const res: any = isEdit
        ? await updateElection(election!.id, payload)
        : await createElection(payload);
      setIsLoading(false);
      if (res?.success) {
        if (isEdit) {
          toast.success("Pemilihan diperbarui");
          router.push(`${basePath}/${election!.slug}`);
          router.refresh();
        } else {
          toast.success("Pemilihan dibuat");
          router.push(`${basePath}/${res.data.slug}`);
        }
      } else {
        toast.error(res?.error ?? "Gagal");
      }
    },
  });

  return (
    <div className="space-y-6">
      <form
        className="space-y-8 w-full"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <section className="space-y-5">
          <SectionHeading
            index="01"
            title="Informasi pemilihan"
            description="Judul, deskripsi, dan masa jabatan yang akan dilihat anggota."
          />

          <div className="grid grid-cols-1 gap-5">
            <form.Field name="title">
              {(field: any) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field>
                    <FieldLabel htmlFor={field.name}>
                      <IconTypography size={18} className="text-accent" />
                      Judul Pemilihan
                      <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      id={field.name}
                      placeholder="Contoh: Pemilihan Ketua PPI Bartin 2026/2027"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                    />
                    <FieldDescription>
                      Nama pemilihan yang tampil di dashboard dan halaman
                      anggota.
                    </FieldDescription>
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </form.Field>

            <form.Field name="description">
              {(field: any) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>
                    <IconFileText size={18} className="text-accent" />
                    Deskripsi
                  </FieldLabel>
                  <Textarea
                    id={field.name}
                    placeholder="Jelaskan tujuan dan ketentuan pemilihan ini..."
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  <FieldDescription>
                    Penjelasan singkat yang membantu anggota memahami konteks
                    pemilihan.
                  </FieldDescription>
                </Field>
              )}
            </form.Field>

            <form.Field name="period">
              {(field: any) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>
                      <IconCalendar size={18} className="text-accent" />
                      Periode (masa jabatan)
                    </FieldLabel>
                    <Input
                      id={field.name}
                      placeholder="2026/2027"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      aria-invalid={isInvalid || undefined}
                    />
                    <FieldDescription>
                      Masa jabatan ketua yang dipilih, misalnya 2026/2027.
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
          </div>
        </section>

        <section className="space-y-5 border-t border-border pt-8">
          <SectionHeading
            index="02"
            title="Aturan & peserta"
            description="Tentukan tipe pemilihan, cara menang, siapa yang boleh memilih, dan siapa yang boleh melihat hasil."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <form.Field name="type">
              {(field: any) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>Tipe Pemilihan</FieldLabel>
                    <Select
                      value={field.state.value}
                      onValueChange={field.handleChange}
                    >
                      <SelectTrigger data-invalid={isInvalid}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="KETUA">Ketua</SelectItem>
                        <SelectItem value="PASANGAN">Pasangan</SelectItem>
                      </SelectContent>
                    </Select>
                    <FieldDescription>
                      Pilih Ketua jika calon tunggal, Pasangan jika berpasangan
                      dengan wakil.
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>

            <form.Field name="winnerRule">
              {(field: any) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>
                      <IconTrophy size={18} className="text-accent" />
                      Aturan Menang
                    </FieldLabel>
                    <Select
                      value={field.state.value}
                      onValueChange={field.handleChange}
                    >
                      <SelectTrigger data-invalid={isInvalid}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PLURALITY">Plurality</SelectItem>
                        <SelectItem value="ABSOLUTE_MAJORITY">
                          Mayoritas absolut
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FieldDescription>
                      Plurality: suara terbanyak menang. Mayoritas absolut: perlu
                      lebih dari 50% suara.
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>

            <form.Field name="voterScope">
              {(field: any) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>
                      <IconUsers size={18} className="text-accent" />
                      Cakupan Pemilih
                    </FieldLabel>
                    <Select
                      value={field.state.value}
                      onValueChange={field.handleChange}
                    >
                      <SelectTrigger data-invalid={isInvalid}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="MEMBERS">Semua member</SelectItem>
                        <SelectItem value="PENGURUS">Pengurus</SelectItem>
                        <SelectItem value="CUSTOM">Daftar kustom</SelectItem>
                      </SelectContent>
                    </Select>
                    <FieldDescription>
                      Semua member: seluruh anggota terverifikasi. Daftar kustom:
                      pilih pemilih satu per satu setelah pemilihan dibuat.
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>

            <form.Field name="resultVisibility">
              {(field: any) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>
                      <IconEye size={18} className="text-accent" />
                      Visibilitas Hasil
                    </FieldLabel>
                    <Select
                      value={field.state.value}
                      onValueChange={field.handleChange}
                    >
                      <SelectTrigger data-invalid={isInvalid}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AFTER_CLOSE">
                          Setelah ditutup
                        </SelectItem>
                        <SelectItem value="ADMIN_ONLY">Hanya admin</SelectItem>
                        <SelectItem value="LIVE">Live</SelectItem>
                      </SelectContent>
                    </Select>
                    <FieldDescription>
                      Setelah ditutup: hasil tampil saat voting selesai. Hanya
                      admin: hasil tidak dipublikasikan ke anggota.
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>

            <form.Field name="quorumPercent">
              {(field: any) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field className="md:col-span-2" data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>
                      <IconPercentage size={18} className="text-accent" />
                      Quorum % (opsional)
                    </FieldLabel>
                    <Input
                      id={field.name}
                      type="number"
                      min={0}
                      max={100}
                      placeholder="Contoh: 50"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      aria-invalid={isInvalid || undefined}
                    />
                    <FieldDescription>
                      Persentase minimal partisipasi agar pemilihan dianggap sah.
                      Kosongkan jika tidak ada quorum.
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>

            <form.Field name="requireQrScan">
              {(field: any) => (
                <Field className="md:col-span-2">
                  <div className="flex items-start justify-between gap-4 rounded-xl border border-border bg-surface/50 p-4">
                    <div className="space-y-1">
                      <FieldLabel htmlFor="requireQrScan" className="cursor-pointer">
                        <IconQrcode size={18} className="text-accent" />
                        Wajib scan QR di lokasi (panggung)
                      </FieldLabel>
                      <FieldDescription>
                        Pemilih harus memindai QR dinamis yang ditampilkan KPU
                        di panggung sebelum daftar pilihan terbuka. Cocok untuk
                        pemilihan langsung di tempat.
                      </FieldDescription>
                    </div>
                    <Switch
                      id="requireQrScan"
                      checked={Boolean(field.state.value)}
                      onCheckedChange={(checked) => field.handleChange(checked)}
                    />
                  </div>
                </Field>
              )}
            </form.Field>
          </div>
        </section>

        <section className="space-y-5 border-t border-border pt-8">
          <SectionHeading
            index="03"
            title="Jadwal voting"
            description="Atur kapan voting dibuka dan ditutup. Jadwal ini juga menjadi pengingat bagi anggota."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <form.Field name="openAt">
              {(field: any) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>
                      <IconCalendar size={18} className="text-accent" />
                      Buka Voting
                    </FieldLabel>
                    <DateTimePicker
                      value={field.state.value}
                      onChange={(d) => field.handleChange(d)}
                    />
                    <FieldDescription>
                      Tanggal dan jam voting mulai dibuka untuk anggota.
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>

            <form.Field name="closeAt">
              {(field: any) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>
                      <IconCalendar size={18} className="text-accent" />
                      Tutup Voting
                    </FieldLabel>
                    <DateTimePicker
                      value={field.state.value}
                      onChange={(d) => field.handleChange(d)}
                    />
                    <FieldDescription>
                      Tanggal dan jam voting berakhir. Harus setelah waktu buka.
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
          </div>
        </section>

        <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
          <Link
            href={isEdit ? `${basePath}/${election!.slug}` : basePath}
            className={buttonVariants({ variant: "outline" })}
          >
            Batal
          </Link>
          <Button type="submit" disabled={isLoading}>
            {isLoading
              ? "Menyimpan..."
              : isEdit
                ? "Simpan perubahan"
                : "Buat Pemilihan"}
          </Button>
        </div>
      </form>
    </div>
  );
};

const AdminElectionFormContent = () => {
  const backHref = useElectionAdminBasePath();

  return (
    <div className="mr-4">
      <ContentFormShell
        eyebrow="pemilihan ketua"
        title="Buat pemilihan baru"
        description="Atur jadwal, aturan main, dan daftar pemilih untuk pemilihan kepengurusan PPI Bartın."
        backHref={backHref}
        tips={[
          "Pastikan waktu buka dan tutup voting sudah sesuai dengan zona waktu yang disepakati.",
          "Gunakan 'Daftar kustom' jika hak suara hanya diberikan kepada perwakilan atau anggota tertentu.",
          "Setelah pemilihan dibuat, jangan lupa menambahkan daftar kandidat sebelum voting dibuka.",
        ]}
      >
        <AdminElectionForm />
      </ContentFormShell>
    </div>
  );
};

export default AdminElectionFormContent;
export { AdminElectionForm };
