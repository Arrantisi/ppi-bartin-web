# Register Profile & Onboarding Redesign — Plan

status: done

## Overview

Mendesain ulang halaman `/register-profile` (serta shell bersama `OnboardingShell` yang juga membungkus `/register-profile/username` dan `/complete-profile`) agar selaras dengan identitas visual baru `/login` dan halaman publik:

1. **Header Onboarding Terpadu & Indikator 3 Langkah (`OnboardingShell`):**
   - Header rapi berpalet `--landing-*` dengan emblem resmi `/logo-ppi-webp.webp`, wordmark **Fraunces** `PPI Bartın`, indikator progres 3 tahap (`01 Verifikasi` → `02 Username` → `03 Profil`), `ThemeToggle`, serta `ButtonUser` (menggantikan posisi absolut lama yang rawan menumpuk di layar kecil).
2. **Tata Letak Dua Kolom + Ilustrasi Vektor 2D Beranimasi pada `/register-profile` & `/register-profile/username`:**
   - **Kolom kiri:** Eyebrow pill tahap aktif, judul **Fraunces**, deskripsi kontekstual, dan **ilustrasi vektor 2D beranimasi** (`RegisterProfileVector`) yang menggambarkan pencocokan Kartu Öğrenci (`ÖĞRENCİ KARTI`) ke arsip keanggotaan resmi PPI Bartın dengan sinyal sinkronisasi & badge `@username` pada tahap ke-2.
   - **Kolom kanan:** Panel form berbingkai `DecorIcon` di keempat sudut (tanpa shadow statis), input bertoken `--landing-*`, perbaikan teks deskripsi (menghilangkan tanda bintang markdown mentah `**PPI Bartın**`), tombol submit bergaya pill burgundy dengan lingkaran ikon butter cream, serta tautan bantuan Instagram `@ppibartin`.
3. **Mode Lebar (`layout="wide"`) untuk `/complete-profile`:**
   - Tetap mewarisi header onboarding, indikator langkah ke-3, `.landing-grain`, tipografi Fraunces, dan bingkai `DecorIcon` dengan lebar `max-w-2xl` agar form profil lengkap tetap lega.

## Database Model (Prisma)

Tidak ada perubahan database.

## Server Actions

Tidak ada perubahan pada server action; tetap memakai `completeProfile` (`server/actions/setting-user.ts`), `postUsername`, dan `updateProfile` (`server/actions/user.ts`).

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

- `features/account/registering/onboarding-shell.tsx` (Client Component — shell onboarding full-bleed `.landing-grain` dengan header 3-langkah, `ThemeToggle`, `ButtonUser`, mode `split` & `wide`, dan panel berbingkai `DecorIcon`)
- `features/account/registering/register-profile-vector.tsx` (Client Component — ilustrasi SVG vektor 2D beranimasi pencocokan Kartu Öğrenci & identitas `@username` ke arsip PPI Bartın)
- `features/account/registering/01-validate-name-page.tsx` & `01-validate-name-field.tsx` (Tahap 1 `/register-profile`: form Nomor Öğrenci & Nama Lengkap bergaya landing + pill CTA burgundy)
- `features/account/registering/02-username-page.tsx` & `02-username-field.tsx` (Tahap 2 `/register-profile/username`: form Username bergaya landing + pill CTA burgundy)
- `features/account/registering/03-complete-profile-page.tsx` (Tahap 3 `/complete-profile`: memakai `OnboardingShell` `step={3}` `layout="wide"`)

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/register-profile` | user login belum verifikasi `nomorSiswa` | `OnboardingShell` (`step={1}`, `layout="split"`) |
| `/register-profile/username` | user login sudah punya `nomorSiswa`, belum punya `username` | `OnboardingShell` (`step={2}`, `layout="split"`) |
| `/complete-profile` | user login sudah punya `username`, data profil belum lengkap | `OnboardingShell` (`step={3}`, `layout="wide"`) |

## Security

- Seluruh pengecekan sesi (`auth.api.getSession`) dan redirect berjenjang di `app/register-profile/page.tsx`, `app/register-profile/username/page.tsx`, dan `app/complete-profile/page.tsx` tidak diubah.
- Validasi Zod (`formSchema`, `formUsername`, `updateProfileSchema`) dan server action tetap berjalan seperti sebelumnya.
- Tautan eksternal Instagram `@ppibartin` memakai `target="_blank"` dan `rel="noopener noreferrer"`.

## Design Tokens

Token CSS variables dari `app/globals.css`:
- `--landing-bg`, `--landing-ink`, `--landing-surface`, `--landing-border`
- `--landing-fg`, `--landing-fg-soft`, `--landing-cream`, `--landing-cream-soft`, `--landing-cream-muted`
- `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`
- `--landing-stage-bg`, `--landing-stage-surface`, `--landing-lamp-glow`, `--landing-lamp-bright`, `--landing-leaf`, `--landing-leaf-light`, `--landing-leaf-bright`
- `--font-fraunces` / `--font-display`
- `.landing-grain`

## Testing Checklist

- [ ] Happy path `/register-profile`: input Nomor Öğrenci & Nama Lengkap tetap tervalidasi Zod, memanggil `completeProfile`, menampilkan toast, dan redirect ke `/home` (atau tahap berikutnya).
- [ ] Light & dark theme: `ThemeToggle` di header onboarding berfungsi; seluruh teks, input, error message, dan ilustrasi vektor 2D kontras di mode terang maupun gelap.
- [ ] Reduced motion: seluruh animasi SVG dan transisi Motion berhenti saat `prefers-reduced-motion` aktif.
- [ ] Empty / invalid input: pesan error validasi muncul jelas di bawah field yang tidak valid.
- [ ] Unauthorized access: tamu belum login tetap di-redirect ke `/login` oleh route server.
- [x] Tidak ada warna hex/rgb hardcoded di komponen.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
