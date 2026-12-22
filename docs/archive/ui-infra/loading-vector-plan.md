# Vektor Animasi Loading PPI Bartın — Plan

status: done

## Overview

Mengganti komponen loading lama (`components/loader.tsx`) yang sebelumnya hanya menampilkan logo PPI Bartın dengan `animate-pulse` dan tiga titik memantul (`LoaderOne`) menjadi ilustrasi vektor 2D beranimasi bertema **Kompas & Orbit Portal PPI Bartın** yang tetap menonjolkan logo resmi PPI Bartın (`/logo-ppi-webp.webp`) serta selaras dengan palet adaptif Light/Dark (`--landing-*`) dan tipografi Fraunces.

## Database Model (Prisma)

Tidak ada perubahan schema Prisma.

## Server Actions

| Action | Path | Input | Output | Auth |
| ------ | ---- | ----- | ------ | ---- |
| — | — | — | — | — |

## Client Components

| File | Perubahan |
| ---- | --------- |
| `components/loader.tsx` | Rewrite menjadi client component dengan ilustrasi SVG vektor 2D beranimasi (`motion/react` + `useReducedMotion`) mengelilingi logo resmi `/logo-ppi-webp.webp`, label tipografi Fraunces + progress sweep halus, serta tetap mengekspor `LoaderOneDemo` dan `PpiBartinLoader` agar kompatibel dengan `app/loading.tsx` dan halaman update acara/berita. |

## Routes

| URL | Akses | Layout |
| --- | ----- | ------ |
| Seluruh route (`app/loading.tsx`), `/home/acara/update/[slug]`, `/home/berita/update/[slug]` | publik & protected | Global / HomeLayoutComponent |

## Security

- Komponen pure presentasional client-side tanpa akses data sensitif atau server action.

## Design Tokens

- `--landing-bg`, `--landing-surface`, `--landing-fg`, `--landing-cream-muted`, `--landing-border`, `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-lamp-glow`, `--landing-leaf-light`.
- Font: `font-display` (Fraunces) + `font-mono` (JetBrains Mono).
- Tanpa warna hex/rgb hardcoded.

## Testing Checklist

- [x] Logo PPI Bartın (`/logo-ppi-webp.webp`) tampil tajam di tengah medali vektor
- [x] Animasi vektor SVG berjalan mulus di Light Mode & Dark Mode
- [x] Menghormati `prefers-reduced-motion` (`useReducedMotion`)
- [x] Aksesibel (`role="status"`, `aria-live="polite"`)
- [x] Kompatibel dengan seluruh pemanggil `LoaderOneDemo` (`app/loading.tsx`, update acara & berita)
- [x] `pnpm lint` dan `pnpm build` lolos

## Update: Optimasi Pure CSS (Zero-JS) & PWA Startup (2026-12-22)

- Mengonversi `components/loader.tsx` dari Client Component (`motion/react`) menjadi **Pure CSS Server Component (0 KB JS)** menggunakan `@keyframes` di `app/globals.css` dengan dukungan `@media (prefers-reduced-motion: reduce)` sehingga animasi langsung berjalan pada first paint saat membuka PWA.
- Menyelaraskan `public/manifest.json` (`background_color` & `theme_color`) serta `viewport.themeColor` adaptif Light/Dark di `app/layout.tsx`.

