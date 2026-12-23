# Landing News, Events & Finance Sections Redesign — Plan

status: done

## Overview

Menyelaraskan `NewsEventsSection` (`/#berita`) dan `FinanceSection` (`/#finance`) pada landing page `/` dengan palet **Soft Black**, **Butter Cream**, **Burgundy**, tipografi **Fraunces**, serta bahasa visual **ilustrasi vektor 2D flat beranimasi**:

1. **`NewsEventsSection` (`/#berita` — Server Data Fetching + Vektor 2D & Animasi):**
   - Tetap menjadi `async` Server Component yang mengambil berita terbaru (`getPublicRecentNews(3)`) dan agenda terdekat (`getPublicUpcomingEvents(3)`) secara paralel, lalu meneruskannya ke komponen client beranimasi.
   - Tampil full-bleed satu layar (`min-h-[calc(100svh-3.5rem)] scroll-mt-14 flex items-center`) tanpa terkurung `border-x`.
   - Kartu agenda memakai **tile tanggal kalender sobek bergaya vektor 2D** (kepala burgundy + kertas butter cream), sedangkan kondisi kosong (*empty state*) Berita maupun Acara masing-masing menampilkan **ilustrasi vektor 2D beranimasi khusus** (mesin ketik/buletin menunggu & kalender meja dengan tunas tanaman bergoyang) agar tampilan tetap hidup meskipun belum ada data baru.
2. **`FinanceSection` (`/#finance` — Satu Layar + Diorama Vektor 2D Buku Besar & Audit Terbuka):**
   - Tampil full-bleed satu layar (`min-h-[calc(100svh-3.5rem)] scroll-mt-14 flex items-center`) dengan judul Fraunces, daftar poin transparansi, dan tombol `FinanceSheetLink` bergaya pill burgundy (`env.NEXT_PUBLIC_FINANCE_SHEET_URL`).
   - Kolom kanan menampilkan **ilustrasi vektor 2D beranimasi "Buku Besar ke Google Sheets"** (buku catatan bendahara → aliran sinkronisasi → tabel spreadsheet butter cream dengan kaca pembesar audit yang bergerak halus, **tanpa nominal uang palsu**) disertai 3 baris kapabilitas interaktif.

> Update 2026-12-20 — Mode terang/gelap: seluruh token landing kini adaptif terhadap tema aktif (lihat `docs/archive/ui-infra/theme-mode-plan.md` dan `design-guideline.md`). Permukaan, border, teks, serta ilustrasi memakai token adaptif; kanvas ilustrasi gelap tetap memakai token stage/bright agar kontras terjaga di kedua tema.
>
> Update 2026-12-23 — Redesign terbuka `FinanceSection` tanpa border kotak (selaras `KabinetSection`): pembungkus border luar, panggung gelap `bg-landing-ink`, pill border status, dan 3 kotak tombol bawah di `FinanceLedgerVector` dilepas sehingga buku besar & Google Sheets mengambang langsung di kanvas adaptif `--landing-bg` dengan tab garis bawah dan deskripsi aktif terbuka (`AnimatePresence`).

## Database Model (Prisma)

Tidak ada perubahan database (tetap memakai query `getPublicRecentNews` dan `getPublicUpcomingEvents`).

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

- `components/sections/news-events-section.tsx` (Server Component — fetch berita & agenda publik lalu merender `NewsEventsClient`)
- `components/sections/news-events-illustration/news-events-client.tsx` (Client Component — layout dua kolom berita & agenda beranimasi Motion + ilustrasi vektor 2D header & empty state)
- `components/sections/finance-section.tsx` (Server Component — membaca `env.NEXT_PUBLIC_FINANCE_SHEET_URL` dan merender section `#finance`)
- `components/sections/finance-illustration/finance-ledger-vector.tsx` (Client Component — ilustrasi vektor 2D beranimasi buku besar & spreadsheet terbuka + 3 item interaktif)

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/#berita`, `/#finance` | publik | `app/page.tsx` |

## Security

- Hanya menampilkan berita & acara publik yang sudah lolos filter server di `server/data/news.ts` dan `server/data/events.ts`.
- Tautan Google Sheets dibaca melalui `env.NEXT_PUBLIC_FINANCE_SHEET_URL` (`lib/env.ts`) dengan `target="_blank"` dan `rel="noopener noreferrer"`.
- Tidak ada angka keuangan palsu pada ilustrasi maupun teks preview.

## Design Tokens

Token CSS variables dari `app/globals.css`:
- `--landing-bg`, `--landing-ink`, `--landing-surface`, `--landing-border`
- `--landing-cream`, `--landing-cream-soft`, `--landing-cream-muted`
- `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`
- `--landing-wood`, `--landing-leaf`, `--landing-leaf-light`, `--landing-lamp-glow`
- `--font-fraunces` / `--font-display`
- `.landing-grain`

## Testing Checklist

- [ ] Happy path: berita & agenda live tampil rapi dalam palet landing; klik item mengarah ke `/berita/[slug]` atau `/acara/[slug]`.
- [ ] Empty state: bila berita atau acara kosong, ilustrasi vektor 2D beranimasi tampil jelas beserta satu tombol CTA menuju halaman daftar.
- [ ] Smooth scroll `/#finance`: klik "Keuangan" di Navbar menggulir halus tepat ke `FinanceSection` satu layar penuh; tombol Google Sheets membuka tab baru dengan aman (atau nonaktif jika env kosong).
- [ ] Reduced motion: seluruh animasi SVG dan transisi Motion berhenti saat `prefers-reduced-motion` aktif.
- [x] Tidak ada warna hex/rgb hardcoded maupun angka keuangan palsu.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
