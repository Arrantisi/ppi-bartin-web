# Dialog & AlertDialog Redesign + Hapus Dialog Sistem — Plan

> status: done

## Overview

Menyeragamkan seluruh `Dialog` dan `AlertDialog` di aplikasi agar konsisten dengan sistem desain editorial hangat (`--landing-surface`, `--landing-border`, `--landing-fg`, `--landing-cream-muted`, `--landing-burgundy`, tipografi `font-display`), sekaligus mengganti seluruh dialog sistem browser (`confirm()`, `window.confirm()`, `alert()`) dengan komponen `AlertDialog` atau `toast`.

Masalah yang diselesaikan:
- Dialog peserta acara (`DialogTableParticipant`), ajakan notifikasi (`NotificationAlert`), dan tur instalasi PWA (`PWAInstallTour`) masih memakai tampilan lama yang tidak menyatu dengan tema editorial `/home`.
- Beberapa aksi konfirmasi (hapus pemilih terpilih & reset suara di `/home/kelola-pemilihan/[slug]/pemilih`, hapus calon di detail pemilihan, hapus akun di profil, serta error alert di `NotificationAlert`) masih memakai dialog bawaan browser (`confirm`/`alert`).

## Database Model (Prisma)

Tidak ada perubahan schema Prisma.

## Server Actions

Tidak ada server action baru.

## Client Components

Komponen yang diubah:
- `components/ui/dialog.tsx` — seragamkan surface, border, backdrop, tombol tutup, tipografi judul (`font-display`), dan deskripsi ke token editorial.
- `components/ui/alert-dialog.tsx` — seragamkan surface, border, backdrop, tipografi judul/deskripsi, dan tombol aksi/batal ke token editorial.
- `components/animate-ui/components/base/dialog.tsx` — seragamkan dengan `components/ui/dialog.tsx`.
- `components/animate-ui/components/base/alert-dialog.tsx` — seragamkan dengan `components/ui/alert-dialog.tsx`.
- `features/events/acara/avatars/table-participant.tsx` — redesign dialog daftar peserta (eyebrow + jumlah peserta, pencarian dengan ikon, tombol export CSV pill, daftar peserta rapi dengan avatar burgundy & empty state).
- `components/notification-alert.tsx` — redesign dialog ajakan aktifkan notifikasi + ganti `alert()` menjadi `toast.error()`.
- `components/pwa-install-tour.tsx` — redesign dialog/sheet panduan install aplikasi PWA dengan token editorial & tombol pill burgundy.
- `features/pemilihan-ketua/admin-election-voters.tsx` — ganti 2 `confirm()` (hapus pemilih terpilih & reset hak pilih) menjadi `AlertDialog` terkontrol.
- `features/pemilihan-ketua/admin-election-detail/candidate-card.tsx` — ganti `confirm()` hapus calon menjadi `AlertDialog`.
- `features/account/profile/delete-account-button.tsx` — ganti `window.confirm()` hapus akun permanen menjadi `AlertDialog`.

## Routes

Tidak ada route baru. Perubahan berlaku di seluruh route yang memakai `Dialog`, `AlertDialog`, dan komponen di atas (termasuk `/home`, `/home/acara`, `/home/profile`, `/home/kelola-pemilihan/[slug]`, `/home/kelola-pemilihan/[slug]/pemilih`, `/dashboard/**`).

## Security

- Tidak ada perubahan logika autentikasi atau otorisasi server.
- Tombol Export CSV pada `DialogTableParticipant` tetap hanya tampil untuk pembuat acara (`userCreatorId === userId`); server route tetap memverifikasi izin.
- Aksi hapus pemilih, reset suara, hapus calon, dan hapus akun tetap tervalidasi di server action masing-masing.

## Design Tokens

- Surface & border: `--landing-surface`, `--landing-bg`, `--landing-border`
- Teks: `--landing-fg`, `--landing-fg-soft`, `--landing-cream-muted`, `--landing-cream`
- Aksen & status: `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-lamp-glow`, `--danger`
- Tipografi: `--font-display` (judul dialog), `--font-sans` (deskripsi/isi), `--font-mono` (eyebrow/jumlah)

## Testing Checklist

- [ ] Dialog daftar peserta tampil rapi saat klik avatar peserta (light & dark mode), pencarian & tombol tutup bekerja.
- [ ] Dialog notifikasi & tur install PWA tampil selaras dengan tema editorial tanpa `alert()` bawaan browser.
- [ ] Di `/home/kelola-pemilihan/[slug]/pemilih`, batal/hapus pemilih terpilih dan reset hak pilih memakai `AlertDialog` aplikasi (bukan dialog sistem).
- [ ] Hapus calon di detail pemilihan dan hapus akun di profil memakai `AlertDialog` aplikasi.
- [ ] Tidak ada lagi pemanggilan `confirm(`, `window.confirm(`, atau `alert(` di `features/`, `components/`, `app/`.
- [ ] `pnpm lint` dan `pnpm build` lolos tanpa error.
