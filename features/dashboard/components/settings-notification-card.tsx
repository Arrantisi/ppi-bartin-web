"use client";

import {
  IconBell,
  IconBellRinging,
  IconCircleCheck,
} from "@tabler/icons-react";

import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { useMounted } from "@/hooks/use-mounted";
import { usePushNotifications } from "@/hooks/use-push-notifications";

import { SettingsCard, SettingsStatusPill } from "./settings-card";

export function SettingsNotificationCard() {
  const { pushEnabled, pushLoading, toggle, getSubtitle, isUnsupported } =
    usePushNotifications();
  const mounted = useMounted();

  const unsupported = mounted && isUnsupported;
  const subtitle = mounted ? getSubtitle() : undefined;
  const status = unsupported ? "Tak didukung" : pushEnabled ? "Aktif" : "Nonaktif";

  return (
    <SettingsCard
      step="03"
      eyebrow="Notifikasi"
      title="Notifikasi Perangkat"
      icon={
        pushEnabled && !unsupported ? <IconBellRinging /> : <IconBell />
      }
      status={
        <span aria-live="polite">
          <SettingsStatusPill tone={pushEnabled && !unsupported ? "active" : "neutral"}>
            {pushEnabled && !unsupported ? (
              <IconCircleCheck className="size-3.5" aria-hidden />
            ) : (
              <IconBell className="size-3.5" aria-hidden />
            )}
            {status}
          </SettingsStatusPill>
        </span>
      }
    >
      <p className="text-sm leading-relaxed text-landing-cream-muted">
        Terima pemberitahuan acara, berita, tiket masuk, dan pemilihan langsung
        di perangkat ini.
      </p>

      <div className="flex items-center justify-between gap-4 rounded-xl border border-landing-border bg-landing-bg/55 p-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-landing-border bg-landing-surface text-landing-lamp-glow"
          >
            {pushEnabled ? (
              <IconBellRinging className="size-4.5" />
            ) : (
              <IconBell className="size-4.5" />
            )}
          </span>
          <div className="min-w-0 space-y-1">
            <label
              htmlFor="settings-push-switch"
              className="text-sm font-medium text-landing-fg"
            >
              Notifikasi push
            </label>
            <p
              id="settings-push-hint"
              className="text-xs leading-relaxed text-landing-cream-muted"
            >
              {subtitle ??
                (pushLoading
                  ? "Memproses perubahan notifikasi…"
                  : pushEnabled
                    ? "Perangkat ini terdaftar untuk menerima notifikasi."
                    : "Aktifkan untuk mendaftarkan perangkat ini.")}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {pushLoading ? (
            <Spinner
              className="size-4 text-landing-cream-muted"
              aria-label="Memproses notifikasi"
            />
          ) : null}
          <Switch
            id="settings-push-switch"
            checked={pushEnabled}
            disabled={pushLoading || unsupported}
            onCheckedChange={toggle}
            aria-describedby="settings-push-hint"
            className="data-checked:border-landing-burgundy data-checked:bg-landing-burgundy"
          />
        </div>
      </div>

      <p className="mt-auto border-t border-landing-border pt-3 text-xs leading-relaxed text-landing-cream-muted">
        Notifikasi push pemilihan otomatis ditahan saat modul pemilihan
        disembunyikan dari anggota.
      </p>
    </SettingsCard>
  );
}
