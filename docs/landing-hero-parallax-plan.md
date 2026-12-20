# Landing Hero Parallax — Plan

status: done

## Overview

Versi hero 3D WebGL sebelumnya (React Three Fiber + geometri low-poly) diganti karena terasa kaku/kartun, komposisi furnitur kurang kuat, serta tipografi belum menonjol.

Redesign ini mengganti hero menjadi panggung ruang keluarga **2.5D parallax** sejajar mata (front-on) berbasis **Motion** (`motion/react`) tanpa dependensi WebGL/Three.js:
- Enam layer gambar fotorealistis bergaya interior hangat (soft black, butter cream, burgundy velvet, kayu walnut) yang bergerak dengan kedalaman berbeda mengikuti kursor (spring parallax) dan scroll.
- Lampu gantung interaktif di atas tengah yang berayun pelan, memiliki efek menyala berkedip ringan saat masuk, memancarkan kerucut cahaya lembut ke judul/CTA, dan bisa diklik untuk toggle nyala/mati.
- Partikel debu `<canvas>` yang lebih terang di area kerucut cahaya lampu, dipadukan tekstur `.landing-grain` agar latar tidak polos.
- Tipografi display **Fraunces** berukuran besar (`opsz: 144`, `SOFT: 50`) dengan tombol pill burgundy dan tautan sekunder editorial.

## Database Model (Prisma)

Tidak ada perubahan database.

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

- `components/sections/hero.tsx` (Server Component — wrapper full-bleed `.landing-grain`, `HeroParallax`, soft text scrim, dan `HeroCopy`)
- `components/sections/hero-copy.tsx` (Client Component — eyebrow pill, judul Fraunces besar, deskripsi, CTA pill burgundy + link berita, Motion stagger entrance)
- `components/sections/hero-parallax/parallax-context.tsx` (Context + provider pointer parallax smoothed dengan `useSpring`, menghormati `useReducedMotion`)
- `components/sections/hero-parallax/parallax-layer.tsx` (Layer reusable dengan pointer depth, scroll depth, dan entrance animation)
- `components/sections/hero-parallax/hanging-lamp.tsx` (Lampu gantung berayun, kerucut cahaya + halo bohlam, tombol aksesibel untuk toggle nyala/mati)
- `components/sections/hero-parallax/dust-particles.tsx` (Canvas partikel debu DPR-aware, pause off-screen via `IntersectionObserver`, warna dari `useCssVarColors`)
- `components/sections/hero-parallax/hero-parallax.tsx` (Komposisi 9 layer dari belakang ke depan, state lampu, dan responsive layout)
- `hooks/use-css-var-colors.ts` (Hook root untuk membaca token `--landing-*` bagi canvas partikel)

### Image Assets (`public/landing/`)

- `public/landing/hero-room.webp` — Latar ruang keluarga gelap dengan pool cahaya hangat di tengah dinding
- `public/landing/hero-sofa.png` — Sofa 3 dudukan burgundy velvet + bantal butter cream (kiri)
- `public/landing/hero-armchair.png` — Armchair butter cream bouclé + bantal burgundy + meja samping walnut (kanan, disembunyikan di mobile)
- `public/landing/hero-plant.png` — Pohon indoor fiddle-leaf fig dalam pot keramik cream (kanan belakang)
- `public/landing/hero-lamp.png` — Lampu gantung burgundy enamel + aksen kuningan (atas tengah)
- `public/landing/hero-leaf.png` — Daun monstera foreground blur (kiri bawah)

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/` | publik | `app/layout.tsx` + `Navbar` + full-bleed `Hero` + section lain + `Footer` |

## Security

- Tidak ada data user atau data sensitif yang diproses.
- CTA utama menautkan ke `/home` (tetap dilindungi layout `(protected)`) dan CTA sekunder ke `/berita` (publik).
- Tidak ada input form atau mutasi server.

## Design Tokens

Token di `app/globals.css` (`:root` dan `@theme inline`):
- `--landing-bg` (`#131110`, soft black)
- `--landing-surface` (`#1d1a18`)
- `--landing-border` (`rgba(243, 233, 198, 0.12)`)
- `--landing-cream` (`#f3e9c6`, butter cream / secondary)
- `--landing-cream-muted` (`rgba(243, 233, 198, 0.68)`)
- `--landing-burgundy` (`#7a1f35`, primary)
- `--landing-burgundy-hover` (`#8f2741`)
- `--landing-burgundy-deep` (`#4a1220`)
- `--landing-lamp-glow` (`#ffd99a`)
- `--font-fraunces` / `--font-display` (self-hosted Fraunces variable font)
- `.landing-grain` (overlay SVG `feTurbulence` noise)

## Testing Checklist

- [ ] Happy path: 6 layer gambar tampil rapi tanpa fringe, judul Fraunces dan CTA terbaca jelas di tengah tanpa tertutup furnitur.
- [ ] Interaktivitas: parallax bereaksi halus terhadap gerakan kursor & scroll, klik lampu gantung menyalakan/mematikan sorotan cahaya dan meredupkan partikel.
- [ ] Reduced motion: parallax, sway lampu, entrance, dan partikel statis saat `prefers-reduced-motion` aktif.
- [ ] Mobile (390px): armchair disembunyikan, sofa/tanaman/daun proporsional, teks & CTA tidak tertutup.
- [ ] Light & dark theme: tampilan hero konsisten gelap dan kontras tetap tinggi.
- [ ] Off-screen pause: loop animasi partikel berhenti saat canvas keluar viewport.
- [x] Tidak ada hex hardcoded di komponen hero maupun sisa referensi `three` / `hero-scene`.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
