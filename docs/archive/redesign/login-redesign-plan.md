# Login Page Redesign — Plan

status: done

## Overview

Mendesain ulang halaman `/login` (`app/(public)/login/page.tsx` → `features/account/auth/login-page.tsx`) agar selaras dengan identitas visual landing page dan halaman publik:
- **Palet adaptif terang & gelap (`--landing-*`):** mengikuti `ThemeProvider` (kertas butter cream hangat di mode terang dan soft black di mode gelap) dengan tekstur `.landing-grain` serta cahaya ambient lembut, sehingga transisi dari `Navbar` dan halaman publik ke `/login` terasa satu kesatuan.
- **Tata letak editorial dua kolom (`max-w-5xl`, satu layar penuh `min-h-[calc(100svh-3.5rem)]`):**
  - **Kolom kiri:** Eyebrow pill `Portal Anggota · PPI Bartın`, judul **Fraunces** (`"Satu pintu untuk seluruh aktivitas di Bartın."`), deskripsi ringkas, dan **ilustrasi vektor 2D beranimasi** (`LoginPortalVector`) bertema pintu gerbang portal + kartu akses anggota `PPI BARTIN` yang meluncur halus di bawah sorotan lampu hangat.
  - **Kolom kanan:** Panel masuk berbingkai `DecorIcon` di keempat sudut (tanpa shadow statis), emblem resmi `/logo-ppi-webp.webp`, tombol `GoogleProvider` bergaya pill burgundy, ringkasan 3 manfaat portal, dan tautan bantuan Instagram `@ppibartin`.

## Database Model (Prisma)

Tidak ada perubahan database.

## Server Actions

Tidak ada server action baru. Tetap menggunakan `authClient.signIn.social({ provider: "google", callbackURL: "/home" })` di `GoogleProvider`.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

- `features/account/auth/login-page.tsx` (Client Component — halaman `/login` full-bleed berpalet `--landing-*`, layout dua kolom, panel berbingkai `DecorIcon`, dan animasi entrance Motion)
- `features/account/auth/login-portal-vector.tsx` (Client Component — ilustrasi SVG vektor 2D beranimasi pintu masuk portal, lampu gantung hangat, kartu akses anggota, dan bintang berkelip)
- `components/buttons.tsx` (`GoogleProvider` menerima prop opsional `className` agar tombol login dapat memakai gaya pill burgundy di `/login` tanpa mengubah pemakaian lain)

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/login` | publik (tamu; jika sudah login diarahkan oleh `app/(public)/layout.tsx`) | `app/(public)/layout.tsx` (`Navbar` + `main` + `Footer`) |

## Security

- Autentikasi tetap ditangani oleh Better Auth (`authClient.signIn.social` dengan `provider: "google"`, `callbackURL: "/home"`).
- Tautan eksternal Instagram `@ppibartin` memakai `target="_blank"` dan `rel="noopener noreferrer"`.
- Tidak ada kredensial, token, atau data sensitif yang disimpan di client.

## Design Tokens

Token CSS variables dari `app/globals.css`:
- `--landing-bg`, `--landing-ink`, `--landing-surface`, `--landing-border`
- `--landing-fg`, `--landing-fg-soft`, `--landing-cream`, `--landing-cream-soft`, `--landing-cream-muted`
- `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`
- `--landing-stage-bg`, `--landing-stage-surface`, `--landing-lamp-glow`, `--landing-lamp-bright`, `--landing-leaf`, `--landing-leaf-light`
- `--font-fraunces` / `--font-display`
- `.landing-grain`

## Testing Checklist

- [ ] Happy path: halaman `/login` tampil rapi satu layar di desktop & mobile, tombol Google Sign-In berfungsi seperti sebelumnya (`callbackURL: "/home"`).
- [ ] Light & dark theme: seluruh teks, border, panel, dan ilustrasi vektor 2D terbaca kontras di mode terang maupun gelap.
- [ ] Reduced motion: seluruh animasi kartu akses, lampu, bintang, dan entrance Motion berhenti saat `prefers-reduced-motion` aktif.
- [ ] Aksesibilitas: logo memakai `/logo-ppi-webp.webp` dengan `alt=""` di samping teks `PPI Bartın`, link eksternal aman dengan `rel="noopener noreferrer"`, keyboard focus ring jelas.
- [x] Tidak ada warna hex/rgb hardcoded di komponen.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
