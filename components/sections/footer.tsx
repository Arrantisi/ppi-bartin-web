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
      { label: "Portal anggota", href: "/login" },
      { label: "Masuk", href: "/home" },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="relative mx-auto w-full max-w-5xl border-x border-t border-border bg-bg">
      <div className="grid gap-8 p-4 sm:p-6 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Link
            href="/"
            aria-label="Beranda PPI Bartın"
            className="flex w-fit items-center gap-2.5"
          >
            <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-surface">
              <Image
                src="/logo-ppi-webp.webp"
                alt=""
                width={18}
                height={18}
                className="size-[18px] object-contain"
              />
            </span>
            <span className="text-sm font-semibold tracking-[-0.01em] text-text-primary">
              PPI Bartın
            </span>
          </Link>

          <p className="mt-4 max-w-xs text-balance text-xs leading-relaxed text-text-secondary sm:text-sm">
            Portal digital Persatuan Pelajar Indonesia di Bartın, Türkiye.
            Dibuat untuk memudahkan akses informasi dan kegiatan anggota.
          </p>

          <div className="mt-4 flex items-center gap-2">
            <a
              aria-label="Instagram PPI Bartın (buka di tab baru)"
              className="inline-flex size-7 items-center justify-center rounded-md border border-border text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-ring"
              href="https://www.instagram.com/ppibartin/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <IconBrandInstagram aria-hidden className="size-4" />
            </a>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-disabled">
              @ppibartin
            </span>
          </div>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
              {group.title}
            </h2>
            <ul className="mt-3 space-y-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    className="text-xs text-text-secondary transition-colors hover:text-text-primary sm:text-sm"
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

      <div className="flex flex-col gap-3 border-t border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-disabled">
          © 2026 PPI Bartın · Bartın, Türkiye
        </p>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-text-disabled">Tema</span>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
};
