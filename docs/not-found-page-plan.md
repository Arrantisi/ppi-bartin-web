# Not Found Page & Back Button — Plan

status: done

## Overview

Belum ada halaman 404 khusus, sehingga URL yang tidak cocok menampilkan halaman
bawaan Next.js yang lepas dari tampilan portal. Fitur ini menambahkan halaman
not-found bergaya editorial yang konsisten dengan landing page, plus tombol
kembali yang aman ketika halaman dibuka langsung tanpa riwayat navigasi.

Tujuan:

- Menampilkan pesan 404 yang jelas dan tidak membingungkan.
- Menyediakan tombol **Kembali** dan **Ke Beranda** sebagai jalan keluar.
- Menjaga tampilan tetap konsisten di light/dark mode dan mobile.
- Tidak menduplikasi navbar/footer saat not-found dirender di dalam layout publik.

## Database Model (Prisma)

Tidak ada perubahan schema.

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

| File | Perubahan |
| --- | --- |
| `app/not-found.tsx` | Halaman 404 untuk URL yang tidak cocok: shell publik (navbar/footer) + konten 404. |
| `app/(public)/not-found.tsx` | Varian konten saja agar tidak menambah navbar/footer saat dirender di dalam layout publik. |
| `components/shared/not-found-content.tsx` | Komponen konten 404 reusable: eyebrow, ikon, judul, deskripsi, dua aksi. |
| `components/buttons.tsx` | `ButtonPreviusePage` diberi props opsional (`variant`, `className`, `label`, `fallbackHref`) dan fallback ke beranda bila tidak ada riwayat. |

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| URL tidak dikenal | publik | `app/not-found.tsx` + root layout |
| `notFound()` di route publik | publik | `app/(public)/not-found.tsx` + `app/(public)/layout.tsx` |

## Security

- Tidak ada data user atau query database.
- Tidak menerima input dari URL; tidak ada redirect berbasis parameter.
- Tombol kembali hanya memakai `router.back()` atau fallback statis ke `/`.
- Tidak ada perubahan auth.

## Design Tokens

- `--bg`, `--surface`, `--border`, `--text-primary`, `--text-secondary`, `--text-disabled`.
- Aksen hanya pada status/ikon; tidak ada warna hardcoded.
- Panel berbingkai memakai `--radius-card` (10px) dan `DecorIcon` di sudut.
- Tanpa shadow pada elemen statis.
- Tombol memakai `Button` variant `outline` dan `default`.

## Testing Checklist

- [x] URL acak menampilkan halaman 404 dan status 404.
- [x] Tombol Kembali memanggil `router.back()` bila ada riwayat.
- [x] Tombol Kembali fallback ke `/` saat dibuka langsung tanpa riwayat (dites di tab baru: `history.length === 1` → klik → `/`).
- [x] Tombol Ke Beranda mengarah ke `/`.
- [x] Mobile: dua tombol tetap rapi dan bisa diakses via keyboard.
- [x] Dark mode: panel dan teks tetap terbaca.
- [x] `/berita` dan `/acara` tidak terpengaruh.
- [x] `pnpm lint` dan `pnpm build` lolos.
