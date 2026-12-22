# Landing Closing Sections (FAQ, Contact, CTA, Footer) — Plan

status: done

## Overview

Menyelesaikan redesign landing page `/` dengan menyelaraskan 4 bagian penutup (`FAQ`, `Contact`, `CTA`, `Footer`) ke palet **Soft Black + Butter Cream + Burgundy**, tipografi **Fraunces**, tekstur `.landing-grain`, serta bahasa visual **ilustrasi vektor 2D flat beranimasi** (Motion `motion/react`, tanpa WebGL) yang sudah dipakai bagian atas landing.

1. **`FaqSection` (`/#faq`):**
   - Konten 6 FAQ dan komponen `components/ui/accordion.tsx` (Base UI) dipertahankan.
   - Tampil full-bleed `--landing-bg` + `.landing-grain` dengan judul Fraunces, eyebrow pill, dan panel accordion bergaya kartu permukaan gelap.
   - Kolom kiri menampilkan **ilustrasi vektor 2D beranimasi ringan** bertema kartu panduan + tanda tanya + gelembung bantuan (SVG + Motion, menghormati `useReducedMotion()`).
   - Tautan pada jawaban (Instagram `@ppibartin` & Bantuan Portal) mengikuti warna sorotan `--landing-lamp-glow`.
2. **`ContactSection` (`/#contact`):**
   - Tiga kanal nyata dipertahankan: Instagram `@ppibartin` (eksternal), Bantuan Portal (`/home/customer-service`), dan Ikut Kegiatan (`/acara`).
   - Full-bleed palet `--landing-*` + `.landing-grain`, judul Fraunces, kartu kanal dengan aksen vektor 2D beranimasi pada header/kartu.
3. **`CtaSection`:**
   - `DecorIcon` di sudut bingkai dan 2 CTA (`/home` dan `/berita`) dipertahankan.
   - Bingkai full-bleed palet `--landing-*` + `.landing-grain`, tombol pill burgundy `Masuk ke Portal` dengan lingkaran panah butter cream (serasi dengan Hero & Navbar), plus aksen vektor 2D beranimasi.
4. **`Footer`:**
   - Palet `--landing-*` dengan wordmark Fraunces, mempertahankan link Layanan & Organisasi, tautan Instagram `@ppibartin`, dan `ThemeToggle` dari `components/buttons.tsx`.
   - Aman dipakai di `app/(public)/layout.tsx` dan `app/not-found.tsx` (tidak bergantung pada konteks halaman landing saja).
5. **`app/page.tsx`:**
   - Hapus pembungkus lama `<div className="mx-auto w-full max-w-5xl border-x border-border">` setelah seluruh section penutup full-bleed.

Progres pengerjaan per bagian: **seluruh bagian (FAQ, Contact, CTA, Footer, `app/page.tsx`) selesai.**

> Update 2026-12-20 — Mode terang/gelap: seluruh token landing kini adaptif terhadap tema aktif (lihat `docs/archive/ui-infra/theme-mode-plan.md` dan `design-guideline.md`). Permukaan, border, teks, serta ilustrasi memakai token adaptif; kanvas ilustrasi gelap tetap memakai token stage/bright agar kontras terjaga di kedua tema.

## Database Model (Prisma)

Tidak ada perubahan schema Prisma. FAQ memakai konten statis, Contact memakai tautan statis, CTA memakai tautan internal, Footer memakai tautan publik dan `ThemeToggle`.

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

| File | Perubahan |
| --- | --- |
| `components/sections/faq-section.tsx` | Rewrite full-bleed `/#faq` palet `--landing-*`, judul Fraunces, accordion Base UI bergaya landing, entrance Motion, dan ilustrasi vektor 2D |
| `components/sections/faq-illustration/faq-guide-vector.tsx` | Baru: ilustrasi vektor 2D beranimasi kartu panduan, tanda tanya, dan gelembung bantuan |
| `components/sections/contact-section.tsx` | Rewrite full-bleed `/#contact` palet `--landing-*`, judul Fraunces, 3 kanal nyata + aksen vektor 2D beranimasi |
| `components/sections/contact-illustration/contact-postcard-vector.tsx` | Baru: aksen vektor 2D beranimasi amplop, pesawat kertas, dan jalur putus-putus |
| `components/sections/cta-section.tsx` | Rewrite CTA palet `--landing-*` + `.landing-grain`, `DecorIcon` di 4 sudut bingkai, pill burgundy `Masuk ke Portal` + `Lihat Berita`, aksen vektor 2D |
| `components/sections/cta-illustration/cta-portal-vector.tsx` | Baru: aksen vektor 2D beranimasi gerbang portal, panah masuk, cincin putus-putus, dan sparkle |
| `components/sections/footer.tsx` | Rewrite full-bleed palet `--landing-*` + `.landing-grain`, wordmark Fraunces, link Layanan & Organisasi, pill Instagram `@ppibartin`, `ThemeToggle` bergaya landing |
| `app/page.tsx` | Hapus pembungkus `max-w-5xl border-x`; seluruh section dirender full-bleed langsung |

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/#faq`, `/#contact` | publik | `app/page.tsx` |
| `/`, `/berita`, `/acara`, `/login`, 404 | publik | `Footer` dipakai ulang di `app/(public)/layout.tsx` dan `app/not-found.tsx` |

## Security

- Tidak ada data sensitif maupun server action baru di section penutup.
- Tautan Instagram tetap `target="_blank"` + `rel="noopener noreferrer"` dan memakai `aria-label` yang menjelaskan pembukaan tab baru.
- Tautan internal memakai `next/link` (`/home`, `/berita`, `/acara`, `/login`, `/home/customer-service`, `/#about`, `/#contact`).
- Tidak ada input form baru di client yang perlu validasi server.

## Design Tokens

Token CSS variables dari `app/globals.css` (tanpa hex/rgb hardcoded di komponen):

- `--landing-bg`, `--landing-ink`, `--landing-surface`, `--landing-border`
- `--landing-cream`, `--landing-cream-soft`, `--landing-cream-muted`
- `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`
- `--landing-wood`, `--landing-leaf`, `--landing-leaf-light`, `--landing-lamp-glow`
- Font: `font-display` / Fraunces (`--font-fraunces`), `font-sans` (Inter), `font-mono` (JetBrains Mono)
- Tekstur: `.landing-grain`
- Ikon: `@tabler/icons-react`
- Motion: `motion/react` dengan `useReducedMotion()`

## Testing Checklist

- [x] FAQ happy path: 6 pertanyaan tampil, accordion bisa dibuka/tutup via klik & keyboard, tautan Instagram/Bantuan benar.
- [x] FAQ tampil full-bleed palet `--landing-*` + `.landing-grain`, judul Fraunces, dan ilustrasi vektor 2D beranimasi tampil tajam.
- [x] FAQ reduced motion: seluruh animasi SVG/entrance berhenti saat `prefers-reduced-motion` aktif.
- [x] FAQ tanpa warna hex/rgb hardcoded di komponen.
- [x] Contact: 3 kanal nyata (Instagram, Bantuan Portal, Ikut Kegiatan) dengan tautan yang benar dan aksen vektor 2D beranimasi.
- [x] Contact reduced motion: animasi aksen dan entrance berhenti saat `prefers-reduced-motion` aktif.
- [x] Contact tanpa warna hex/rgb hardcoded di komponen.
- [x] CTA: `DecorIcon` di 4 sudut, tombol pill burgundy `Masuk ke Portal` + `Lihat Berita` berfungsi, aksen vektor 2D beranimasi.
- [x] CTA reduced motion: animasi vektor dan entrance berhenti saat `prefers-reduced-motion` aktif.
- [x] CTA tanpa warna hex/rgb hardcoded di komponen.
- [x] Footer: link Layanan & Organisasi, Instagram `@ppibartin`, `ThemeToggle` berfungsi di `/`, `/berita`, dan 404.
- [x] Footer tampil full-bleed palet `--landing-*` + `.landing-grain` dengan wordmark Fraunces.
- [x] Footer tanpa warna hex/rgb hardcoded di komponen.
- [x] `app/page.tsx`: pembungkus lama `max-w-5xl border-x` terhapus dan seluruh section full-bleed.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
