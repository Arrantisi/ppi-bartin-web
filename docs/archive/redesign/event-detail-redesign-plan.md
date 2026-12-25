# Event Detail Redesign — Plan

status: done

## Overview

Redesign halaman detail acara `/acara/[eventSlug]` (dan otomatis `/home/acara/[eventSlug]` karena memakai komponen yang sama) mengikuti arah editorial clean pada detail berita: nav dobel dihapus, hierarki konten dirapikan, info acara dikelompokkan dalam fact strip, serta ditambahkan 3 acara terkait.

Perbaikan perilaku yang ikut disertakan: logika gating saat ini terbalik dari komentar kodenya — peserta yang **sudah daftar** justru link lokasinya disensor dan artikelnya ditutup overlay, sementara yang **belum daftar** bisa mengakses. Setelah redesign: peserta terdaftar melihat link lokasi + artikel penuh; user login yang belum daftar melihat link disensor + overlay CTA daftar; pengunjung publik tetap melihat pesan "Masuk untuk melihat lokasi" dan CTA login.

**Update 2026-12-20 — Redesign palet landing (berlaku untuk `/acara/[eventSlug]` & `/home/acara/[eventSlug]`):** Halaman detail acara diselaraskan dengan bahasa visual landing page dan detail berita: full-bleed `--landing-bg` + `.landing-grain` dengan cahaya ambient hangat, breadcrumb pill, judul Fraunces, status deadline berbentuk pill dengan teks + titik, byline + aksi share/opsi bergaya landing, hero gambar berbingkai dengan tombol perbesar, fact strip gelap, artikel prose bertoken landing, CTA pendaftaran/login bergaya landing, 3 kartu acara terkait, skeleton loading gelap, serta ilustrasi vektor 2D beranimasi pada state acara tidak ditemukan. Seluruh fungsi lama (gating lokasi/artikel, dialog peserta, dialog perbesar gambar, `EventActionButton`, sanitasi HTML, aksi pemilik, acara terkait) dipertahankan.

> Update 2026-12-20 — Mode terang/gelap: seluruh token landing kini adaptif terhadap tema aktif (lihat `docs/archive/ui-infra/theme-mode-plan.md` dan `design-guideline.md`). Permukaan, border, teks, serta ilustrasi memakai token adaptif; kanvas ilustrasi gelap tetap memakai token stage/bright agar kontras terjaga di kedua tema.

**Update 2026-12-20 (Audit nesting `/home/acara/[eventSlug]` & kontras Light Mode):** Menambahkan prop `embedded?: boolean` pada `EventDetail` (diaktifkan di `features/events/event-detail-page.tsx`) agar saat dirender di dalam `HomeLayoutComponent` tidak terjadi duplikasi `bg-landing-bg`, `.landing-grain`, ambient radial, `border-b`, maupun padding horizontal ganda. Memperbaiki token `landingProseStyle` (`--tw-prose-headings`, `--tw-prose-bold`, `--tw-prose-pre-code` memakai `--landing-fg`, `--tw-prose-quotes` memakai `--landing-fg-soft`) agar kontras terbaca jelas di Light Mode maupun Dark Mode. Memperbaiki dimensi pratinjau gambar pada dialog zoom agar proporsional (`max-h-[80svh] object-contain`).

**Update 2026-12-24 (Redesign Layout Editorial Asimetris & Lightbox Rasio Penuh):** Mengganti grid kaku 2x2 + 5 kartu bertumpuk menjadi layout editorial asimetris 12-kolom (`lg:grid-cols-12 lg:grid-rows-[auto_1fr]`): kolom utama (`lg:col-span-7`) memuat hero gambar & deskripsi acara, sementara kolom kanan (`lg:col-span-5 lg:row-span-2 lg:sticky lg:top-24`) berupa satu panel ringkasan & pendaftaran terpadu dengan pemisah garis tipis (tile kalender + batas daftar, lokasi, kuota dengan progress bar + baris peserta interaktif, serta CTA pendaftaran/login). Di mobile, panel terpadu tampil ringkas tepat di bawah hero sebelum deskripsi. Ikon mata (`IconEye`) pada hero diganti menjadi seluruh gambar interaktif (`cursor-zoom-in`, hover scale halus, badge frosted `"Lihat penuh"` dengan `IconArrowsMaximize`) yang membuka komponen baru `components/shared/image-lightbox.tsx` — lightbox frameless berlatar gelap (`--landing-stage-bg`) yang merender gambar pada rasio asli penuh, mendukung klik-untuk-zoom, buka berkas asli di tab baru, dan tutup via klik area gelap / tombol `Esc`.

## Database Model (Prisma)

Tidak ada perubahan schema. Acara terkait diambil dari `useEvents()` yang sudah ada, diurutkan: acara mendatang lebih dulu, lalu terdekat, maksimal 3, tanpa acara saat ini.

## Server Actions

| Action  | Path                | Input         | Output           | Auth    |
| ------- | ------------------- | ------------- | ---------------- | ------- |
| —       | —                   | —             | —                | —       |

Tidak ada server action baru. `getEventBySlug()` dan `getAllEvents()` sudah tersedia, termasuk filter environment berbasis role.

## Client Components

| File | Perubahan |
| ---- | --------- |
| `features/events/acara/event-detail/index.tsx` | Hapus bar navigasi dobel; breadcrumb → eyebrow/status → judul → byline + share/aksi → hero `aspect-[16/9]` → fact strip (tanggal, lokasi, kuota, deadline) → peserta → artikel → CTA pendaftaran/login → acara terkait. Perbaiki gating konten. Update 2026-12-20: palet landing full-bleed + `.landing-grain`, judul Fraunces, skeleton loading gelap, state kosong berilustrasi vektor 2D, prose bertoken landing, tombol/aksi bergaya pill landing. |
| `features/events/acara/event-detail/related-events.tsx` | Baru: 3 kartu acara terkait (gambar atas, judul, tanggal) dari `useEvents()`. Update 2026-12-20: kartu bergaya landing + entrance Motion yang menghormati `useReducedMotion()`. |
| `features/events/acara/action-button-event.tsx` | Update 2026-12-20: prop opsional `appearance="landing"` agar tombol daftar/batal/status memakai palet landing tanpa mengubah kartu acara protected. |
| `components/buttons.tsx` | Update 2026-12-20: `HoldButtonJoin` / `HoldButtonCancel` menerima `className` opsional untuk override gaya landing. |
| `features/events/acara/avatars/avatar-participant.tsx` | Update 2026-12-20: prop opsional kelas avatar/fallback agar bertoken landing di detail acara tanpa mengubah tampilan kartu. |
| `components/sections/event-detail-illustration/event-missing-vector.tsx` | Baru (2026-12-20): ilustrasi vektor 2D beranimasi kalender acara kosong untuk state "Acara tidak ditemukan". |
| `components/shared/image-lightbox.tsx` | Baru (2026-12-24): lightbox frameless berbasis `@base-ui/react/dialog` + Motion untuk pratinjau foto rasio asli penuh, toggle zoom 1x/perbesar, tautan buka asli di tab baru, dan tutup via klik area gelap / `Esc`. |
| `components/shared/navigation/nav-main-event.tsx` | Tidak diubah; topbar sudah transparan dari redesign detail berita. |

Fungsi existing tetap dipertahankan: sanitasi DOMPurify + linkify, dialog perbesar gambar, dialog daftar peserta, `EventActionButton`, `DrawerOpsi` (edit/hapus hanya untuk pemilik), dan `AlertDEelete`.

**Update 2026-11-29:** `SharePopover` menerima `sharePath={`/acara/${slug}`}` agar tombol Bagikan/Salin Link selalu menghasilkan URL publik meski dibuka dari `/home/acara/[eventSlug]` (`utils/copy-link.ts`). Lihat juga `docs/archive/features/event-plan.md`.

## Routes

| URL | Akses | Layout |
| --- | ----- | ------ |
| /acara/[eventSlug] | Public | Public layout (Navbar untuk pengunjung, topbar untuk user login) |
| /home/acara/[eventSlug] | student | HomeLayoutComponent |

## Security

- Tidak ada query/action baru; `getAllEvents()` / `getEventBySlug()` tetap memakai `getEnvironmentFilter()` berbasis role.
- Gating diperbaiki: tautan lokasi dan artikel hanya bisa diklik oleh peserta terdaftar; overlay penjaga mencegah klik tidak sengaja pada user login yang belum daftar.
- Aksi edit/hapus tetap dibatasi pemilik oleh `DrawerOpsi` (`userId === creatorId`); redirect hapus mengarah ke `/home/acara` untuk user login.
- Sanitasi HTML dengan DOMPurify + linkify dipertahankan persis, dengan `target="_blank"` + `rel="noopener noreferrer"`.

## Design Tokens

- `border-border`, `bg-surface`, `bg-background` — fact strip, kartu terkait, CTA.
- `text-danger`, `text-warning`, `text-text-disabled` + titik status — status deadline (warna bukan satu-satunya indikator).
- `title-satu`, `subheadline`, `body`, `footnote`, `prose` — tipografi.
- Spacing 8px grid; tanpa shadow pada elemen statis; ikon `@tabler/icons-react`.
- Update 2026-12-20 — palet landing: `--landing-bg`, `--landing-surface`,
  `--landing-border`, `--landing-cream`, `--landing-cream-soft`,
  `--landing-cream-muted`, `--landing-burgundy`, `--landing-burgundy-hover`,
  `--landing-burgundy-deep`, `--landing-lamp-glow`, `--landing-wood`,
  `--landing-leaf-light`; font `font-display` (Fraunces); tekstur `.landing-grain`;
  prose memakai variabel `--tw-prose-*` yang dipetakan ke token landing; status
  deadline memakai pill landing dengan teks + titik; tanpa hex/rgb hardcoded di
  komponen.

## Testing Checklist

- [x] Pengunjung publik tidak melihat nav dobel; breadcrumb kembali ke `/acara`
- [x] User login tidak melihat nav dobel; breadcrumb kembali ke `/home/acara`
- [x] Judul, status deadline, tanggal, lokasi, kuota, dan penulis tampil dengan hierarki jelas
- [x] Hero image `aspect-[16/9]` tidak distort, `alt` memakai judul acara, tombol perbesar berfungsi
- [x] **Peserta terdaftar**: link lokasi aktif dan artikel bisa diklik tanpa overlay
- [x] **User login belum daftar**: link lokasi disensor, overlay mengarah ke tombol daftar
- [x] **Publik**: lokasi menampilkan pesan masuk, CTA login tampil
- [x] Dialog daftar peserta tetap berfungsi
- [x] `EventActionButton` (daftar/batalkan/berakhir/penuh) tetap berfungsi
- [x] Share & aksi edit/hapus hanya muncul sesuai hak akses; link share selalu `/acara/[eventSlug]` (tanpa `/home`)
- [x] 3 acara terkait tampil, tidak menyertakan acara saat ini
- [x] Detail tampil full-bleed palet `--landing-*` + `.landing-grain` di `/acara/[eventSlug]` dan `/home/acara/[eventSlug]`
- [x] State loading menampilkan skeleton gelap; state tidak ditemukan menampilkan ilustrasi vektor 2D beranimasi + tombol kembali
- [x] Reduced motion: seluruh animasi SVG dan entrance Motion berhenti saat `prefers-reduced-motion` aktif
- [x] Tidak ada warna hex/rgb hardcoded di komponen yang diubah
- [x] `pnpm lint` dan `pnpm build` lolos
