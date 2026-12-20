# Landing 3D Hero — Plan

status: done

## Overview

Mendesain ulang **hero section** pada landing page `/` dengan nuansa ruang keluarga / studio hangat dalam 3D interaktif menggunakan React Three Fiber (`three`, `@react-three/fiber`, `@react-three/drei`) dan font display **Fraunces** (self-hosted).

Palet khusus landing hero (selalu gelap di light maupun dark theme):
- Background: Soft Black (`--landing-bg`) + tekstur grain (`.landing-grain`) agar permukaan tidak datar/halus.
- Primary: Burgundy (`--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`).
- Secondary: Butter Cream (`--landing-cream`, `--landing-cream-muted`).
- Aksen ruang 3D: kayu (`--landing-wood`), daun (`--landing-leaf`, `--landing-leaf-light`), cahaya lampu (`--landing-lamp-glow`).

Komposisi hero:
- Judul, deskripsi, dan CTA berada di tengah atas-tengah di bawah sorotan lampu gantung 3D.
- Lampu gantung 3D berayun lembut, memancarkan kerucut cahaya volumetrik ke arah judul & CTA, dan bisa diklik untuk toggle nyala/mati.
- Furnitur ruang keluarga 3D: sofa burgundy + bantal butter cream + side table dengan tumpukan buku, armchair butter cream + bantal burgundy, coffee table kayu bundar + mug + buku di atas karpet, serta tanaman/pohon indoor yang bergoyang lembut dan bereaksi saat di-hover.
- Partikel debu & kilau cahaya lampu (`Sparkles`) yang bergerak lembut, serta kamera parallax mengikuti kursor.
- Menghormati `prefers-reduced-motion` dan menjeda `frameloop` saat hero keluar viewport (`useInView`).

Scope tahap ini hanya **hero section**; navbar, footer, dan section lainnya tetap memakai desain lama sampai tahap berikutnya.

## Database Model (Prisma)

Tidak ada perubahan database.

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

- `components/sections/hero.tsx` (Server Component wrapper full-bleed dengan fallback gradient, grain overlay, dan slot scene + copy)
- `components/sections/hero-copy.tsx` (Client Component — judul Fraunces, deskripsi, CTA, animasi entrance Motion)
- `components/sections/hero-scene/hero-scene-loader.tsx` (Client Component — `next/dynamic` `ssr: false` + `useInView` untuk pause `frameloop`)
- `components/sections/hero-scene/hero-scene.tsx` (Client Component — `<Canvas>`, fog, lights, responsive group, floor & `ContactShadows`)
- `components/sections/hero-scene/lamp.tsx` (Lampu gantung, kerucut `SpotLight` volumetrik, ayunan, entrance flicker, klik toggle)
- `components/sections/hero-scene/sofa.tsx` (Sofa burgundy `RoundedBox`, bantal cream, side table + buku)
- `components/sections/hero-scene/armchair.tsx` (Armchair cream + bantal burgundy)
- `components/sections/hero-scene/coffee-table.tsx` (Meja kopi kayu bundar + mug + buku + karpet)
- `components/sections/hero-scene/plant.tsx` (Tanaman/pohon indoor reusable, daun bergoyang + hover rustle)
- `components/sections/hero-scene/room-particles.tsx` (Partikel `Sparkles` ruang + sorotan lampu)
- `components/sections/hero-scene/camera-rig.tsx` (Pointer parallax halus dengan `THREE.MathUtils.damp`)
- `hooks/use-css-var-colors.ts` (Hook root untuk membaca token `--landing-*` dari `getComputedStyle`)

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/` | publik | `app/layout.tsx` + `Navbar` + full-bleed `Hero` + section lain + `Footer` |

## Security

- Tidak ada data user atau data sensitif yang diproses atau dikirim ke client.
- CTA utama hanya menautkan ke `/home` (tetap dilindungi layout `(protected)`) dan CTA sekunder ke `/berita` (publik).
- Tidak ada input form atau mutasi server.

## Design Tokens

Token khusus landing di `app/globals.css` (`:root` dan `@theme inline`):
- `--landing-bg` (`#131110`, soft black)
- `--landing-surface` (`#1d1a18`)
- `--landing-border` (`rgba(243, 233, 198, 0.12)`)
- `--landing-cream` (`#f3e9c6`, butter cream / secondary)
- `--landing-cream-muted` (`rgba(243, 233, 198, 0.68)`)
- `--landing-burgundy` (`#7a1f35`, primary)
- `--landing-burgundy-hover` (`#8f2741`)
- `--landing-burgundy-deep` (`#4a1220`)
- `--landing-wood` (`#6b4a33`)
- `--landing-leaf` (`#4f6b45`)
- `--landing-leaf-light` (`#7d9a6a`)
- `--landing-lamp-glow` (`#ffd99a`)
- `--font-fraunces` / `--font-display` (self-hosted Fraunces variable font)
- `.landing-grain` (overlay SVG `feTurbulence` noise)

## Testing Checklist

- [ ] Happy path: hero 3D tampil penuh, teks Fraunces di tengah terbaca jelas di bawah sorotan lampu, sofa, armchair, coffee table, dan tanaman terlihat, partikel bergerak, parallax mengikuti kursor, klik lampu toggle nyala/mati.
- [ ] Reduced motion: animasi sway, parallax, partikel, dan entrance menghormati `prefers-reduced-motion`.
- [ ] Mobile (390px): layout responsif, armchair disembunyikan agar tidak menumpuk dengan teks, teks & CTA tetap jelas dan dapat diklik.
- [ ] Light & dark theme: tampilan hero konsisten gelap dengan kontras tinggi di kedua tema.
- [ ] Off-screen pause: `frameloop` berhenti (`never`) saat hero keluar viewport.
- [ ] Unauthorized access: klik "Masuk ke Portal" tetap diarahkan melalui proteksi `/home`.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
