import {
  IconArrowUpRight,
  IconBrandInstagram,
  IconHeadset,
  IconShieldCheck,
} from "@tabler/icons-react";

import { SettingsCard } from "./settings-card";

export function SettingsHelpCard() {
  return (
    <SettingsCard
      step="04"
      eyebrow="Bantuan"
      title="Kendala Teknis"
      icon={<IconHeadset />}
    >
      <p className="text-sm leading-relaxed text-landing-cream-muted">
        Halaman ini khusus admin. Untuk kendala akun, bug, atau pertanyaan
        seputar pengelolaan situs, hubungi pengurus melalui kanal resmi PPI
        Bartın.
      </p>

      <a
        href="https://www.instagram.com/ppibartin/"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-3 rounded-xl border border-landing-border bg-landing-bg/55 p-4 transition-colors hover:border-landing-fg/30 hover:bg-landing-surface focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:outline-none"
      >
        <span className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-landing-border bg-landing-surface text-landing-lamp-glow"
          >
            <IconBrandInstagram className="size-4.5" />
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-landing-cream-muted">
              Instagram resmi
            </span>
            <span className="block text-sm font-medium text-landing-fg">
              @ppibartin
            </span>
          </span>
        </span>
        <IconArrowUpRight
          aria-hidden
          className="size-4 shrink-0 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-landing-fg"
        />
      </a>

      <div className="mt-auto flex items-start gap-2 rounded-xl border border-landing-border bg-landing-bg/55 p-3 text-xs leading-relaxed text-landing-cream-muted">
        <IconShieldCheck
          aria-hidden
          className="mt-0.5 size-4 shrink-0 text-landing-leaf-light"
        />
        <p>
          Akses halaman dibatasi untuk role{" "}
          <span className="font-mono text-landing-fg">ADMIN</span>. Perubahan
          pada kartu Pemilihan Ketua tersimpan langsung ke database.
        </p>
      </div>
    </SettingsCard>
  );
}
