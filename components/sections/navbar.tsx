"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconArrowRight, IconMenu2, IconX } from "@tabler/icons-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ThemeToggle } from "@/components/buttons";
import { Button } from "@/components/ui/button";
import { useScroll } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Tentang", href: "/#about" },
  { label: "Berita", href: "/berita" },
  { label: "Acara", href: "/acara" },
  { label: "Kabinet", href: "/kabinet" },
  { label: "Keuangan", href: "/#finance" },
  { label: "Kontak", href: "/#contact" },
];

export const Navbar = () => {
  const scrolled = useScroll(10);
  const pathname = usePathname();
  const reduced = Boolean(useReducedMotion());
  const [open, setOpen] = useState(false);

  const isLandingTop = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        isLandingTop
          ? "border-transparent bg-landing-bg"
          : "border-landing-border bg-landing-bg/92 backdrop-blur-md",
      )}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-4"
      >
        {/* Kiri: Emblem resmi + Wordmark Fraunces */}
        <Link
          href="/"
          aria-label="Beranda PPI Bartın"
          onClick={() => setOpen(false)}
          className="group -ml-1 inline-flex items-center gap-2.5 rounded-xl p-1 transition-colors hover:bg-landing-surface/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
        >
          <span className="flex size-8 items-center justify-center rounded-lg border border-landing-border bg-landing-surface transition-colors group-hover:border-landing-fg/25">
            <Image
              src="/logo-ppi-webp.webp"
              alt=""
              width={18}
              height={18}
              className="size-[18px] object-contain"
            />
          </span>
          <span
            className="font-display text-[1.05rem] font-medium tracking-[-0.02em] text-landing-fg"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 40' }}
          >
            PPI Bartın
          </span>
          <span className="hidden rounded border border-landing-border bg-landing-surface/70 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-landing-cream-muted lg:inline-block">
            TR
          </span>
        </Link>

        {/* Tengah: Kapsul Navigasi Editorial */}
        <div className="hidden items-center gap-0.5 rounded-full border border-landing-border bg-landing-surface/70 p-1 md:flex">
          {navLinks.map((link) => {
            const isRouteLink = !link.href.includes("#");
            const isActive =
              isRouteLink &&
              (pathname === link.href || pathname.startsWith(`${link.href}/`));

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow",
                  isActive
                    ? "bg-landing-burgundy text-landing-cream"
                    : "text-landing-cream-muted hover:bg-landing-bg/70 hover:text-landing-fg",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Kanan: Theme toggle + Pill CTA Burgundy + Tombol Mobile */}
        <div className="flex items-center gap-2">
          <ThemeToggle className="size-8 rounded-full border-landing-border bg-landing-surface/65 text-landing-cream-muted hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg" />

          <Button
            className="group hidden h-8.5 rounded-full border-landing-burgundy bg-landing-burgundy pr-1 pl-3.5 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:inline-flex sm:h-8.5"
            size="sm"
            render={<Link href="/home" />}
          >
            Masuk ke Portal
            <span className="ml-0.5 flex size-6 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
              <IconArrowRight
                aria-hidden
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Button>

          <Button
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="size-8.5 rounded-full border-landing-border bg-landing-surface/75 text-landing-fg hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg md:hidden"
            onClick={() => setOpen((value) => !value)}
            size="icon"
            variant="outline"
          >
            {open ? (
              <IconX aria-hidden className="size-4" />
            ) : (
              <IconMenu2 aria-hidden className="size-4" />
            )}
          </Button>
        </div>
      </nav>

      {/* Drawer Navigasi Mobile */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-t border-landing-border bg-landing-bg px-4 pt-2 pb-4 md:hidden"
          >
            <nav aria-label="Navigasi mobile" className="flex flex-col">
              {navLinks.map((link, idx) => {
                const isRouteLink = !link.href.includes("#");
                const isActive =
                  isRouteLink &&
                  (pathname === link.href ||
                    pathname.startsWith(`${link.href}/`));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between border-b border-landing-border py-3 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] text-landing-lamp-glow/80">
                        0{idx + 1}
                      </span>
                      <span
                        className={cn(
                          "font-display text-base tracking-[-0.01em] transition-colors",
                          isActive
                            ? "font-semibold text-landing-lamp-glow"
                            : "text-landing-fg group-hover:text-landing-lamp-glow",
                        )}
                      >
                        {link.label}
                      </span>
                    </span>
                    <IconArrowRight
                      aria-hidden
                      className="size-4 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:text-landing-fg"
                    />
                  </Link>
                );
              })}
            </nav>

            <Button
              className="group mt-3.5 h-10 w-full justify-between rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-sm font-medium text-landing-cream hover:bg-landing-burgundy-hover sm:hidden"
              render={<Link href="/home" onClick={() => setOpen(false)} />}
            >
              <span>Masuk ke Portal</span>
              <span className="flex size-7 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
                <IconArrowRight
                  aria-hidden
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
