# Home Portal Redesign — Plan

status: done

## Overview

Mendesain ulang shell navigasi portal (`HomeLayoutComponent` & `NavMainEvent`) serta halaman beranda anggota `/home` (`features/home/*` & `PemilihanHomeBanner`) agar selaras penuh dengan bahasa visual **editorial adaptif terang/gelap (`--landing-*`), tekstur `.landing-grain`, tipografi Fraunces, bingkai `DecorIcon`, dan ilustrasi vektor 2D beranimasi**:

1. **Shell & Navigasi Portal (`HomeLayoutComponent`, `NavMainEvent`, `app/(protected)/home/layout.tsx`):**
   - Menghapus padding luar `md:px-5` pada `app/(protected)/home/layout.tsx` agar `HomeLayoutComponent` tampil *full-bleed* (`landing-grain bg-landing-bg text-landing-fg`) baik di `/home/*` maupun di `/berita` & `/acara` saat pengguna sudah login.
   - **`HomeTopbar` (Desktop `md+`):** Sticky header bertoken `--landing-*` dengan emblem `/logo-ppi-webp.webp` + wordmark **Fraunces** `PPI Bartın`, kapsul 5 menu utama (`Beranda`, `Kegiatan`, `Berita`, `Keuangan`, `Profil`) berindikator pill aktif `bg-landing-burgundy text-landing-cream` (`layoutId`), dilengkapi `ThemeToggle`, tombol notifikasi, dan pill profil.
   - **`BottomNav` (Mobile `< md`):** Kapsul navigasi bawah melayang tanpa shadow statis dengan pill aktif burgundy dan teks kontras.
2. **Hero Sapaan Anggota + Vektor 2D Beranimasi (`ProfileHome` & `HomeLoungeVector`):**
   - Panel sapaan berbingkai `DecorIcon` di 4 sudut dengan sapaan waktu dinamis, tanggal hari ini, judul **Fraunces** (`Halo, {Nama}`), tombol pill burgundy **"Jelajahi Kegiatan"** (`/home/acara`) & pill outline **"Baca Berita"** (`/home/berita`), serta **ilustrasi vektor 2D beranimasi** meja komunitas & papan pengumuman anggota (`HomeLoungeVector`).
3. **Bento Grid Beranda (`/home`):**
   - **`PemilihanHomeBanner`:** Banner info/hasil pemilihan ketua diselaraskan ke palet `--landing-*` dan tombol pill burgundy tanpa mengubah logika status atau perhitungan suara.
   - **`FinanceShortcut`, `FinanceSummary`, `FinanceInfoHint`, `FinanceHomeSkeleton`:** Kartu transparansi keuangan bertoken `--landing-*` yang tetap mematuhi aturan ketat `design-guideline.md` (angka & teks tetap netral, aksen semantik hanya pada ikon `--success` / `--danger` dan badge contoh `--warning`, tanpa latar/garis KPI berwarna).
   - **`AcaraMendatang` (`RenderAcara`) & `BeritaTerbaru` (`RenderNews`):** Kartu kegiatan (carousel dengan tile tanggal kalender vektor 2D, `AvatarParticipant`, `DialogTableParticipant`, dan `EventActionButton appearance="landing"`, menaut ke `/home/acara/[slug]`) serta daftar berita terbaru (menaut ke `/home/berita/[slug]`), lengkap dengan skeleton bertoken `--landing-*` dan **ilustrasi vektor 2D beranimasi untuk empty state**.

**Update 2026-12-21 — Audit *no-slop / declutter* (`/home`):**
- **`HomeLayoutComponent`:** Meredam intensitas ambient radial agar latar portal lebih tenang dan fokus pada konten.
- **`ProfileHome` (`features/home/header.tsx`):** Menghapus kotak `border-2`, 4 `DecorIcon`, pill eyebrow, dan italic glow berulang; diganti header editorial terbuka dengan metadata polos `{greeting} · {today}`, judul Fraunces bersih, dan `HomeLoungeVector` hanya tampil di desktop (`hidden lg:block`) agar mobile tidak sesak.
- **`FinanceShortcut` & `FinanceSummary`:** Menghilangkan 3 lapis *nested cards* (Card → SummaryBlock → KasStat) menjadi satu permukaan `border` 1px dengan 4 kolom terpisah garis tipis (`divide-y lg:divide-y-0 lg:divide-x`), tanpa ikon berkotak/eyebrow redundan, dan CTA ringan agar tidak bersaing dengan CTA utama hero.
- **`AcaraMendatang`, `BeritaTerbaru`, `RenderAcara`, `RenderNews`:** Menghapus kotak pembungkus luar dan ikon berkotak pada section Kegiatan & Berita; daftar berita diubah menjadi layout editorial bergaris pemisah (`divide-y divide-landing-border`) tanpa tumpukan 4 kotak terpisah; kartu acara memakai `border` 1px halus.
- **`HomeContent` & `PemilihanHomeBanner`:** Menambah ruang napas antar section (`mt-8 gap-8`) dan menurunkan `border-2` menjadi `border` 1px.

## Database Model (Prisma)

Tidak ada perubahan database.

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

- `app/(protected)/home/layout.tsx` (Menghapus `md:px-5` agar shell `HomeLayoutComponent` full-bleed)
- `components/layout/home-layout.tsx` (Shell portal full-bleed `.landing-grain` + ambient wash `--landing-*`)
- `components/shared/navigation/nav-main-event.tsx` (`HomeTopbar` & `BottomNav` berpalet `--landing-*` + `ThemeToggle` + wordmark Fraunces)
- `features/home/header.tsx` (Hero sapaan anggota berbingkai `DecorIcon` + CTA pill burgundy)
- `features/home/home-lounge-vector.tsx` (Ilustrasi SVG vektor 2D beranimasi meja anggota & papan info PPI Bartın)
- `features/home/home-empty-vector.tsx` (Ilustrasi SVG vektor 2D beranimasi untuk empty state kegiatan & berita di `/home`)
- `features/home/finance-shortcut.tsx`, `features/home/finance-summary.tsx`, `features/home/finance-info-hint.tsx`, `components/skeletons/finance-home-skeleton.tsx` (Kartu & skeleton ringkasan keuangan bertoken `--landing-*`)
- `features/home/events/acara-mendatang.tsx` & `features/home/events/render-event.tsx` (Carousel kegiatan `/home` bertoken `--landing-*` + `EventActionButton appearance="landing"`)
- `features/home/news/berita-terbaru.tsx` & `features/home/news/render-news.tsx` (Daftar berita `/home` bertoken `--landing-*`)
- `features/pemilihan-ketua/pemilihan-home-banner.tsx` (Banner pemilu di `/home` bertoken `--landing-*`)

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/home` | student (protected) | `ProtectedLayout` → `HomeLayout` → `HomeLayoutComponent` |
| `/home/*` | student (protected) | `HomeLayoutComponent` (mewarisi topbar/bottom nav baru) |
| `/berita`, `/acara` (saat login) | student | `app/(public)/layout.tsx` → `HomeLayoutComponent` |

## Security

- Proteksi sesi dan kelengkapan profil di `app/(protected)/layout.tsx` tidak berubah.
- Link Panel Admin tetap tidak ditampilkan di `NavMainEvent` (hanya muncul bagi `ADMIN` di `/home/profile` → Pengaturan).
- Data keuangan, kegiatan, berita, dan pemilihan tetap memakai query & validasi existing tanpa mengekspos field tambahan.

## Design Tokens

Token CSS variables dari `app/globals.css`:
- `--landing-bg`, `--landing-ink`, `--landing-surface`, `--landing-border`
- `--landing-fg`, `--landing-fg-soft`, `--landing-cream`, `--landing-cream-soft`, `--landing-cream-muted`
- `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`
- `--landing-stage-bg`, `--landing-stage-surface`, `--landing-lamp-glow`, `--landing-lamp-bright`, `--landing-leaf`, `--landing-leaf-light`, `--landing-leaf-bright`
- Semantik keuangan: `--success`, `--danger`, `--warning` (khusus ikon/badge sesuai `design-guideline.md`)
- `--font-fraunces` / `--font-display`

## Testing Checklist

- [ ] Happy path `/home`: topbar (desktop) & bottom nav (mobile) tampil dengan 5 menu utama dan pill aktif yang akurat; hero sapaan, ringkasan keuangan, carousel kegiatan, dan berita terbaru tampil proporsional.
- [ ] Light & dark theme: `ThemeToggle` di topbar mengubah mode terang (kertas butter cream) & gelap (soft black) secara mulus dengan kontras terjaga di seluruh kartu.
- [ ] Aturan finance: angka IDR & TRY tetap berwarna netral (`--landing-fg`), aksen warna hanya pada ikon pemasukan/pengeluaran/wajib kas dan badge data contoh.
- [ ] Reduced motion: animasi vektor 2D dan transisi pill menghormati `prefers-reduced-motion`.
- [ ] Empty state & loading: skeleton tampil rapi saat loading; ilustrasi vektor 2D tampil saat acara atau berita kosong.
- [x] Tidak ada warna hex/rgb hardcoded di komponen baru/diubah.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
