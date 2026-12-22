# PWA iOS Splash Screen & ProtectedLayout TTFB Optimization — Plan

status: done

## Overview

Menghilangkan layar hitam polos (~1,8–2 detik) saat membuka PWA di iOS (Safari/WebKit) sebelum `app/loading.tsx` tampil:
1. Menambahkan gambar splash screen iOS (`public/splash/`) bertema terang (`#f5edd8`) dan gelap (`#14100f`) berlogo PPI Bartın yang selaras dengan `app/loading.tsx`, lalu mendaftarkannya lewat `appleWebApp.startupImage` di `app/layout.tsx`.
2. Menghapus pemanggilan ganda `auth.api.getSession()` di `app/(protected)/layout.tsx` dan membatasi `select` Prisma hanya ke field yang dibutuhkan untuk validasi profil agar TTFB awal `/home` lebih cepat.

## Database Model (Prisma)

Tidak ada perubahan schema Prisma. `app/(protected)/layout.tsx` membaca field minimal dari `prisma.user`: `nomorSiswa`, `username`, `fakultas`, `jurusan`, `angkatan`, `statusPelajar`, `jenisKelamin`, `image`.

## Server Actions

Tidak ada server action baru.

## Client Components

Tidak ada client component baru. Aset statis PNG splash screen ditempatkan di `public/splash/`.

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| Semua route (PWA launch) | public/protected | `RootLayout` (`appleWebApp.startupImage`) |
| `/home`, `/dashboard` | authenticated | `ProtectedLayout` |

## Security

- `ProtectedLayout` tetap memverifikasi session di server melalui `auth.api.getSession({ headers: await headers() })` sebelum merender children dan hanya memilih kolom profil yang diperlukan untuk pengecekan kelengkapan profil.
- Gambar splash screen di `public/splash/` hanya berisi logo publik dan warna latar tema.

## Design Tokens

- Dark splash background: `#14100f` (selaras dengan `--landing-bg` gelap & `manifest.json` `background_color`).
- Light splash background: `#f5edd8` (selaras dengan `--landing-bg` terang & `viewport.themeColor` light).

## Testing Checklist

- [x] Seluruh gambar splash screen light & dark di `public/splash/` ter-generate dengan dimensi iPhone yang tepat
- [x] `appleWebApp.startupImage` terpasang di `app/layout.tsx` dengan media query `prefers-color-scheme`
- [x] `ProtectedLayout` hanya memanggil `auth.api.getSession()` satu kali dan memakai `select` minimal
- [x] `pnpm lint` lolos tanpa error
- [x] `pnpm build` lolos tanpa error
