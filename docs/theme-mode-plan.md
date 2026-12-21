# Dark/Light Mode — Plan

status: done

## Overview

Memperbaiki toggle tema yang tidak berfungsi dan membuat halaman publik bergaya
landing ikut mengikuti mode terang/gelap, sementara area portal tetap adaptif.

Kondisi sebelumnya:

- `ThemeToggle` memakai `theme` dari `next-themes` (bisa bernilai `"system"`)
  sehingga klik pertama dari mode sistem sering tidak mengubah tema.
- Switch "Mode gelap" di profil memakai nilai yang sama.
- Halaman publik (`/`, `/berita`, `/acara`, detail berita/acara) memakai token
  `--landing-*` yang dikunci gelap di light & dark mode, sehingga toggle di
  navbar/footer publik tidak menghasilkan perubahan visual.
- `<meta name="theme-color">` di-hardcode `#2563eb` dan `Toaster` memakai
  `theme` (bisa `"system"`), tidak mengikuti tema aktif.

Perubahan:

- Toggle dan switch memakai `resolvedTheme`, sehingga selalu berbalik antara
  terang dan gelap dari kondisi awal apa pun (`system`, `light`, `dark`).
- Token landing dibuat adaptif: mode terang memakai palet kertas butter cream
  hangat dengan teks soft black, mode gelap tetap memakai palet soft black yang
  sudah ada. Token dekoratif (`--landing-cream`, `--landing-cream-soft`,
  `--landing-ink`, burgundy, wood, leaf) tetap untuk menjaga ilustrasi vektor.
- Ditambahkan token foreground adaptif `--landing-fg` dan
  `--landing-fg-soft`; `--landing-cream-muted`, `--landing-lamp-glow`,
  `--landing-leaf-light`, serta token permukaan (`--landing-bg`,
  `--landing-surface`, `--landing-border`) berubah mengikuti tema.
- Ditambahkan token tetap untuk kanvas ilustrasi gelap (`--landing-stage-bg`,
  `--landing-stage-surface`) dan aksen terang di dalamnya/atas burgundy
  (`--landing-lamp-bright`, `--landing-leaf-bright`).
- Seluruh komponen landing memakai `text-landing-fg` / `text-landing-fg-soft`
  untuk teks di atas permukaan; teks di atas tombol burgundy/badge gelap tetap
  memakai `text-landing-cream` agar kontras terjaga di kedua tema.
- Ilustrasi vektor disesuaikan: garis dekoratif di atas permukaan adaptif
  memakai `--landing-fg`, kanvas gelap memakai token stage/bright, dan
  `VectorLamp` memakai blend `multiply` di mode terang / `screen` di mode gelap.
- `useCssVarColors()` kini reaktif terhadap perubahan `data-theme`/class
  (MutationObserver), sehingga partikel `<canvas>` ikut berubah warna.
- `ThemeProvider` menyinkronkan `<meta name="theme-color">` dengan token
  permukaan aktif; `Toaster` memakai `resolvedTheme`.

## Database Model (Prisma)

Tidak ada perubahan schema.

## Server Actions

| Action | Path | Input | Output | Auth |
| ------ | ---- | ----- | ------ | ---- |
| —      | —    | —     | —      | —    |

Tidak ada server action baru. Preferensi tema disimpan `next-themes` di
`localStorage` melalui `ThemeProvider` yang sudah terpasang di `app/layout.tsx`.

## Client Components

| File | Isi |
| ---- | --- |
| `components/buttons.tsx` | `ThemeToggle` memakai `resolvedTheme`, ikon dan `aria-label` mengikuti tema aktif |
| `components/providers/theme-provider.tsx` | `ThemeColorSync` memperbarui `meta[name="theme-color"]` sesuai tema & route |
| `components/ui/sonner.tsx` | `Toaster` memakai `resolvedTheme` |
| `features/account/profile/tab-pengaturan.tsx` | Switch "Mode gelap" memakai `resolvedTheme` |
| `features/account/profile/tab-profil.tsx` | Switch "Mode gelap" memakai `resolvedTheme` |
| `hooks/use-css-var-colors.ts` | Membaca token landing dan reaktif terhadap perubahan tema |
| `components/sections/**` | Kelas teks/permukaan/ilustrasi landing diselaraskan ke token adaptif |
| `features/news/news-detail/**` | Prose dan kartu terkait memakai token landing adaptif |
| `features/events/acara/event-detail/**` | Prose, kartu terkait, action button, dan dialog memakai token landing adaptif |

## Routes

| URL | Akses | Layout |
| --- | ----- | ------ |
| Semua halaman publik & portal | sesuai role | Tema diterapkan pada `<html data-theme="...">` oleh `ThemeProvider` |

## Security

- Tidak ada data sensitif baru; preferensi tema hanya disimpan di browser.
- Perubahan hanya pada token CSS dan komponen UI; auth, server actions, dan
  gating konten tidak berubah.

## Design Tokens

Light mode landing (`:root`):

- `--landing-bg: #f5edd8`, `--landing-surface: #fbf6e8`,
  `--landing-border: rgba(24, 20, 19, 0.14)`
- `--landing-fg: #1c1815`, `--landing-fg-soft: #3a322b`,
  `--landing-cream-muted: rgba(28, 24, 21, 0.66)`
- `--landing-lamp-glow: #8a5a12`, `--landing-leaf-light: #4f6b45`
- Dekoratif tetap: `--landing-cream`, `--landing-cream-soft`, `--landing-ink`,
  `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`,
  `--landing-wood`, `--landing-leaf`
- Kanvas gelap & aksen tetap: `--landing-stage-bg: #131110`,
  `--landing-stage-surface: #1d1a18`, `--landing-lamp-bright: #ffd99a`,
  `--landing-leaf-bright: #7d9a6a`

Dark mode landing (`[data-theme="dark"], .dark`):

- `--landing-bg: #131110`, `--landing-surface: #1d1a18`,
  `--landing-border: rgba(243, 233, 198, 0.12)`
- `--landing-fg: #f3e9c6`, `--landing-fg-soft: #e5d8b0`,
  `--landing-cream-muted: rgba(243, 233, 198, 0.68)`
- `--landing-lamp-glow: #ffd99a`, `--landing-leaf-light: #7d9a6a`

Mapping Tailwind `@theme inline` ditambah `--color-landing-fg`,
`--color-landing-fg-soft`, `--color-landing-lamp-bright`, dan
`--color-landing-leaf-bright`. Tanpa hex/rgb hardcoded di komponen.

## Testing Checklist

- [x] Toggle di navbar publik, footer, dan profil mengganti terang/gelap pada klik pertama (termasuk dari mode sistem)
- [x] Pilihan tema tersimpan setelah reload dan antar halaman
- [x] Halaman `/`, `/berita`, `/acara`, detail berita/acara berubah palet di light & dark
- [x] Teks di atas tombol burgundy dan badge gelap tetap kontras di kedua tema
- [x] Ilustrasi vektor dan status dot tetap terbaca di light & dark
- [x] Area portal (login, dashboard, home, profile) memakai token portal adaptif; switch profil memakai `resolvedTheme`
- [x] Reduced motion tidak terpengaruh
- [x] `pnpm lint` dan `pnpm build` lolos
