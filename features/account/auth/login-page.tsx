"use client";

import Image from "next/image";
import Link from "next/link";
import { IconArrowLeft, IconBrandInstagram, IconCheck } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { GoogleProvider } from "@/components/buttons";
import { DecorIcon } from "@/components/efferd/decor-icon";
import { LoginPortalVector } from "@/features/account/auth/login-portal-vector";

const portalHighlights = [
  "Akses pengumuman resmi & arsip berita kampus",
  "Daftar agenda kegiatan organisasi cukup 1 klik",
  "Pantau laporan kas & transparansi anggota",
];

const LoginPage = () => {
  const reduced = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="login-heading"
      className="landing-grain relative isolate flex min-h-[calc(100svh-3.5rem)] w-full items-center overflow-hidden border-b border-landing-border bg-landing-bg py-10 sm:py-14"
    >
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 56% 52% at 22% 46%, color-mix(in srgb, var(--landing-burgundy-deep) 26%, transparent) 0%, transparent 72%), radial-gradient(ellipse 46% 44% at 80% 34%, color-mix(in srgb, var(--landing-lamp-glow) 10%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-8 px-4 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
        {/* Kolom Kiri: Narasi Portal + Ilustrasi Vektor 2D Beranimasi */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-landing-lamp-glow"
            />
            Portal Anggota · PPI Bartın
          </span>

          <h1
            id="login-heading"
            className="mt-4 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-fg sm:text-4xl lg:text-[2.75rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Satu pintu untuk seluruh{" "}
            <em className="italic text-landing-lamp-glow">aktivitas</em> di
            Bartın.
          </h1>

          <p className="mt-3.5 max-w-md text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
            Masuk dengan akun Google untuk melengkapi profil anggota, ikut
            kegiatan komunitas, dan menerima kabar resmi langsung di portal.
          </p>

          <div className="mt-6">
            <LoginPortalVector reduced={reduced} />
          </div>
        </motion.div>

        {/* Kolom Kanan: Panel Autentikasi Berbingkai DecorIcon */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative border-2 border-landing-border bg-landing-surface/85 p-6 sm:p-8"
        >
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="top-left"
          />
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="top-right"
          />
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="bottom-left"
          />
          <DecorIcon
            className="size-3.5 stroke-landing-lamp-glow"
            position="bottom-right"
          />

          {/* Emblem resmi + identitas */}
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl border border-landing-border bg-landing-bg">
              <Image
                src="/logo-ppi-webp.webp"
                alt=""
                width={22}
                height={22}
                className="size-[22px] object-contain"
              />
            </span>
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-landing-cream-muted">
                PPI Bartın · Türkiye
              </p>
              <p className="font-display text-lg font-medium tracking-[-0.015em] text-landing-fg">
                Masuk ke Portal
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-landing-cream-muted">
            Selamat datang! Gunakan akun Google kamu untuk masuk atau mulai
            pendaftaran anggota baru.
          </p>

          {/* Tombol Masuk Google bergaya pill burgundy */}
          <div className="mt-6">
            <GoogleProvider className="h-12 rounded-full border-2 border-landing-burgundy bg-landing-burgundy py-0 text-sm font-semibold text-landing-cream hover:border-landing-burgundy-hover hover:bg-landing-burgundy-hover hover:text-landing-cream focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-surface" />
          </div>

          {/* Ringkasan akses setelah masuk */}
          <ul className="mt-6 space-y-2.5 border-t border-landing-border pt-5">
            {portalHighlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-landing-fg-soft"
              >
                <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-landing-leaf/50 bg-landing-leaf/15 text-landing-leaf-light">
                  <IconCheck aria-hidden className="size-2.5 stroke-[2.8]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Footer bantuan & kembali ke beranda */}
          <div className="mt-6 flex flex-col gap-3 border-t border-landing-border pt-4 text-xs text-landing-cream-muted sm:flex-row sm:items-center sm:justify-between">
            <a
              href="https://www.instagram.com/ppibartin/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-landing-fg underline decoration-landing-border underline-offset-4 transition-colors hover:decoration-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
            >
              <IconBrandInstagram aria-hidden className="size-3.5" />
              Kendala login? Hubungi @ppibartin
            </a>

            <Link
              href="/"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-landing-cream-muted transition-colors hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
            >
              <IconArrowLeft aria-hidden className="size-3.5" />
              Ke beranda
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LoginPage;
