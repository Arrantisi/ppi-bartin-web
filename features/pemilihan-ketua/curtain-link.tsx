"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, type ComponentProps } from "react";

/**
 * Tautan yang memutar peralihan sebelum halamannya berganti. `play` memanggil `go`
 * begitu halamannya aman diganti. Tanpa peralihan bila pengguna memilih gerak minimal.
 */
export function CurtainLink({
  href,
  play,
  warm,
  onClick,
  onPointerEnter,
  onPointerDown,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {
  href: string;
  play: (link: HTMLElement, go: () => void) => Promise<void>;
  /** Menyiapkan gambar begitu tautannya disentuh. */
  warm?: () => void;
}) {
  const link = useRef<HTMLAnchorElement>(null);
  const router = useRouter();

  return (
    <Link
      {...props}
      href={href}
      onPointerEnter={(e) => {
        warm?.();
        onPointerEnter?.(e);
      }}
      onPointerDown={(e) => {
        warm?.();
        onPointerDown?.(e);
      }}
      onClick={(e) => {
        link.current = e.currentTarget;
        onClick?.(e);
      }}
      onNavigate={(e) => {
        if (!link.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        e.preventDefault();
        // Ketukan kedua selama layarnya masih berjalan diabaikan.
        if ("tirai" in document.documentElement.dataset) return;
        const from = window.location.pathname;
        let gone = false;
        const go = () => {
          // Tidak ditarik kembali bila pengguna sudah menekan tombol mundur.
          if (!gone && window.location.pathname === from) router.push(href);
          gone = true;
        };
        // Apa pun yang terjadi, halamannya tetap terbuka.
        void play(link.current, go).catch(() => {}).finally(go);
      }}
    />
  );
}
