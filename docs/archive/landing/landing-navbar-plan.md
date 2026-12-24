# Landing Navbar Redesign — Plan

status: done

## Overview

Menyelaraskan `Navbar` publik (`components/sections/navbar.tsx`) dengan identitas visual baru pada hero landing page:
- **Palet konsisten di light & dark mode:** latar **Soft Black** (`--landing-bg`), teks & aksen **Butter Cream** (`--landing-cream`, `--landing-cream-muted`), serta CTA utama **Burgundy** (`--landing-burgundy`) sehingga tidak lagi terjadi kontras putih mencolok di atas hero gelap saat pengguna memakai tema terang.
- **Menyatu mulus dengan plafon lampu hero:** di puncak halaman `/`, header tanpa garis batas bawah (`border-transparent bg-landing-bg`) agar dudukan lampu gantung 2D di hero menyatu langsung dengan langit-langit navbar; saat di-scroll (atau di halaman publik lain seperti `/berita`, `/acara`, `/login`), muncul garis halus `--landing-border` dan `backdrop-blur-md`.
- **Tata letak editorial 3 zona (`max-w-5xl`, tinggi `h-14`):**
  1. **Kiri (Brand):** Emblem resmi `/logo-ppi-webp.webp` dalam bingkai `--landing-surface` + wordmark **Fraunces** (`PPI Bartın`) + tag mono `TR`.
  2. **Tengah (Navigasi Kapsul):** Track kapsul `rounded-full` berisi tautan `Tentang`, `Berita`, `Acara`, `Keuangan`, `Kontak` dengan indikator halaman aktif (`usePathname`).
  3. **Kanan (Aksi):** `ThemeToggle` bertema gelap landing, tombol pill burgundy **"Masuk ke Portal"** dengan lingkaran panah butter cream, serta tombol menu mobile aksesibel.
- **Menu Mobile Beranimasi:** Panel dropdown mobile dengan animasi halus `AnimatePresence` (menghormati `prefers-reduced-motion`), penomoran indeks mono `01–05`, dukungan tombol `Escape`, dan CTA penuh.

> Update 2026-12-20 — Mode terang/gelap: seluruh token landing kini adaptif terhadap tema aktif (lihat `docs/archive/ui-infra/theme-mode-plan.md` dan `design-guideline.md`). Permukaan, border, teks, serta ilustrasi memakai token adaptif; kanvas ilustrasi gelap tetap memakai token stage/bright agar kontras terjaga di kedua tema.

## Database Model (Prisma)

Tidak ada perubahan database.

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

- `components/sections/navbar.tsx` (Client Component — header sticky publik dengan palet `--landing-*`, wordmark Fraunces, kapsul navigasi tengah, pill CTA burgundy, dan mobile drawer Motion)
- `components/buttons.tsx` (Menambahkan prop opsional `className` pada `ThemeToggle` agar dapat menyesuaikan token warna navbar landing tanpa mengubah pemakaian di tempat lain)

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/` | publik | `app/page.tsx` (`Navbar` + `Hero` + section lain + `Footer`) |
| `/berita`, `/acara`, `/login` | publik (tamu) | `app/(public)/layout.tsx` (`Navbar` + `main` + `Footer`) |
| `*` (404) | publik | `app/not-found.tsx` (`Navbar` + `NotFoundContent` + `Footer`) |

## Security

- Tidak ada data sensitif atau perubahan autentikasi.
- Tombol **"Masuk ke Portal"** tetap mengarah ke `/home` yang diproteksi oleh layout `(protected)`.

## Design Tokens

Token CSS variables dari `app/globals.css`:
- `--landing-bg`
- `--landing-surface`
- `--landing-border`
- `--landing-cream`
- `--landing-cream-muted`
- `--landing-burgundy`
- `--landing-burgundy-hover`
- `--landing-lamp-glow`
- `--font-fraunces` / `--font-display`

## Testing Checklist

- [ ] Happy path: navbar tampil selaras di atas hero `/` baik pada mode terang maupun gelap, dan dudukan lampu hero menyatu rapi di bawah navbar.
- [ ] Scroll & rute publik lain (`/berita`, `/acara`, `/login`): border bawah `--landing-border` dan efek blur aktif dengan rapi, serta rute aktif ditandai pada menu.
- [ ] Mobile menu: tombol hamburger membuka/menutup menu dengan animasi halus (atau instan jika `prefers-reduced-motion`), memiliki `aria-expanded` & `aria-controls`, dan tertutup saat menekan `Escape` atau memilih link.
- [ ] Keyboard & aksesibilitas: seluruh link, `ThemeToggle`, dan tombol memiliki focus ring yang jelas; logo memakai file resmi `/logo-ppi-webp.webp` dengan `alt=""` di samping teks `PPI Bartın`.
- [x] Tidak ada warna hex/rgb hardcoded di komponen.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
