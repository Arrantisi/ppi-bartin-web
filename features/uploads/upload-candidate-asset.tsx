"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { FileRejection, useDropzone } from "react-dropzone";
import { toast } from "sonner";
import {
  IconCloudUpload,
  IconExternalLink,
  IconFileText,
  IconLoader2,
  IconTrash,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useConstruct } from "@/hooks/use-construct-url";
import { useUploadThing } from "@/lib/uploadthing";
import { cn } from "@/lib/utils";
import { deleteUploadedFile } from "@/server/actions/delete-upload";

type TUploadKind = "image" | "pdf";

type TUploadAssetProps = {
  kind: TUploadKind;
  value?: string;
  onChange: (key: string) => void;
  maxSizeMB: number;
  hint: string;
  label: string;
  deleteOnRemove?: boolean;
};

const endpointByKind = {
  image: "onOploadCandidate",
  pdf: "onOploadCandidatePdf",
} as const;

const acceptByKind = {
  image: { "image/*": [] },
  pdf: { "application/pdf": [] },
};

export function UploadCandidateImage({
  value,
  onChange,
  deleteOnRemove = true,
}: {
  value?: string;
  onChange: (key: string) => void;
  deleteOnRemove?: boolean;
}) {
  return (
    <UploadAsset
      kind="image"
      value={value}
      onChange={onChange}
      maxSizeMB={2}
      label="Tarik & lepas foto"
      hint="JPG, PNG, atau WEBP · Maks 2 MB"
      deleteOnRemove={deleteOnRemove}
    />
  );
}

export function UploadCandidatePdf({
  value,
  onChange,
  deleteOnRemove = true,
}: {
  value?: string;
  onChange: (key: string) => void;
  deleteOnRemove?: boolean;
}) {
  return (
    <UploadAsset
      kind="pdf"
      value={value}
      onChange={onChange}
      maxSizeMB={8}
      label="Tarik & lepas proposal"
      hint="PDF · Maks 8 MB"
      deleteOnRemove={deleteOnRemove}
    />
  );
}

function UploadAsset({
  kind,
  value,
  onChange,
  maxSizeMB,
  hint,
  label,
  deleteOnRemove = true,
}: TUploadAssetProps) {
  const [progress, setProgress] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const valueUrl = useConstruct(value || "");

  const { startUpload, isUploading } = useUploadThing(
    endpointByKind[kind],
    {
      onClientUploadComplete: (res) => {
        const key = res[0]?.key;
        setProgress(0);
        if (!key) {
          toast.error("Upload selesai tetapi file tidak ditemukan");
          return;
        }
        onChange(key);
        toast.success(
          kind === "image" ? "Foto berhasil diunggah" : "Proposal berhasil diunggah",
        );
      },
      onUploadError: (error) => {
        setProgress(0);
        toast.error("Gagal mengunggah file", { description: error.message });
      },
      onUploadProgress: setProgress,
    },
  );

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file) startUpload([file]);
    },
    [startUpload],
  );

  const onDropRejected = useCallback(
    (rejections: FileRejection[]) => {
      rejections.forEach(({ file, errors }) => {
        errors.forEach((err) => {
          if (err.code === "file-too-large") {
            toast.warning("File terlalu besar", {
              description: `"${file.name}" ${(file.size / (1024 * 1024)).toFixed(
                2,
              )} MB, melebihi batas ${maxSizeMB} MB.`,
            });
          } else if (err.code === "file-invalid-type") {
            toast.warning("Format tidak didukung", {
              description:
                kind === "image"
                  ? "Gunakan file gambar (JPG, PNG, WEBP)."
                  : "Gunakan file PDF.",
            });
          } else if (err.code === "too-many-files") {
            toast.warning("Terlalu banyak file", {
              description: "Unggah satu file saja.",
            });
          }
        });
      });
    },
    [kind, maxSizeMB],
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    onDropRejected,
    accept: acceptByKind[kind],
    maxFiles: 1,
    maxSize: maxSizeMB * 1024 * 1024,
    multiple: false,
  });

  const handleDelete = async () => {
    if (!value || deleting) return;
    if (!deleteOnRemove) {
      onChange("");
      return;
    }
    setDeleting(true);
    try {
      const result = await deleteUploadedFile(value);
      if (!result.success) {
        toast.error(result.error || "Gagal menghapus file");
        return;
      }
      onChange("");
      toast.info("File dihapus");
    } catch {
      toast.error("Gagal menghapus file");
    } finally {
      setDeleting(false);
    }
  };

  if (isUploading) {
    return (
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4">
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <IconLoader2 className="size-4 animate-spin text-accent" aria-hidden />
          Mengunggah file...
        </div>
        <Progress value={progress} className="h-1" />
        <p className="font-mono text-xs text-text-secondary">{progress}%</p>
      </div>
    );
  }

  if (value) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
        {kind === "image" ? (
          <Image
            src={valueUrl}
            alt="Pratinjau foto calon"
            width={64}
            height={64}
            className="size-16 shrink-0 rounded-lg border border-border object-cover"
          />
        ) : (
          <span className="flex size-16 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-accent">
            <IconFileText className="size-7" aria-hidden />
          </span>
        )}

        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-text-primary">
            {kind === "image" ? "Foto siap dipakai" : "Proposal siap dipakai"}
          </p>
          <p className="text-xs text-text-secondary">
            {kind === "image"
              ? "Foto akan tampil di surat suara dan halaman calon."
              : "Anggota bisa membuka dokumen ini dari halaman calon."}
          </p>
          {kind === "pdf" && (
            <a
              href={valueUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              Lihat file
              <IconExternalLink className="size-3" aria-hidden />
            </a>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <Button type="button" variant="outline" size="sm" onClick={open}>
            Ganti
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Hapus file"
            onClick={handleDelete}
            disabled={deleting}
          >
            <IconTrash className="size-4 text-destructive" />
          </Button>
        </div>

        <input {...getInputProps()} />
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      role="button"
      tabIndex={0}
      aria-label={label}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-surface px-4 py-6 text-center transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isDragActive
          ? "border-primary bg-accent-subtle"
          : "hover:border-primary/50 hover:bg-surface-hover",
      )}
    >
      <input {...getInputProps()} />
      <span className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-accent">
        {kind === "image" ? (
          <IconCloudUpload className="size-5" aria-hidden />
        ) : (
          <IconFileText className="size-5" aria-hidden />
        )}
      </span>
      <p className="text-sm font-medium text-text-primary">
        {isDragActive ? "Lepaskan file di sini" : label}
      </p>
      <p className="text-xs text-text-secondary">{hint}</p>
      <p className="text-xs text-text-disabled">atau klik untuk memilih file</p>
    </div>
  );
}
