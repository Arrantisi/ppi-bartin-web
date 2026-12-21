# Home Customer Service List & Kelola Pemilihan Redesign — Plan

status: done

## Overview

Menyelaraskan dua halaman pengurus/KPU yang tersisa di bawah `/home`:
1. `/home/profile/customer-service/list` dan `/home/profile/customer-service/list/[id]`
2. `/home/kelola-pemilihan` (layout + daftar pemilihan + shell manajemen)

Seluruh komponen menggunakan palet adaptif Light/Dark `--landing-*`, tipografi Fraunces, kartu berbingkai `border-2 border-landing-border bg-landing-surface/75`, tombol pill burgundy/outline landing, serta memperbaiki wrapper `px-0 md:px-5` pada `app/(protected)/home/kelola-pemilihan/layout.tsx` agar `HomeLayoutComponent` tetap full-bleed.

## Database Model (Prisma)

Tidak ada perubahan schema Prisma.

## Server Actions

| Action | Path | Input | Output | Auth |
| ------ | ---- | ----- | ------ | ---- |
| — | — | — | — | — |

Tidak ada server action baru.

## Client Components

| File | Perubahan |
| ---- | --------- |
| `features/customer-service/admin-list-page.tsx` | Header editorial: eyebrow pill `Pengurus · Pesan Masuk`, tombol kembali pill ke `/home/profile`, judul Fraunces `Pesan Masuk`. |
| `features/customer-service/admin-detail-page.tsx` | Wrapper lebar terpusat (`mx-auto w-full max-w-3xl`). |
| `features/customer-service/components/admin-ticket-list.tsx` | Kartu daftar tiket `border-2 border-landing-border bg-landing-surface/75`, skeleton & empty state bertoken landing, badge status & level rapi. |
| `features/customer-service/components/admin-ticket-detail.tsx` | Tombol kembali pill landing, kartu detail tiket `border-2 border-landing-border bg-landing-surface/75`, ikon berbingkai `--landing-lamp-glow`, tombol aksi pill burgundy/outline landing. |
| `app/(protected)/home/kelola-pemilihan/layout.tsx` | Hapus wrapper `<div className="relative w-full px-0 md:px-5">` agar `HomeLayoutComponent` full-bleed tanpa margin kosong kiri-kanan. |
| `features/dashboard/components/admin-management-shell.tsx` | Tombol kembali pill landing, judul Fraunces, pembatas `border-b border-landing-border`. |
| `features/pemilihan-ketua/admin-election-list.tsx` | StatCard, search/filter Select, empty state, kartu pemilihan, metrik mini, dan tombol aksi (`Buat pemilihan`, `Kelola`, `Pemilih`, `Hasil`) bertoken `--landing-*`. |

## Routes

| URL | Akses | Layout |
| --- | ----- | ------ |
| /home/profile/customer-service/list | ADMIN, PENGURUS | HomeLayoutComponent |
| /home/profile/customer-service/list/[id] | ADMIN, PENGURUS | HomeLayoutComponent |
| /home/kelola-pemilihan | ADMIN, KPU | HomeLayoutComponent |

## Security

- Tidak ada perubahan role guard (`ADMIN`/`PENGURUS` untuk pesan masuk, `ADMIN`/`KPU` untuk kelola pemilihan).
- Seluruh aksi ubah status tiket, hapus tiket, ubah status pemilihan, dan hapus pemilihan draft tetap memakai server action & dialog konfirmasi existing.

## Design Tokens

- `--landing-bg`, `--landing-surface`, `--landing-fg`, `--landing-fg-soft`, `--landing-cream-muted`, `--landing-border`, `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-cream`, `--landing-lamp-glow`.
- Semantik: `--success`, `--warning`, `--info`, `--destructive`.
- Tanpa warna hex/rgb hardcoded.

## Testing Checklist

- [ ] `/home/profile/customer-service/list` dan `[id]` tampil selaras di Light & Dark Mode
- [ ] Aksi Tandai Dibaca, Tandai Selesai, dan Hapus Tiket tetap berfungsi
- [ ] `/home/kelola-pemilihan` tampil full-bleed tanpa margin kosong kiri-kanan
- [ ] Filter pencarian/status, kartu pemilihan, tombol aksi, dan hapus draft tetap berfungsi
- [ ] Tidak ada warna hex/rgb hardcoded
- [ ] `pnpm lint` dan `pnpm build` lolos
