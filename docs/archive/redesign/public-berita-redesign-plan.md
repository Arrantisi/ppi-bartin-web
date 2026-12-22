# Public Berita Page Redesign — Plan

status: done

## Overview

Mendesain ulang halaman publik `/berita` agar seragam dengan bahasa visual landing page: palet **Soft Black + Butter Cream + Burgundy** (`--landing-*`), tekstur `.landing-grain`, tipografi display **Fraunces**, serta aksen **ilustrasi vektor 2D flat beranimasi** (Motion `motion/react`, menghormati `useReducedMotion()`).

- `app/(public)/berita/page.tsx` tetap Server Component async dengan `revalidate = 60`, mengambil berita via `safeDb(() => getNews(), [], "berita list")` dan membatasi 10 item terbaru seperti sebelumnya.
- Header halaman memakai eyebrow pill gelap, judul Fraunces dengan aksen italic `--landing-lamp-glow`, deskripsi, dan aksen **vektor 2D buletin beranimasi** di sisi kanan.
- Daftar berita memakai komponen publik baru bergaya landing (hero article, sidebar "Terbaru", grid kartu sisanya) dengan kartu permukaan gelap, garis `--landing-border`, label kategori mono `--landing-lamp-glow`, dan tombol baca dengan lingkaran panah butter cream.
- Empty state menampilkan **ilustrasi vektor 2D beranimasi** papan buletin kosong + satu CTA menuju `/acara`.
- `components/shared/news-editorial.tsx`, `ContentPageHeader`, `DataKosong`, dan `FrameNews` tidak diubah agar halaman protected `/home/berita` serta `/acara` tetap memakai tampilan lamanya.
- Kartu hero dan sidebar "Terbaru" disamakan tingginya (`h-full`, `items-stretch`, daftar `flex-1 justify-between`) agar simetris; saat hanya ada satu artikel, grid tidak menyisakan kolom sidebar kosong.

> Update 2026-12-20 — Mode terang/gelap: seluruh token landing kini adaptif terhadap tema aktif (lihat `docs/archive/ui-infra/theme-mode-plan.md` dan `design-guideline.md`). Permukaan, border, teks, serta ilustrasi memakai token adaptif; kanvas ilustrasi gelap tetap memakai token stage/bright agar kontras terjaga di kedua tema.

## Database Model (Prisma)

Tidak ada perubahan schema. Tetap memakai query `getNews()` yang sudah ada (filter environment berdasarkan role di server).

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

| File | Perubahan |
| --- | --- |
| `components/sections/public-news-illustration/public-news-editorial.tsx` | Baru: editorial berita publik bergaya landing (hero + sidebar terbaru + grid kartu) dengan entrance Motion |
| `components/sections/public-news-illustration/news-bulletin-vector.tsx` | Baru: aksen vektor 2D beranimasi lembar buletin, jalur putus-putus, dan sparkle |
| `components/sections/public-news-illustration/news-empty-vector.tsx` | Baru: ilustrasi vektor 2D beranimasi papan buletin kosong + CTA `/acara` |
| `app/(public)/berita/page.tsx` | Rewrite wrapper full-bleed `--landing-bg` + `.landing-grain`, header Fraunces, memilih editorial atau empty state |

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/berita` | publik | `app/(public)/layout.tsx` (guest: Navbar + Footer landing; login: `HomeLayoutComponent`) |
| `/berita/[slug]` | publik | tidak diubah |

## Security

- Tidak ada data sensitif baru; `getNews()` tetap memfilter environment berdasarkan role di server (`production` untuk publik).
- Tautan kartu hanya menuju `/berita/[slug]` internal.
- Ilustrasi vektor tidak memuat data user maupun angka palsu.

## Design Tokens

Token CSS variables dari `app/globals.css` (tanpa hex/rgb hardcoded):

- `--landing-bg`, `--landing-ink`, `--landing-surface`, `--landing-border`
- `--landing-cream`, `--landing-cream-soft`, `--landing-cream-muted`
- `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`
- `--landing-wood`, `--landing-leaf`, `--landing-leaf-light`, `--landing-lamp-glow`
- Font: `font-display` (Fraunces), `font-sans` (Inter), `font-mono` (JetBrains Mono)
- Tekstur: `.landing-grain`
- Ikon: `@tabler/icons-react`

## Testing Checklist

- [x] Happy path: daftar berita tampil dalam palet landing; hero, sidebar terbaru, dan grid kartu mengarah ke `/berita/[slug]`.
- [x] Header tampil dengan judul Fraunces, eyebrow pill, jumlah artikel, dan aksen vektor 2D beranimasi.
- [x] Empty state: saat berita kosong, ilustrasi vektor 2D beranimasi + CTA `/acara` tampil.
- [x] Reduced motion: seluruh animasi SVG dan entrance Motion berhenti saat `prefers-reduced-motion` aktif.
- [x] `/home/berita` (protected) tidak berubah tampilannya karena tidak memakai komponen publik baru.
- [x] Tidak ada warna hex/rgb hardcoded di komponen baru.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
