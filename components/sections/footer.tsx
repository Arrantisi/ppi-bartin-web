import Image from "next/image";
import Link from "next/link";
import { IconBrandInstagram } from "@tabler/icons-react";
import { ThemeToggle } from "@/components/buttons";

const footerGroups = [
  {
    title: "Layanan",
    links: [
      { label: "Berita", href: "/berita" },
      { label: "Acara", href: "/acara" },
      { label: "Transparansi keuangan", href: "/#finance" },
    ],
  },
  {
    title: "Organisasi",
    links: [
      { label: "Tentang kami", href: "/#about" },
      { label: "Kabinet", href: "/kabinet" },
      { label: "Portal anggota", href: "/login" },
      { label: "Masuk", href: "/home" },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="landing-grain relative isolate w-full overflow-hidden border-t border-landing-border bg-landing-bg">
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 52% 80% at 16% 40%, color-mix(in srgb, var(--landing-burgundy-deep) 24%, transparent) 0%, transparent 72%), radial-gradient(ellipse 40% 60% at 86% 70%, color-mix(in srgb, var(--landing-lamp-glow) 5%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-8 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              aria-label="Beranda PPI Bartın"
              className="group inline-flex w-fit items-center gap-2.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
            >
              <span className="flex size-9 items-center justify-center rounded-lg border border-landing-border bg-landing-surface transition-colors group-hover:border-landing-fg/25">
                <Image
                  src="/logo-ppi-webp.webp"
                  alt=""
                  width={20}
                  height={20}
                  className="size-5 object-contain"
                />
              </span>
              <span
                className="font-display text-lg font-medium tracking-[-0.02em] text-landing-fg"
                style={{ fontVariationSettings: '"opsz" 72, "SOFT" 40' }}
              >
                PPI Bartın
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-balance text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
              Portal digital Persatuan Pelajar Indonesia di Bartın, Türkiye.
              Dibuat untuk memudahkan akses informasi dan kegiatan anggota.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <a
                aria-label="Instagram PPI Bartın (buka di tab baru)"
                className="group inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/65 py-1 pr-3.5 pl-1 text-xs font-medium text-landing-fg transition-colors hover:border-landing-fg/25 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
                href="https://www.instagram.com/ppibartin/"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="flex size-7 items-center justify-center rounded-full border border-landing-border bg-landing-bg/70 text-landing-lamp-glow">
                  <IconBrandInstagram aria-hidden className="size-4" />
                </span>
                <span className="font-mono text-[11px] tracking-[0.04em] text-landing-cream-muted transition-colors group-hover:text-landing-fg">
                  @ppibartin
                </span>
              </a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-landing-cream-muted">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-landing-lamp-glow"
                />
                {group.title}
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      className="text-xs text-landing-cream-muted transition-colors hover:text-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg sm:text-sm"
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 border-t border-landing-border">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-landing-cream-muted">
            © 2026 PPI Bartın · Bartın, Türkiye
          </p>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-landing-cream-muted">
              Tema
            </span>
            <ThemeToggle className="size-8 rounded-full border-landing-border bg-landing-surface/65 text-landing-cream-muted hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg" />
          </div>
        </div>
      </div>
    </footer>
  );
};
