# Landing Hero 2D Animated Flow Illustration — Plan

status: done

## Overview

Mengganti pendekatan hero 3D / 2.5D fotorealistis menjadi **hero editorial dengan ilustrasi vektor 2D flat beranimasi** (tanpa 3D) yang menceritakan alur produk Portal PPI Bartın secara visual dan interaktif:

1. **Tata letak utuh satu layar (above-the-fold):** Seluruh elemen hero — lampu gantung vektor 2D di atas tengah, judul **Fraunces**, deskripsi, tombol CTA, hingga panggung ilustrasi alur produk 2D beserta bayangan lantai dan label bawahnya — diproporsikan agar muat utuh di dalam satu layar laptop (`calc(100svh - 3.5rem)`) tanpa terpotong di tepi bawah.
2. **Alur ilustrasi 2D seimbang (gaya flat vector bergaris tegas):**
   - **Sisi kiri (Info Tercecer):** Dispenser/notifikasi grup chat dengan lembaran pesan menumpuk (`99+ chat`), stempel/pin vektor, lingkaran orbit putus-putus berputar pelan, bintang sparkle, dan bayangan oval utuh.
   - **Tengah (Jembatan Sinkronisasi & Pemilih Alur):** Garis lengkung putus-putus beranimasi dengan titik paket data yang mengalir melewati node tengah berhalo, dipadukan langsung dengan tab pemilih kategori (**Pengumuman**, **Agenda**, **Keuangan**) di area jembatan tengah agar hemat ruang vertikal dan mengisi ruang antar-elemen secara seimbang.
   - **Sisi kanan (Mockup HP Portal PPI Bartın):** Smartphone vektor 2D proporsional (sejajar tinggi dengan panggung kiri) berlayar butter cream hangat yang menampilkan kartu status miring bercentang, informasi kategori (tanpa angka keuangan palsu), dan tombol aksi menuju portal.
3. **Sorotan lampu lembut & Atmosfer:** Kerucut cahaya dibungkus container blur terpisah dari `clip-path` agar tepi sorotan memudar lembut tanpa garis potong tajam, di atas latar **Soft Black** (`--landing-bg`) bertekstur `.landing-grain` + partikel debu `<canvas>`.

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
