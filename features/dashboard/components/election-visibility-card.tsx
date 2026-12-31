"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import {
  IconCrown,
  IconEye,
  IconEyeOff,
  IconPointFilled,
} from "@tabler/icons-react";
import { toast } from "sonner";

import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { setElectionEnabled } from "@/server/actions/pemilihan-ketua";

import { SettingsCard, SettingsStatusPill } from "./settings-card";

const IMPACT_WHEN_ON = [
  "Banner dan menu Pemilihan tampil untuk seluruh anggota.",
  "Anggota bisa membuka halaman pemilihan dan memilih saat jadwal dibuka.",
  "Notifikasi push pemilihan dikirim saat status berubah atau hasil terbit.",
] as const;

const IMPACT_WHEN_OFF = [
  "Banner, menu, dan halaman pemilihan disembunyikan dari anggota.",
  "Voting anggota dan seluruh notifikasi push pemilihan ditahan.",
  "Admin dan KPU tetap bisa mengelola lewat portal masing-masing.",
] as const;

export function ElectionVisibilityCard({
  initialEnabled,
}: {
  initialEnabled: boolean;
}) {
  const router = useRouter();
  const [enabled, setEnabled] = useState(initialEnabled);

  const mutation = useMutation({
    mutationFn: (next: boolean) => setElectionEnabled({ enabled: next }),
    onSuccess: (result, next) => {
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      setEnabled(next);
      toast.success(
        result.message ??
          (next
            ? "Pemilihan ditampilkan ke anggota"
            : "Pemilihan disembunyikan dari anggota"),
      );
      router.refresh();
    },
    onError: () => toast.error("Terjadi kesalahan server"),
  });

  const impacts = enabled ? IMPACT_WHEN_ON : IMPACT_WHEN_OFF;

  return (
    <SettingsCard
      step="01"
      eyebrow="Modul Pemilihan"
      title="Pemilihan Ketua"
      icon={<IconCrown />}
      status={
        <span aria-live="polite">
          <SettingsStatusPill tone={enabled ? "active" : "neutral"}>
            {enabled ? (
              <IconEye className="size-3.5" aria-hidden />
            ) : (
              <IconEyeOff className="size-3.5" aria-hidden />
            )}
            {enabled ? "Tampil" : "Tersembunyi"}
          </SettingsStatusPill>
        </span>
      }
    >
      <p className="text-sm leading-relaxed text-landing-cream-muted">
        Atur apakah modul pemilihan ditampilkan ke anggota. Pengaturan ini hanya
        bisa diubah admin dan langsung berlaku tanpa deploy ulang.
      </p>

      <div className="flex items-center justify-between gap-4 rounded-xl border border-landing-border bg-landing-bg/55 p-4">
        <div className="min-w-0 space-y-1">
          <label
            htmlFor="election-visibility-switch"
            className="text-sm font-medium text-landing-fg"
          >
            Tampilkan ke anggota
          </label>
          <p
            id="election-visibility-hint"
            className="text-xs leading-relaxed text-landing-cream-muted"
          >
            {enabled
              ? "Modul aktif untuk anggota dan notifikasi pemilihan berjalan normal."
              : "Modul nonaktif untuk anggota. Tim KPU dan admin tetap punya akses penuh."}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {mutation.isPending ? (
            <Spinner
              className="size-4 text-landing-cream-muted"
              aria-label="Menyimpan pengaturan pemilihan"
            />
          ) : null}
          <Switch
            id="election-visibility-switch"
            checked={enabled}
            disabled={mutation.isPending}
            onCheckedChange={(checked) => mutation.mutate(checked)}
            aria-describedby="election-visibility-hint"
            className="data-checked:border-landing-burgundy data-checked:bg-landing-burgundy"
          />
        </div>
      </div>

      <ul
        aria-label="Dampak pengaturan pemilihan"
        className="space-y-2 border-t border-landing-border pt-4"
      >
        {impacts.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-xs leading-relaxed text-landing-cream-muted"
          >
            <IconPointFilled
              className="mt-0.5 size-3.5 shrink-0 text-landing-lamp-glow"
              aria-hidden
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </SettingsCard>
  );
}
