"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  IconArrowRight,
  IconIdBadge2,
  IconUserCircle,
} from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { formSchema, type FormSchema } from "@/schemas/auth";
import { completeProfile } from "@/server/actions/setting-user";

const ValidateNameField = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const form = useForm({
    defaultValues: {
      nomor_siswa: "",
      nama_siswa: "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }: { value: FormSchema }) => {
      setLoading(true);

      const matched = await completeProfile(
        value.nomor_siswa,
        value.nama_siswa,
      );
      if (matched.success) {
        toast.success("Berhasil", { description: matched.message });
        router.push("/home");
      } else {
        toast.error("Gagal", { description: matched.error });
      }

      setLoading(false);
    },
  });

  return (
    <div className="w-full">
      <div className="mb-5 border-b border-landing-border pb-4">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-landing-cream-muted">
          Formulir Pencocokan Data
        </p>
        <h2 className="mt-1 font-display text-xl font-medium tracking-[-0.015em] text-landing-fg">
          Lengkapi Identitas Anggota
        </h2>
      </div>

      <form
        className="space-y-5"
        id="register-form"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <form.Field name="nomor_siswa">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field>
                <FieldLabel
                  htmlFor={field.name}
                  className="text-xs font-semibold text-landing-fg"
                >
                  <IconIdBadge2
                    aria-hidden
                    className="size-4 text-landing-lamp-glow"
                  />
                  Nomor Öğrenci
                  <span className="text-danger">*</span>
                </FieldLabel>

                <Input
                  id={field.name}
                  inputMode="numeric"
                  placeholder="Contoh: 12345678"
                  className="h-11 rounded-xl border-landing-border bg-landing-bg/80 px-3.5 text-sm text-landing-fg placeholder:text-landing-cream-muted/60 focus-visible:border-landing-burgundy focus-visible:ring-landing-lamp-glow/35"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />

                <FieldDescription className="text-xs leading-relaxed text-landing-cream-muted">
                  Gunakan nomor öğrenci yang kamu daftarkan saat pengisian data
                  diri di{" "}
                  <strong className="font-semibold text-landing-fg">
                    PPI Bartın
                  </strong>
                  .
                </FieldDescription>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="nama_siswa">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field>
                <FieldLabel
                  htmlFor={field.name}
                  className="text-xs font-semibold text-landing-fg"
                >
                  <IconUserCircle
                    aria-hidden
                    className="size-4 text-landing-lamp-glow"
                  />
                  Nama Lengkap
                </FieldLabel>

                <Input
                  id={field.name}
                  placeholder="Masukkan nama sesuai ijazah atau paspor"
                  className="h-11 rounded-xl border-landing-border bg-landing-bg/80 px-3.5 text-sm text-landing-fg placeholder:text-landing-cream-muted/60 focus-visible:border-landing-burgundy focus-visible:ring-landing-lamp-glow/35"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />

                <FieldDescription className="text-xs leading-relaxed text-landing-cream-muted">
                  Nama lengkap membantu sinkronisasi database anggota menjadi
                  lebih akurat.
                </FieldDescription>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <div className="pt-2">
          <Button
            type="submit"
            form="register-form"
            disabled={loading}
            className="group h-11 w-full justify-between rounded-full border-2 border-landing-burgundy bg-landing-burgundy pr-1.5 pl-5 text-sm font-semibold text-landing-cream hover:border-landing-burgundy-hover hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-surface sm:h-11"
          >
            <span>{loading ? "Mencocokkan Data..." : "Cocokkan Data"}</span>
            <span className="flex size-7.5 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
              {loading ? (
                <Spinner className="size-3.5" />
              ) : (
                <IconArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              )}
            </span>
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ValidateNameField;
