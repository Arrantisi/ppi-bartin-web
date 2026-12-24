"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IconArrowRight, IconAt } from "@tabler/icons-react";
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
import { formUsername, type FormUsername } from "@/schemas/auth";
import { postUsername } from "@/server/actions/user";

const UsernameField = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const form = useForm({
    defaultValues: {
      username: "",
    },
    validators: {
      onSubmit: formUsername,
    },
    onSubmit: async ({ value }: { value: FormUsername }) => {
      setLoading(true);

      try {
        const result = await postUsername(value);

        if (result.success) {
          toast.success("Username tersimpan", { description: result.message });
          router.push("/complete-profile");
        } else {
          toast.error("Gagal menyimpan username", {
            description: result.error,
          });
        }
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="w-full">
      <div className="mb-5 border-b border-landing-border pb-4">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-landing-cream-muted">
          Identitas Portal
        </p>
        <h2 className="mt-1 font-display text-xl font-medium tracking-[-0.015em] text-landing-fg">
          Pilih Username Kamu
        </h2>
      </div>

      <form
        id="complete-profile-form"
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          form.handleSubmit();
        }}
      >
        <form.Field name="username">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field>
                <FieldLabel
                  htmlFor={field.name}
                  className="gap-1.5 text-xs font-semibold text-landing-fg"
                >
                  <IconAt
                    aria-hidden
                    className="size-4 text-landing-lamp-glow"
                  />
                  Username
                  <span className="text-danger">*</span>
                </FieldLabel>

                <Input
                  id={field.name}
                  name={field.name}
                  placeholder="contoh: ppibartin01"
                  className="h-11 rounded-xl border-landing-border bg-landing-bg/80 px-3.5 text-sm text-landing-fg placeholder:text-landing-cream-muted/60 focus-visible:border-landing-burgundy focus-visible:ring-landing-lamp-glow/35"
                  value={field.state.value}
                  onChange={(event) => field.handleChange(event.target.value)}
                />

                <FieldDescription className="text-xs leading-relaxed text-landing-cream-muted">
                  Username ini akan tampil di profil dan dipakai untuk identitas
                  akun kamu.
                </FieldDescription>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <div className="pt-2">
          <Button
            type="submit"
            disabled={loading}
            className="group h-11 w-full justify-between rounded-full border-2 border-landing-burgundy bg-landing-burgundy pr-1.5 pl-5 text-sm font-semibold text-landing-cream hover:border-landing-burgundy-hover hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-surface sm:h-11"
          >
            <span>{loading ? "Menyimpan..." : "Simpan Username"}</span>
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

export default UsernameField;
