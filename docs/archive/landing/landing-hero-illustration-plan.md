# Landing Hero 2D Animated Flow Illustration — Plan

status: done

## Overview

Mengganti pendekatan hero 3D / 2.5D fotorealistis menjadi **hero editorial dengan ilustrasi vektor 2D flat beranimasi** (tanpa 3D) yang menceritakan alur produk Portal PPI Bartın secara visual dan interaktif:

1. **Komposisi rapat & utuh satu layar (tanpa celah kosong jauh):** Blok judul **Fraunces** + CTA dan panggung ilustrasi vektor 2D disusun rapat dalam satu kesatuan vertikal (`gap-7`, tanpa `justify-between` yang membuat celah jauh) dan horizontal (`max-w-[760px]` terpusat rapat) di bawah sorotan lampu gantung 2D, sehingga seluruh elemen muat utuh satu layar laptop.
2. **Ilustrasi Vektor 2D Orisinal PPI Bartın (Alur 3-ke-1 menuju Jendela Portal):**
   - **Sisi kiri (3 Kartu Info Tercecer yang Bertumpuk):** Tiga kartu vektor 2D interaktif yang bisa diklik langsung — *Chat Grup Tertimbun (`128+`)*, *Poster Acara di Story*, dan *File Rekap Kas Lama* — tersusun miring bertumpuk secara dinamis.
   - **Tengah (Jalur Konvergensi 3-ke-1 & Node Hub):** Tiga jalur vektor lengkung yang menyatu ke satu **Node Hub PPI** bercahaya di tengah; jalur yang aktif menyala dengan aliran garis dan paket data menuju jendela portal (vertikal ringkas di layar mobile).
   - **Sisi kanan (Jendela Aplikasi `ppi-bartin.org` + Tanaman Vektor 2D):** Jendela aplikasi/browser 2D flat vector berlayar butter cream hangat dengan toolbar tab terintegrasi (**Berita**, **Acara**, **Kas**), visual mikro tiap fitur (tanpa angka keuangan palsu), serta aksen **tanaman pot hijau & mug hangat vektor 2D** di tepi panggung untuk nuansa ruang komunitas yang sejuk.
3. **Sorotan lampu lembut & Atmosfer:** Kerucut cahaya dibungkus container blur terpisah dari `clip-path` agar tepi sorotan memudar lembut menyinari teks sekaligus panggung ilustrasi, di atas latar **Soft Black** (`--landing-bg`) bertekstur `.landing-grain` + partikel debu `<canvas>`.

> Update 2026-12-20 — Mode terang/gelap: seluruh token landing kini adaptif terhadap tema aktif (lihat `docs/archive/ui-infra/theme-mode-plan.md` dan `design-guideline.md`). Permukaan, border, teks, serta ilustrasi memakai token adaptif; kanvas ilustrasi gelap tetap memakai token stage/bright agar kontras terjaga di kedua tema.

## Database Model (Prisma)

Tidak ada perubahan database.

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | --- | --- |

## Client Components

- `components/sections/hero.tsx` (Server Component — wrapper full-bleed `.landing-grain`, glow atmosfer, dan komposisi vertikal `HeroStage`)
- `components/sections/hero-copy.tsx` (Client Component — eyebrow pill, judul Fraunces, deskripsi, tombol CTA utama burgundy + link berita dengan stagger Motion)
- `components/sections/hero-illustration/hero-stage.tsx` (Client Component — pengatur state lampu gantung & susunan lampu 2D, partikel debu, `HeroCopy`, dan `ProductFlowIllustration`)
- `components/sections/hero-illustration/vector-lamp.tsx` (Client Component — lampu gantung vektor 2D flat di atas judul dengan ayunan halus, kerucut cahaya hangat, dan klik toggle nyala/mati)
- `components/sections/hero-illustration/product-flow-illustration.tsx` (Client Component — ilustrasi vektor 2D alur info grup chat tercecer → garis putus-putus beranimasi → mockup HP Portal PPI Bartın dengan pilihan kategori interaktif)
- `components/sections/hero-illustration/dust-particles.tsx` (Client Component — canvas partikel debu halus DPR-aware yang membaca token CSS lewat `useCssVarColors` dan berhenti saat keluar viewport)
- `hooks/use-css-var-colors.ts` (Hook root untuk membaca token `--landing-*`)

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/` | publik | `app/layout.tsx` + `Navbar` + full-bleed `Hero` + section lain + `Footer` |

## Security

- Tidak ada data user atau data sensitif yang diproses di client.
- Preview di dalam mockup HP hanya memakai label/placeholder netral (tanpa nominal uang palsu).
- CTA utama mengarah ke `/home` (tetap dilindungi layout `(protected)`) dan CTA sekunder ke `/berita` (publik).

## Design Tokens

Token CSS variables di `app/globals.css` (`:root` dan `@theme inline`):
- `--landing-bg` (`#131110`, soft black)
- `--landing-ink` (`#181413`, garis outline tegas ilustrasi vektor 2D)
- `--landing-surface` (`#1d1a18`)
- `--landing-border` (`rgba(243, 233, 198, 0.12)`)
- `--landing-cream` (`#f3e9c6`, butter cream / secondary)
- `--landing-cream-soft` (`#e5d8b0`, aksen bidang kertas/bayangan dalam layar butter cream)
- `--landing-cream-muted` (`rgba(243, 233, 198, 0.68)`)
- `--landing-burgundy` (`#7a1f35`, primary)
- `--landing-burgundy-hover` (`#8f2741`)
- `--landing-burgundy-deep` (`#4a1220`)
- `--landing-leaf` (`#4f6b45`) & `--landing-leaf-light` (`#7d9a6a`)
- `--landing-lamp-glow` (`#ffd99a`)
- `--font-fraunces` / `--font-display` (self-hosted Fraunces variable font)
- `.landing-grain` (overlay SVG `feTurbulence` noise)

## Testing Checklist

- [ ] Happy path: lampu 2D, judul Fraunces + CTA di tengah, dan ilustrasi vektor 2D alur produk di bawahnya tampil tajam dan terbaca jelas.
- [ ] Interaktivitas: klik lampu menyalakan/mematikan sorotan cahaya; klik tab kategori pada ilustrasi mengubah kartu aktif di mockup HP dengan animasi halus.
- [ ] Reduced motion: seluruh animasi loop (ayunan lampu, garis putus-putus, paket mengalir, auto-cycle kartu, partikel) berhenti saat `prefers-reduced-motion` aktif.
- [ ] Responsif mobile (390px) & desktop (1440px): alur berubah vertikal di mobile sehingga mockup HP dan kartu di dalamnya tetap besar dan mudah dibaca.
- [x] Tidak ada hex/rgb hardcoded di komponen hero maupun file gambar lama yang tidak terpakai di `public/landing/`.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
