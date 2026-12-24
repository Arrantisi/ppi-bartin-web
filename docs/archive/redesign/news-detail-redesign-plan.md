# News Detail Redesign — Plan

status: done

## Overview

Redesign halaman detail berita `/berita/[slug]` (dan otomatis `/home/berita/[slug]` karena memakai komponen yang sama) menjadi tampilan editorial yang modern dan elegan. Fokus: menghilangkan nav dobel, memperbaiki hierarki judul/byline/gambar, typography artikel yang nyaman, serta menambahkan 3 berita terkait.

Perubahan topbar: header tidak memakai `backdrop-blur` lagi (`bg-transparent`); efek blur tetap hanya pada kapsul menu utama.

**Update 2026-12-20 — Redesign palet landing (berlaku untuk `/berita/[slug]` & `/home/berita/[slug]`):** Halaman detail berita diselaraskan dengan bahasa visual landing page: full-bleed `--landing-bg` + `.landing-grain` dengan cahaya ambient hangat, judul Fraunces, breadcrumb/eyebrow/byline bergaya landing, tombol pill burgundy dengan lingkaran panah butter cream, CTA publik dan 3 kartu berita terkait bergaya kartu landing, skeleton loading gelap, serta ilustrasi vektor 2D beranimasi pada state berita tidak ditemukan. Seluruh fungsi lama (share/salin link, aksi Opsi untuk pemilik, hapus, CTA login publik, sanitasi HTML, berita terkait) dipertahankan.

> Update 2026-12-20 — Mode terang/gelap: seluruh token landing kini adaptif terhadap tema aktif (lihat `docs/archive/ui-infra/theme-mode-plan.md` dan `design-guideline.md`). Permukaan, border, teks, serta ilustrasi memakai token adaptif; kanvas ilustrasi gelap tetap memakai token stage/bright agar kontras terjaga di kedua tema.

**Update 2026-12-20 (Audit nesting `/home/berita/[slug]`, kontras Light Mode, & redirect hapus):** Menambahkan prop `embedded?: boolean` pada `NewsDetailComponent` (diaktifkan di `features/news/news-detail-page.tsx`) agar saat dirender di dalam `HomeLayoutComponent` tidak terjadi duplikasi `bg-landing-bg`, `.landing-grain`, ambient radial, `border-b`, maupun padding horizontal ganda. Memperbaiki token `landingProseStyle` (`--tw-prose-headings`, `--tw-prose-bold`, `--tw-prose-pre-code` memakai `--landing-fg`, `--tw-prose-quotes` memakai `--landing-fg-soft`) agar kontras terbaca jelas di Light Mode maupun Dark Mode. Memperbaiki redirect `AlertDEelete` dari `href="/berita"` menjadi `href={hrefBase}` agar user login kembali ke `/home/berita` setelah menghapus berita.

## Database Model (Prisma)

Tidak ada perubahan schema. Berita terkait diambil dari `useNews()` yang sudah ada difilter berdasarkan `catagory` yang sama, dengan fallback ke berita lain bila tidak ada.

## Server Actions

| Action  | Path                | Input         | Output           | Auth    |
| ------- | ------------------- | ------------- | ---------------- | ------- |
| —       | —                   | —             | —                | —       |

Tidak ada server action baru. `getNewsBySlug()` dan `getNews()` sudah tersedia.

## Client Components

| File | Perubahan |
| ---- | --------- |
| `features/news/news-detail/index.tsx` | Hapus bar navigasi dobel; susun breadcrumb → eyebrow → judul → byline + share/aksi → hero `aspect-[16/9]` → artikel → CTA publik → berita terkait. Update 2026-12-20: palet landing full-bleed + `.landing-grain`, judul Fraunces, skeleton loading gelap, state kosong berilustrasi vektor 2D, prose bertoken landing, tombol/aksi bergaya pill landing. |
| `features/news/news-detail/related-news.tsx` | Baru: 3 kartu berita terkait (gambar atas, kategori, judul, tanggal) dari `useNews()`. Update 2026-12-20: kartu bergaya landing + entrance Motion yang menghormati `useReducedMotion()`. |
| `components/sections/news-detail-illustration/news-missing-vector.tsx` | Baru (2026-12-20): ilustrasi vektor 2D beranimasi lembar berita kosong untuk state "Berita tidak ditemukan". |
| `components/shared/share-popover.tsx` | Update 2026-12-20: menerima `triggerClassName`, `contentClassName`, `itemClassName` opsional agar bisa bergaya landing tanpa mengubah tampilan default di halaman acara. |
| `components/shared/navigation/nav-main-event.tsx` | Header topbar jadi `bg-transparent` tanpa blur; kapsul menu tetap `bg-surface/90 backdrop-blur-lg`. |

**Update 2026-11-29:** `SharePopover` menerima `sharePath={`/berita/${slug}`}` agar tombol Bagikan/Salin Link selalu menghasilkan URL publik meski dibuka dari `/home/berita/[slug]` (`utils/copy-link.ts`). Lihat juga `docs/archive/features/news-plan.md`.

## Routes

| URL | Akses | Layout |
| --- | ----- | ------ |
| /berita/[slug] | Public | Public layout (Navbar untuk pengunjung, topbar untuk user login) |
| /home/berita/[slug] | student | HomeLayoutComponent |

## Security

- Tidak ada query/action baru. `useNews()` tetap tunduk pada filter environment berbasis role di `server/data/news.ts`.
- Aksi edit/hapus tetap hanya muncul untuk pemilik (perbandingan `userId` vs `creatorId` di `DrawerOpsi`).
- Sanitasi HTML dengan DOMPurify + linkify dipertahankan persis.

## Design Tokens

- `bg-transparent` — header topbar (tanpa blur).
- `bg-surface/90 backdrop-blur-lg`, `border-border`, `shadow-lg shadow-black/5` — kapsul menu utama.
- `border-border`, `bg-surface`, `bg-surface-hover` — breadcrumb, byline, kartu terkait, CTA.
- `newsCategoryToneStyles` / `newsCategoryDotStyles` — label kategori (tetap token, bukan hardcode).
- `title-satu`, `subheadline`, `body`, `footnote`, `prose` — tipografi.
- Spacing 8px grid; tanpa shadow pada elemen statis.
- Update 2026-12-20 — palet landing: `--landing-bg`, `--landing-surface`, `--landing-border`, `--landing-cream`, `--landing-cream-soft`, `--landing-cream-muted`, `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`, `--landing-lamp-glow`, `--landing-wood`, `--landing-leaf-light`; font `font-display` (Fraunces); tekstur `.landing-grain`; prose memakai variabel `--tw-prose-*` yang dipetakan ke token landing; tanpa hex/rgb hardcoded di komponen.

## Testing Checklist

- [x] Pengunjung publik tidak melihat nav dobel; breadcrumb kembali ke `/berita`
- [x] User login tidak melihat nav dobel; breadcrumb kembali ke `/home/berita`
- [x] Judul, kategori, tanggal, dan estimasi baca tampil dengan hierarki jelas
- [x] Hero image `aspect-[16/9]` tidak distort, `alt` memakai judul berita
- [x] Artikel tetap sanitized, tautan dibuka di tab baru
- [x] Tombol share & salin link berfungsi dan menghasilkan `/berita/[slug]` (tanpa `/home`)
- [x] Aksi edit/hapus hanya muncul untuk penulis
- [x] 3 berita terkait tampil, tidak menyertakan artikel saat ini
- [x] CTA login publik tetap tampil
- [x] Topbar transparan, kapsul menu tetap blur
- [x] Detail tampil full-bleed palet `--landing-*` + `.landing-grain` di `/berita/[slug]` dan `/home/berita/[slug]`.
- [x] State loading menampilkan skeleton gelap; state tidak ditemukan menampilkan ilustrasi vektor 2D beranimasi + tombol kembali.
- [x] Reduced motion: seluruh animasi SVG dan entrance Motion berhenti saat `prefers-reduced-motion` aktif.
- [x] Popover bagikan di halaman detail berpelat landing; halaman acara tidak berubah karena prop styling opsional.
- [x] Tidak ada warna hex/rgb hardcoded di komponen yang diubah.
- [x] `pnpm lint` dan `pnpm build` lolos
