"use client";

import { useTheme } from "next-themes";
import {
  IconDeviceDesktop,
  IconMoon,
  IconPalette,
  IconSun,
} from "@tabler/icons-react";

import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

import { SettingsCard } from "./settings-card";

type TThemeOption = {
  value: "light" | "dark" | "system";
  label: string;
  icon: typeof IconSun;
};

const THEME_OPTIONS: TThemeOption[] = [
  { value: "light", label: "Terang", icon: IconSun },
  { value: "dark", label: "Gelap", icon: IconMoon },
  { value: "system", label: "Sistem", icon: IconDeviceDesktop },
];

export function SettingsThemeCard() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const activeTheme = mounted ? theme : undefined;
  const activeOption = THEME_OPTIONS.find(
    (option) => option.value === activeTheme,
  );
  const activeLabel = activeOption
    ? activeOption.value === "system" && resolvedTheme
      ? `Sistem · ${resolvedTheme === "dark" ? "Gelap" : "Terang"}`
      : activeOption.label
    : null;

  return (
    <SettingsCard
      step="02"
      eyebrow="Tampilan"
      title="Tema Antarmuka"
      icon={<IconPalette />}
    >
      <p className="text-sm leading-relaxed text-landing-cream-muted">
        Pilih suasana tampilan panel admin. Mode Sistem mengikuti pengaturan
        perangkatmu dan langsung diterapkan ke seluruh halaman.
      </p>

      <div
        role="group"
        aria-label="Pilih tema tampilan"
        className="grid grid-cols-3 gap-1 rounded-xl border border-landing-border bg-landing-bg/55 p-1"
      >
        {THEME_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isSelected = activeTheme === option.value;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setTheme(option.value)}
              className={cn(
                "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border px-2 py-2.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:outline-none",
                isSelected
                  ? "border-landing-burgundy bg-landing-burgundy text-landing-cream"
                  : "border-transparent text-landing-cream-muted hover:bg-landing-surface hover:text-landing-fg",
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              <span className="truncate">{option.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-landing-border pt-3 text-xs">
        <span className="text-landing-cream-muted">
          Preferensi tema tersimpan di perangkat ini.
        </span>
        <span
          aria-live="polite"
          className="font-mono text-[11px] uppercase tracking-[0.1em] text-landing-fg-soft"
        >
          {activeLabel ? `Aktif: ${activeLabel}` : "Memuat…"}
        </span>
      </div>
    </SettingsCard>
  );
}
