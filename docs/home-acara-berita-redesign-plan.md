# Home Acara & Berita Redesign — Plan

status: done

## Overview

Mendesain ulang halaman portal anggota **`/home/acara`** dan **`/home/berita`** (beserta shell form tambah/edit `/home/acara/create|update` dan `/home/berita/create|update`) agar selaras penuh dengan palet adaptif `--landing-*` (terang butter cream & gelap soft black), tipografi **Fraunces**, serta bahasa visual **ilustrasi vektor 2D beranimasi**:

1. **Header Editorial Berilustrasi Vektor 2D (`ContentPageHeader`, `HeaderAcara`, `HeaderBerita`):**
   - `ContentPageHeader` diselaraskan ke palet `--landing-*` dengan pill eyebrow, judul Fraunces, deskripsi, tombol cepat mobile (`IconHome` memakai `/logo-ppi-webp.webp`), serta slot ilustrasi vektor 2D di sisi kanan (`EventsCalendarVector` pada `/home/acara` dan `NewsBulletinVector` pada `/home/berita`).
2. **Toolbar Pencarian, Tombol Buat, Pagination & Empty State Vektor 2D (`ContentSearch`, `ContentSearchEmpty`, `ButtonCreate`, `ContentPagination`, `DataKosong`):**
   - Input pencarian berbentuk kapsul `--landing-surface`, tombol `ButtonCreate` bergaya pill burgundy dengan lingkaran ikon `+` butter cream, dan pagination pill dengan halaman aktif burgundy.
   - `ContentSearchEmpty` menampilkan **ilustrasi vektor 2D kaca pembesar beranimasi** saat pencarian tidak menemukan hasil.
   - `DataKosong` menampilkan panel berbingkai `DecorIcon` dengan **ilustrasi vektor 2D beranimasi** (kalender meja + tunas tanaman untuk Acara; mesin redaksi + buletin melayang untuk Berita) sekaligus memperbaiki bug label tombol yang sebelumnya selalu tertulis `"Buat Acara Pertama"` meskipun pada kategori Berita.
3. **Daftar & Kartu `/home/acara` (`CardAcaras`, `CardEvent`, `SkeletonCardAcara`):**
   - `CardEvent` memakai permukaan `--landing-surface/80`, **tile tanggal kalender sobek vektor 2D** di pojok gambar, badge kuota peserta, judul Fraunces, dialog daftar peserta (`AvatarParticipant` + `DialogTableParticipant`), serta `EventActionButton appearance="landing"`.
4. **Tab Kategori, Layout Editorial & Kartu `/home/berita` (`BeritaCatagory`, `NewsEditorial`, `FrameNews`, `NewsCaratogorySkeleton`):**
   - Kapsul tab kategori scrollable dengan tab aktif `bg-landing-burgundy text-landing-cream`.
   - `NewsEditorial` (sorotan hero + sidebar "Terbaru" bernomor + grid) dan `FrameNews` diselaraskan ke token `--landing-*` dan tipografi Fraunces dengan tautan ke `/home/berita/[slug]`.
5. **Shell Form Buat & Edit (`ContentFormShell` `appearance="landing"`):**
   - Menambahkan mode opsional `appearance="landing"` pada `ContentFormShell` untuk `/home/acara/create|update` dan `/home/berita/create|update` tanpa memengaruhi form pemilu di `/dashboard`.

## Database Model (Prisma)

Tidak ada perubahan database.

## Server Actions

Tidak ada perubahan server action; seluruh query, pendaftaran/batal acara, serta form create/update tetap berjalan seperti semula.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

- `components/shared/content-page-header.tsx` & `components/shared/icon-home.tsx` (Header editorial `--landing-*` + slot ilustrasi vektor 2D)
- `components/shared/content-search.tsx` (Search kapsul `--landing-*` + `ContentSearchEmpty` dengan ilustrasi vektor 2D kaca pembesar beranimasi)
- `components/shared/content-pagination.tsx` (Pagination pill `--landing-*`)
- `components/buttons.tsx` (`ButtonCreate` bergaya pill burgundy + lingkaran ikon butter cream)
- `components/data-kosong.tsx` (Empty state berbingkai `DecorIcon` + ilustrasi vektor 2D beranimasi & perbaikan teks CTA)
- `features/events/acara/header.tsx`, `features/events/acara/content.tsx`, `components/cards/card-event.tsx`, `components/skeletons/card-event-skeleton.tsx` (Halaman `/home/acara` & kartu kegiatan)
- `features/news/header.tsx`, `features/news/berita-catagory.tsx`, `components/shared/news-editorial.tsx`, `components/cards/card-news.tsx`, `components/skeletons/news-catagory-skeleton.tsx` (Halaman `/home/berita`, tab kategori, editorial, & kartu berita)
- `components/layout/content-form-shell.tsx`, `features/events/acara/create/content.tsx`, `features/events/acara/update/content.tsx`, `features/news/create/content.tsx`, `features/news/update/content.tsx` (`appearance="landing"` untuk shell form acara & berita)

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/home/acara` | student (protected) | `HomeLayoutComponent` |
| `/home/berita` | student (protected) | `HomeLayoutComponent` |
| `/home/acara/create`, `/home/acara/update/[slug]` | pengurus/admin | `HomeLayoutComponent` + `ContentFormShell` (`appearance="landing"`) |
| `/home/berita/create`, `/home/berita/update/[slug]` | pengurus/admin | `HomeLayoutComponent` + `ContentFormShell` (`appearance="landing"`) |

## Security

- Proteksi route dan validasi role server untuk create/update/join/cancel acara maupun berita tidak diubah.
- Tidak ada field sensitif tambahan yang dikirim ke client.

## Design Tokens

Token CSS variables dari `app/globals.css`:
- `--landing-bg`, `--landing-ink`, `--landing-surface`, `--landing-border`
- `--landing-fg`, `--landing-fg-soft`, `--landing-cream`, `--landing-cream-soft`, `--landing-cream-muted`
- `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`
- `--landing-stage-bg`, `--landing-lamp-glow`, `--landing-lamp-bright`, `--landing-leaf`, `--landing-leaf-light`, `--landing-leaf-bright`
- `--font-fraunces` / `--font-display`

## Testing Checklist

- [ ] Happy path `/home/acara`: header vektor kalender, pencarian, tombol "Buat acara", grid kartu dengan tile tanggal 2D, dialog peserta, tombol daftar/batal, dan pagination 10 item berfungsi.
- [ ] Happy path `/home/berita`: header vektor buletin, pencarian, tombol "Buat berita", filter tab kategori, tampilan editorial pada tab `all`, dan pagination berfungsi.
- [ ] Light & dark theme: seluruh teks, kartu, tab, input pencarian, dan ilustrasi vektor kontras di mode terang maupun gelap.
- [ ] Empty state & pencarian kosong: `DataKosong` dan `ContentSearchEmpty` menampilkan ilustrasi vektor 2D beranimasi dan tombol aksi yang sesuai kategorinya.
- [ ] Reduced motion: animasi vektor 2D berhenti saat `prefers-reduced-motion` aktif.
- [x] Tidak ada warna hex/rgb hardcoded di komponen yang diubah.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
