"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconMenu2, IconX } from "@tabler/icons-react";
import { ThemeToggle } from "@/components/buttons";
import { Button } from "@/components/ui/button";
import { useScroll } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Tentang", href: "/#about" },
  { label: "Berita", href: "/berita" },
  { label: "Acara", href: "/acara" },
  { label: "Keuangan", href: "/#finance" },
  { label: "Kontak", href: "/#contact" },
];

export const Navbar = () => {
  const scrolled = useScroll(10);
  const [open, setOpen] = useState(false);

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
        "sticky top-0 z-50 w-full border-b border-transparent transition-colors",
        scrolled && "border-border bg-bg/90 backdrop-blur-md",
      )}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4"
      >
        <div className="flex items-center gap-5">
          <Link
            href="/"
            aria-label="Beranda PPI Bartın"
            className="-ml-1 flex items-center gap-2.5 rounded-lg p-1 transition-colors hover:bg-surface"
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

          <div className="hidden items-center gap-0.5 md:flex">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                size="sm"
                variant="ghost"
                render={<Link href={link.href} />}
              >
                {link.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button
            className="hidden sm:inline-flex"
            size="sm"
            render={<Link href="/home" />}
          >
            Masuk ke Portal
            <IconArrowRight aria-hidden className="size-4" />
          </Button>

          <Button
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="md:hidden"
            onClick={() => setOpen((value) => !value)}
            size="icon"
            variant="outline"
          >
            {open ? (
              <IconX aria-hidden className="size-4.5" />
            ) : (
              <IconMenu2 aria-hidden className="size-4.5" />
            )}
          </Button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-b border-border bg-bg px-4 pb-4 md:hidden"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                className="flex items-center justify-between border-b border-border py-3.5 text-sm font-medium text-text-primary last:border-b-0"
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
                <IconArrowRight
                  aria-hidden
                  className="size-4 text-text-disabled"
                />
              </Link>
            ))}
          </nav>

          <Button
            className="mt-3 w-full sm:hidden"
            render={<Link href="/home" onClick={() => setOpen(false)} />}
          >
            Masuk ke Portal
            <IconArrowRight aria-hidden className="size-4" />
          </Button>
        </div>
      )}
    </header>
  );
};
