# Server-Only Guards, Auth Hardening & Suspense Streaming — Plan

status: done

## Overview

Menyelesaikan dua sisa temuan audit Next.js best practices:
1. **Memasang boundary `import "server-only"` dan mengamankan `server/data/`**:
   - Menambahkan package `server-only` dan guard `import "server-only"` pada modul server murni (`server/data/admin-dashboard.ts`, `server/data/finance.ts`, `lib/db/index.ts`, `lib/google-sheets.ts`) agar tidak bisa ter-import ke client bundle.
   - Menghapus dead unauthenticated `"use server"` endpoint: `server/data/customer-service.ts` (tidak dipakai; CS admin sudah memakai `server/actions/customer-service-admin.ts` dengan role check) serta fungsi tak terpakai `userSession` dan `dataSiswa` di `server/data/users.ts`.
   - Menambahkan role check (`ADMIN` / `PENGURUS`) pada `getUsers()` di `server/data/users.ts` agar daftar PII user tidak terbuka tanpa otorisasi.
2. **Streaming `<Suspense>` di `/dashboard`**:
   - Memisahkan konten data snapshot `AdminDashboardPage` ke async Server Component anak (`AdminDashboardBody`) yang dibungkus `<Suspense fallback={<AdminDashboardBodySkeleton />}>`, sehingga header & tombol aksi utama tampil segera sementara query snapshot DB melakukan streaming.

## Database Model (Prisma)

Tidak ada perubahan schema Prisma.

## Server Actions

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| `getUsers` (diperketat) | `server/data/users.ts` | — | `TgetUsers[]` | `ADMIN` / `PENGURUS` |
| `getCustomerServiceData` (dihapus) | `server/data/customer-service.ts` | — | — | Dead code tanpa auth |
| `dataSiswa`, `userSession` (dihapus) | `server/data/users.ts` | — | — | Dead code tanpa auth |

## Client Components

Tidak ada client component baru. `components/skeletons/admin-dashboard-skeleton.tsx` menambahkan export `AdminDashboardBodySkeleton` agar dipakai bersama oleh `AdminDashboardSkeleton` dan fallback `<Suspense>` di `features/dashboard/admin-dashboard-page.tsx`.

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/dashboard` | `ADMIN` | DashboardLayout (streaming `<Suspense>` untuk body KPI/grafik) |

## Security

- `import "server-only"` memastikan modul DB/Sheets/admin-data gagal build bila tak sengaja ter-import ke komponen `"use client"`.
- Menghapus `server/data/customer-service.ts`, `dataSiswa`, dan `userSession` menutup endpoint `"use server"` publik tanpa otorisasi.
- `getUsers()` di `server/data/users.ts` kini memverifikasi `getCurrentUserRole()` (`ADMIN` atau `PENGURUS`) sebelum mengembalikan data PII user.

## Design Tokens

Menggunakan token existing (`--landing-border`, `--landing-surface`, `--landing-fg`).

## Testing Checklist

- [x] `pnpm exec vitest run` lolos tanpa error (79/79 test lulus, `server-only` tidak mengganggu unit test)
- [x] `pnpm lint` lolos tanpa error
- [x] `pnpm build` lolos tanpa error
- [x] Tidak ada referensi tersisa ke `server/data/customer-service.ts`, `dataSiswa`, atau `userSession`
