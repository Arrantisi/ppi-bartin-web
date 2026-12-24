# Public Acara Page Redesign — Plan

status: done

## Overview

Mendesain ulang halaman publik `/acara` agar seragam dengan bahasa visual landing
page dan halaman publik `/berita`: palet **Soft Black + Butter Cream + Burgundy**
(`--landing-*`), tekstur `.landing-grain`, tipografi display **Fraunces**, serta
aksen **ilustrasi vektor 2D flat beranimasi** (Motion `motion/react`, menghormati
`useReducedMotion()`).

- `app/(public)/acara/page.tsx` tetap Server Component async dengan `revalidate = 60`,
  mengambil acara via `safeDb(() => getAllEvents(), [], "acara list")` dan membatasi
  10 item terbaru seperti sebelumnya.
- Header halaman memakai eyebrow pill gelap, judul Fraunces dengan aksen italic
  `--landing-lamp-glow`, deskripsi, badge jumlah acara, dan aksen **vektor 2D
  kalender & pin lokasi beranimasi** di sisi kanan.
- Daftar acara memakai komponen publik baru bergaya landing (hero acara, sidebar
  agenda lain, grid kartu sisanya) dengan kartu permukaan gelap, garis
  `--landing-border`, status deadline sebagai pill teks + titik (bukan warna saja),
  badge peserta, dan tombol baca dengan lingkaran panah butter cream.
- Lokasi pada daftar publik tetap disamarkan menjadi "Masuk untuk detail lokasi"
  dan aksi pendaftaran tidak ditampilkan di daftar publik, sama seperti perilaku
  `CardEvent showActions={false}` sebelumnya.
- Empty state menampilkan **ilustrasi vektor 2D beranimasi** kalender meja kosong
  + satu CTA `/login` untuk membuat acara pertama.
- `components/cards/card-event.tsx` dan `DataKosong` tidak diubah agar halaman
  protected `/home/acara`, dashboard, dan beranda tetap memakai tampilannya.

> Update 2026-12-20 — Mode terang/gelap: seluruh token landing kini adaptif terhadap tema aktif (lihat `docs/archive/ui-infra/theme-mode-plan.md` dan `design-guideline.md`). Permukaan, border, teks, serta ilustrasi memakai token adaptif; kanvas ilustrasi gelap tetap memakai token stage/bright agar kontras terjaga di kedua tema.

## Database Model (Prisma)

Tidak ada perubahan schema. Daftar memakai `getAllEvents()` yang sudah ada
(termasuk filter environment berbasis role) dan dibatasi `slice(0, 10)`.

## Server Actions

| Action | Path | Input | Output | Auth |
| ------ | ---- | ----- | ------ | ---- |
| —      | —    | —     | —      | —    |

Tidak ada server action baru. Halaman hanya membaca data lewat `getAllEvents()`
di Server Component.

## Client Components

| File | Isi |
| ---- | --- |
| `components/sections/public-events-illustration/public-events-editorial.tsx` | Editorial acara publik bergaya landing: hero acara, sidebar agenda lain, grid kartu, entrance Motion |
| `components/sections/public-events-illustration/events-calendar-vector.tsx` | Aksen vektor 2D beranimasi kalender, pin lokasi, dan jalur putus-putus untuk header `/acara` |
| `components/sections/public-events-illustration/events-empty-vector.tsx` | Ilustrasi vektor 2D beranimasi kalender meja kosong + satu CTA `/login` |

Halaman server `app/(public)/acara/page.tsx` merakit shell full-bleed, header,
vektor, dan memilih editorial atau empty state.

## Routes

| URL | Akses | Layout |
| --- | ----- | ------ |
| `/acara` | public | Public layout (Navbar + Footer untuk pengunjung, HomeLayoutComponent untuk user login) |

## Security

- Tidak ada query/action baru; `getAllEvents()` tetap memakai `getEnvironmentFilter()`
  berbasis role (ADMIN melihat semua environment, PENGURUS preview+production,
  publik production).
- Daftar publik tidak menampilkan aksi pendaftaran dan tetap menyamarkan lokasi
  menjadi "Masuk untuk detail lokasi" — detail lokasi tetap berada di halaman
  detail dengan gating-nya.
- Semua data diambil di Server Component; `app/(public)/acara/page.tsx` memetakan
  event ke bentuk kartu publik minimal (`id`, `judul`, `slug`, `deskripsi`,
  `date`, `batasDaftar`, `maxCapacity`, `fileKey`, `environment`, `createdAt`,
  dan gambar peserta saja) sebelum dikirim ke client component.
- Tautan kartu mengarah ke `/acara/[slug]` (tanpa prefix `/home`).

## Design Tokens

- `--landing-bg`, `--landing-surface`, `--landing-border`, `--landing-cream`,
  `--landing-cream-soft`, `--landing-cream-muted`, `--landing-burgundy`,
  `--landing-burgundy-hover`, `--landing-burgundy-deep`, `--landing-wood`,
  `--landing-leaf`, `--landing-leaf-light`, `--landing-lamp-glow`.
- Font `font-display` (Fraunces) untuk judul, `font-mono` untuk tanggal/status,
  `font-sans` untuk teks umum.
- Tekstur `.landing-grain` dan radial ambient `color-mix` dari token landing.
- Ikon `@tabler/icons-react`; tanpa hex/rgb hardcoded di komponen.
- Semua animasi SVG/Motion menghormati `useReducedMotion()`; skeleton/loading
  memakai `motion-safe`.
- Spacing 8px grid; tanpa shadow pada elemen statis.

## Testing Checklist

- [x] Header `/acara` tampil full-bleed palet landing + `.landing-grain` + vektor kalender beranimasi
- [x] Daftar acara menampilkan hero, sidebar agenda lain, dan grid kartu sisa (maks. 10 acara)
- [x] Status deadline tampil sebagai teks + titik (warna bukan satu-satunya indikator)
- [x] Badge peserta dan badge environment (non-production) tampil benar
- [x] Lokasi di daftar publik tetap "Masuk untuk detail lokasi"; tidak ada tombol daftar di daftar publik
- [x] Kartu mengarah ke `/acara/[slug]`
- [x] Empty state menampilkan ilustrasi vektor 2D beranimasi + satu CTA `/login`
- [x] Reduced motion: seluruh animasi SVG dan entrance Motion berhenti
- [x] Tidak ada warna hex/rgb hardcoded di komponen yang diubah
- [x] `/home/acara` dan beranda tidak berubah karena `CardEvent`/`DataKosong` tidak diubah
- [x] `pnpm lint` dan `pnpm build` lolos
