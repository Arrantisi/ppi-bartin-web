"use client";

import { customerServiceSchema, TcustomerServiceSchema } from "@/schemas/customer-service";
import { customerService } from "@/server/actions/customer-service";
import { useForm } from "@tanstack/react-form";
import { useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IconChartDots3,
  IconFileText,
  IconTag,
  IconTypography,
  IconPhoto,
  IconTrash,
  IconUpload,
} from "@tabler/icons-react";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useDropzone } from "react-dropzone";
import { useUploadThing } from "@/lib/uploadthing";
import Image from "next/image";
import { imageUrl } from "@/utils/image-url";

const catagoryTrigger = [
  { ctg: "dokumen", label: "Ikamet & Legalitas" },
  { ctg: "akademik", label: "Masalah Kampus/TÖMER" },
  { ctg: "akomodasi", label: "Masalah Asrama/Ev" },
  { ctg: "teknis", label: "Error Web/Aplikasi" },
  { ctg: "finansial", label: "Dana & Beasiswa" },
  { ctg: "saran", label: "Kritik & Saran" },
];

const levelTrigger = [
  { ctg: "rendah", label: "Santai (Informasi Umum)" },
  { ctg: "sedang", label: "Sedang (Butuh Bantuan)" },
  { ctg: "darurat", label: "Darurat (Penting Sekali)" },
];

const MAX_FILES = 5;

export const CustomerServiceForm = () => {
  const [lengthOfDeskripsi, setLengthOfDeskripsi] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [files, setFiles] = useState<{ key: string; url: string; name: string }[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const router = useRouter();

  const { startUpload } = useUploadThing("onOploadCustomerService", {
    onClientUploadComplete: (res) => {
      const newFiles = res.map((r) => ({
        key: r.key,
        url: imageUrl(r.key),
        name: r.name ?? r.key,
      }));
      setFiles((prev) => [...prev, ...newFiles]);
      setUploading(false);
      setUploadProgress(0);
    },
    onUploadProgress: (p) => {
      setUploadProgress(p);
    },
    onUploadError: () => {
      toast.error("Gagal mengunggah file");
      setUploading(false);
    },
  });

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (files.length + acceptedFiles.length > MAX_FILES) {
        toast.error(`Maksimal ${MAX_FILES} file`);
        return;
      }
      setUploading(true);
      await startUpload(acceptedFiles);
    },
    [files.length, startUpload],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxSize: 4 * 1024 * 1024,
    maxFiles: MAX_FILES,
    onDropRejected: (rejected) => {
      const err = rejected[0]?.errors[0];
      if (err?.code === "file-too-large") toast.error("Maksimal 4MB per file");
      else if (err?.code === "too-many-files") toast.error(`Maksimal ${MAX_FILES} file`);
      else toast.error("File tidak didukung");
    },
  });

  const removeFile = (key: string) => {
    setFiles((prev) => prev.filter((f) => f.key !== key));
  };

  const form = useForm({
    validators: { onSubmit: customerServiceSchema },
    onSubmit: async ({ value }: { value: TcustomerServiceSchema }) => {
      setIsLoading(true);
      const payload = { ...value, fileKeys: files.map((f) => f.key) };
      const fetch = await customerService(payload);
      if (!fetch.success) {
        toast.error(fetch.error);
      } else if (fetch.success) {
        toast.success(fetch.message);
        router.push("/home/profile");
        form.reset();
      }
      setIsLoading(false);
    },
    defaultValues: {
      catagory: "",
      level: "",
      message: "",
      subject: "",
    },
  });

  return (
    <div>
      <form
        id="customer-service-form"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit(e);
        }}
        className="space-y-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <form.Field name="catagory">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field>
                  <FieldLabel className="text-landing-fg">
                    <IconTag size={16} className="text-landing-lamp-glow" />
                    Kategori
                    <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Select
                    name={field.name}
                    value={field.state.value}
                    onValueChange={field.handleChange}
                  >
                    <SelectTrigger
                      id="select-catagory-cs"
                      data-invalid={isInvalid}
                      className="h-10 rounded-xl border-2 border-landing-border bg-landing-bg/70 text-landing-fg focus-visible:ring-landing-lamp-glow"
                    >
                      <SelectValue placeholder={"Pilih Kategori"} />
                    </SelectTrigger>
                    <SelectContent className="border-landing-border bg-landing-surface text-landing-fg">
                      {catagoryTrigger.map(({ ctg, label }) => (
                        <SelectItem key={ctg} value={ctg}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="level">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field>
                  <FieldLabel className="text-landing-fg">
                    <IconChartDots3 size={16} className="text-landing-lamp-glow" />
                    Level
                    <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Select
                    name={field.name}
                    value={field.state.value}
                    onValueChange={field.handleChange}
                  >
                    <SelectTrigger
                      id="select-level-cs"
                      data-invalid={isInvalid}
                      className="h-10 rounded-xl border-2 border-landing-border bg-landing-bg/70 text-landing-fg focus-visible:ring-landing-lamp-glow"
                    >
                      <SelectValue placeholder={"Level prioritas"} />
                    </SelectTrigger>
                    <SelectContent className="border-landing-border bg-landing-surface text-landing-fg">
                      {levelTrigger.map(({ ctg, label }) => (
                        <SelectItem key={ctg} value={ctg}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
        </div>

        <form.Field name="subject">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field>
                <FieldLabel className="text-landing-fg">
                  <IconTypography size={16} className="text-landing-lamp-glow" />
                  Subjek
                  <span className="text-destructive">*</span>
                </FieldLabel>
                <Textarea
                  id={field.name}
                  placeholder={"Tulis subjek singkat..."}
                  value={field.state.value}
                  className="min-h-12 rounded-xl border-2 border-landing-border bg-landing-bg/70 text-landing-fg placeholder:text-landing-cream-muted focus-visible:border-landing-fg/30 focus-visible:ring-landing-lamp-glow"
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="message">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field>
                <FieldLabel className="text-landing-fg">
                  <IconFileText size={16} className="text-landing-lamp-glow" />
                  Pesan <span className="text-destructive">*</span>
                </FieldLabel>
                <Textarea
                  id={field.name}
                  placeholder={"Tulis pesan kamu di sini..."}
                  value={field.state.value}
                  className="min-h-36 rounded-xl border-2 border-landing-border bg-landing-bg/70 text-landing-fg placeholder:text-landing-cream-muted focus-visible:border-landing-fg/30 focus-visible:ring-landing-lamp-glow"
                  onChange={(e) => {
                    field.handleChange(e.target.value);
                    setLengthOfDeskripsi(e.target.value.length);
                  }}
                />
                <FieldDescription className="text-right font-mono text-[11px] text-landing-cream-muted">
                  {lengthOfDeskripsi} karakter
                </FieldDescription>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <div>
          <FieldLabel className="text-landing-fg">
            <IconPhoto size={16} className="text-landing-lamp-glow" />
            Lampiran foto
            <span className="ml-1 text-[11px] font-normal text-landing-cream-muted">
              (opsional, maks {MAX_FILES} foto)
            </span>
          </FieldLabel>

          <div
            {...getRootProps()}
            className={`mt-2 cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
              isDragActive
                ? "border-landing-burgundy bg-landing-burgundy/10"
                : "border-landing-border bg-landing-bg/60 hover:border-landing-fg/30"
            }`}
          >
            <input {...getInputProps()} />
            {uploading ? (
              <div className="flex flex-col items-center gap-2">
                <Spinner />
                <p className="text-sm text-landing-cream-muted">
                  Mengunggah... {uploadProgress}%
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <IconUpload className="size-7 text-landing-lamp-glow" />
                <p className="text-sm text-landing-fg">
                  Tarik & lepas foto di sini, atau klik untuk memilih
                </p>
                <p className="font-mono text-[11px] text-landing-cream-muted">
                  JPG, PNG, WebP · Maks 4MB per file
                </p>
              </div>
            )}
          </div>

          {files.length > 0 && (
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {files.map((file) => (
                <div
                  key={file.key}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-landing-border"
                >
                  <Image
                    src={file.url}
                    alt={file.name}
                    fill
                    sizes="(max-width: 640px) 33vw, 20vw"
                    className="object-cover"
                  />
                  <button
                    type="button"
                    aria-label={`Hapus lampiran ${file.name}`}
                    onClick={() => removeFile(file.key)}
                    className="absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-landing-ink/80 text-landing-cream opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <IconTrash className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </form>

      <Button
        form="customer-service-form"
        disabled={isLoading || uploading}
        className="mt-6 h-11 w-full rounded-full border-landing-burgundy bg-landing-burgundy text-sm font-medium text-landing-cream hover:bg-landing-burgundy-hover"
        type="submit"
      >
        {isLoading ? (
          <>
            <Spinner /> Mengirim
          </>
        ) : (
          "Kirim Pesan"
        )}
      </Button>
    </div>
  );
};
