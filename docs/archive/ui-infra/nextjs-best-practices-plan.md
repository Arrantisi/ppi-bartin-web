# Next.js Best Practices Hardening — Plan

status: done

## Overview

Menutup celah best practice Next.js 16 yang teridentifikasi pada audit kode:
1. Menambahkan error boundary route (`app/error.tsx` dan `app/global-error.tsx`) agar runtime error tidak jatuh ke layar error default Next.js.
2. Menambahkan SEO metadata route (`app/robots.ts` dan `app/sitemap.ts`) agar halaman publik (`/`, `/acara`, `/acara/[slug]`, `/berita`, `/berita/[slug]`) terindeks dengan baik sementara area privat (`/home`, `/dashboard`, `/api`, `/login`) tidak terindeks.
3. Merapikan `app/layout.tsx`: ubah `lang="id"`, gunakan `env.NEXT_PUBLIC_SITE_URL` dari `lib/env/index.ts`, dan aktifkan `title.template`.
4. Merapikan `next.config.ts`: hapus URL ngrok hardcoded di `allowedDevOrigins`, matikan `poweredByHeader`, dan tambahkan security headers standar (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`).

## Database Model (Prisma)

Tidak ada perubahan schema Prisma. `app/sitemap.ts` membaca `prisma.events` dan `prisma.news` (hanya `environment: "production"`, field `slug` & `updatedAt`) melalui `safeDb`.

## Server Actions

Tidak ada server action baru.

## Client Components

- `components/shared/error-content.tsx` — UI panel error reusable (senada dengan `NotFoundContent`) dengan tombol coba lagi (`reset`) dan tombol kembali ke beranda.
- `app/error.tsx` — Route error boundary (`"use client"`) memakai `ErrorContent`.
- `app/global-error.tsx` — Root error boundary (`"use client"`) mandiri dengan `<html>` & `<body>` untuk menangkap error di root layout.

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/robots.txt` (`app/robots.ts`) | public | Metadata Route |
| `/sitemap.xml` (`app/sitemap.ts`) | public | Metadata Route |
| Error boundary (`app/error.tsx`) | all | RootLayout |
| Global error boundary (`app/global-error.tsx`) | all | Standalone HTML |

## Security

- `app/robots.ts` melarang crawler mengindeks `/dashboard`, `/home`, `/api`, `/login`, `/register-profile`, dan `/complete-profile`.
- `app/sitemap.ts` hanya mempublikasikan konten dengan `environment: "production"` dan tidak memanggil `headers()`/`cookies()` (aman untuk prerender & tidak membocorkan konten draft/local/preview).
- `app/error.tsx` & `app/global-error.tsx` tidak menampilkan stack trace atau pesan error sensitif ke user (hanya `digest` opsional untuk debugging).
- `next.config.ts` menambahkan `poweredByHeader: false` serta HTTP security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`).
- `NEXT_PUBLIC_SITE_URL` divalidasi lewat `lib/env/index.ts` dan didokumentasikan di `.env.example` (tidak mengakses `process.env` langsung di `app/layout.tsx`).

## Design Tokens

Menggunakan token CSS variables yang konsisten dengan `NotFoundContent`: `--bg`, `--surface`, `--border`, `--text-primary`, `--text-secondary`, `--text-disabled`, `--danger`.

## Testing Checklist

- [x] `pnpm lint` lolos tanpa error
- [x] `pnpm build` lolos dan menghasilkan route `/robots.txt` & `/sitemap.xml`
- [x] `app/sitemap.ts` tetap lolos build meski DB tidak terjangkau (fallback `safeDb`)
- [x] `app/error.tsx` & `app/global-error.tsx` merender fallback UI dengan tombol coba lagi & ke beranda
- [x] Security headers & `poweredByHeader: false` terkonfigurasi di `next.config.ts`
