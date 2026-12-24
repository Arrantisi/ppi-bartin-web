"use client";

import { useForm } from "@tanstack/react-form";

import {
  useCreateCandidate,
  useUpdateCandidate,
} from "@/hooks/use-pemilihan-ketua";
import {
  UploadCandidateImage,
  UploadCandidatePdf,
} from "@/features/uploads/upload-candidate-asset";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RichTextEditor } from "@/components/ui/rich-text-editor-dynamic";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { candidateSchema, type TcandidateInput } from "@/schemas/pemilihan-ketua";
import type { TCandidate } from "@/types/pemilihan-ketua";
import { stripHtml } from "@/utils/meta-description";
import { toRichTextHtml } from "@/utils/rich-text";

type Props = {
  electionId: string;
  /** Calon yang sedang diedit; `null` berarti mode tambah. */
  candidate: TCandidate | null;
  onClose: () => void;
};

const RICH_TEXT_MAX = 5000;

const toDefaultValues = (c: TCandidate | null): TcandidateInput => ({
  // NaN = belum diisi; ditolak oleh schema dengan pesan "wajib berupa angka".
  number: c ? c.number : Number.NaN,
  name: c?.name ?? "",
  imageKey: c?.imageKey ?? "",
  wakilName: c?.wakilName ?? "",
  wakilImageKey: c?.wakilImageKey ?? "",
  vision: c?.vision ?? "",
  // Data lama berupa teks biasa diubah ke paragraf HTML agar baris terjaga.
  mission: toRichTextHtml(c?.mission),
  program: toRichTextHtml(c?.program),
  bio: toRichTextHtml(c?.bio),
  proposalFileKey: c?.proposalFileKey ?? "",
});

const richTextFields = [
  {
    name: "mission",
    label: "Misi",
    placeholder: "Tulis misi calon, gunakan numbered list untuk tiap poin...",
    description: "Misi utama yang ingin dijalankan.",
  },
  {
    name: "program",
    label: "Program kerja",
    placeholder: "Tulis program kerja prioritas...",
    description: "Program kerja prioritas.",
  },
  {
    name: "bio",
    label: "Latar belakang",
    placeholder: "Pengalaman organisasi, pendidikan, prestasi...",
    description: "Ringkasan pengalaman atau latar belakang calon.",
  },
] as const;

export function CandidateForm({ electionId, candidate, onClose }: Props) {
  const createCandidate = useCreateCandidate();
  const updateCandidate = useUpdateCandidate();
  const isEdit = !!candidate;

  const form = useForm({
    defaultValues: toDefaultValues(candidate),
    validators: { onSubmit: candidateSchema },
    onSubmit: async ({ value }) => {
      const res = candidate
        ? await updateCandidate.mutateAsync({ id: candidate.id, input: value })
        : await createCandidate.mutateAsync({ electionId, input: value });
      if (res?.success) onClose();
    },
  });

  return (
    <Card className="rounded-2xl border border-landing-border bg-landing-surface/75 shadow-none">
      <CardHeader className="border-b border-landing-border pb-3">
        <CardTitle className="font-display text-lg font-medium text-landing-fg">
          {isEdit ? "Edit calon" : "Tambah calon"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="space-y-4"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            void form.handleSubmit();
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="number">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor="candidate-number">
                      Nomor urut <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      id="candidate-number"
                      type="number"
                      min={1}
                      aria-invalid={isInvalid}
                      value={
                        Number.isNaN(field.state.value) ? "" : field.state.value
                      }
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.valueAsNumber)}
                    />
                    <FieldDescription>
                      Nomor unik calon di pemilihan ini.
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>

            <form.Field name="name">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor="candidate-name">
                      Nama ketua <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      id="candidate-name"
                      aria-invalid={isInvalid}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                    <FieldDescription>
                      Nama lengkap yang tampil di surat suara.
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>

            <form.Field name="wakilName">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field className="sm:col-span-2" data-invalid={isInvalid}>
                    <FieldLabel htmlFor="candidate-wakil">Nama wakil</FieldLabel>
                    <Input
                      id="candidate-wakil"
                      aria-invalid={isInvalid}
                      value={field.state.value ?? ""}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                    <FieldDescription>
                      Opsional, untuk pemilihan tipe pasangan.
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="imageKey">
              {(field) => (
                <Field>
                  <FieldLabel>Foto ketua</FieldLabel>
                  <UploadCandidateImage
                    value={field.state.value ?? ""}
                    onChange={(key) => field.handleChange(key)}
                    deleteOnRemove={!isEdit}
                  />
                  <FieldDescription>
                    Opsional. Ditampilkan di surat suara dan halaman calon.
                  </FieldDescription>
                </Field>
              )}
            </form.Field>
            <form.Field name="wakilImageKey">
              {(field) => (
                <Field>
                  <FieldLabel>Foto wakil</FieldLabel>
                  <UploadCandidateImage
                    value={field.state.value ?? ""}
                    onChange={(key) => field.handleChange(key)}
                    deleteOnRemove={!isEdit}
                  />
                  <FieldDescription>
                    Opsional, untuk pemilihan tipe pasangan.
                  </FieldDescription>
                </Field>
              )}
            </form.Field>
          </div>

          <form.Field name="vision">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor="candidate-vision">Visi</FieldLabel>
                  <Textarea
                    id="candidate-vision"
                    aria-invalid={isInvalid}
                    value={field.state.value ?? ""}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  <FieldDescription>
                    Visi singkat calon, cukup satu atau dua kalimat.
                  </FieldDescription>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          {richTextFields.map((item) => (
            <form.Field key={item.name} name={item.name}>
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                const length = stripHtml(field.state.value).length;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel>{item.label}</FieldLabel>
                    <RichTextEditor
                      toolbar="basic"
                      ariaLabel={item.label}
                      placeholder={item.placeholder}
                      value={field.state.value ?? ""}
                      onChange={(html) => field.handleChange(html)}
                      className="min-h-32"
                    />
                    <FieldDescription className="flex justify-between gap-2">
                      <span>{item.description}</span>
                      <span className="font-mono">
                        {length}/{RICH_TEXT_MAX}
                      </span>
                    </FieldDescription>
                    {isInvalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
          ))}

          <form.Field name="proposalFileKey">
            {(field) => (
              <Field>
                <FieldLabel>Proposal (PDF)</FieldLabel>
                <UploadCandidatePdf
                  value={field.state.value ?? ""}
                  onChange={(key) => field.handleChange(key)}
                  deleteOnRemove={!isEdit}
                />
                <FieldDescription>
                  Opsional. Dokumen proposal yang bisa diunduh anggota.
                </FieldDescription>
              </Field>
            )}
          </form.Field>

          <div className="flex justify-end gap-2 border-t border-landing-border pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25"
            >
              Batal
            </Button>
            <form.Subscribe selector={(s) => s.isSubmitting}>
              {(isSubmitting) => (
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-full border-landing-burgundy bg-landing-burgundy px-5 text-landing-cream hover:bg-landing-burgundy-hover"
                >
                  {isSubmitting
                    ? "Menyimpan..."
                    : isEdit
                      ? "Simpan perubahan"
                      : "Simpan calon"}
                </Button>
              )}
            </form.Subscribe>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
