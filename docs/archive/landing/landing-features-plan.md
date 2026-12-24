# Landing Smooth Scroll & Features Section Vector Redesign — Plan

status: done

## Overview

Menambahkan dua peningkatan pengalaman pada landing page `/`:

1. **Smooth Scrolling Global yang Aksesibel:**
   - Menambahkan `scroll-behavior: smooth` pada `html` di dalam `@media (prefers-reduced-motion: no-preference)` di `app/globals.css` serta atribut `data-scroll-behavior="smooth"` pada elemen `<html>` di `app/layout.tsx` (sesuai standar Next.js 16), sehingga navigasi anchor (`/#about`, `/#features`, `/#finance`, `/#contact`) menggulir halus tanpa membebani main thread dan tetap menghormati preferensi aksesibilitas pengguna (`prefers-reduced-motion`) serta kompatibel dengan override Vaul drawer.
2. **Redesign `FeaturesSection` (`/#features`) dengan 4 Ilustrasi Vektor 2D Beranimasi:**
   - `FeaturesSection` dikeluarkan dari pembungkus sempit `border-x` di `app/page.tsx` agar tampil full-bleed satu layar utuh (`min-h-[calc(100svh-3.5rem)] scroll-mt-14 flex items-center`) dengan latar **Soft Black** (`--landing-bg`) + tekstur `.landing-grain`, tipografi **Fraunces**, serta palet **Butter Cream** & **Burgundy**.
   - Setiap kartu dari keempat fitur utama dilengkapi **jendela ilustrasi vektor 2D flat beranimasi** tersendiri:
     1. **Berita & Pengumuman:** Lembaran buletin butter cream dengan pita `RESMI` burgundy dan lencana bintang verifikasi yang berkelip.
     2. **Agenda & Pendaftaran:** Kalender sobek vektor dengan tanggal acara aktif dan tiket `✓ TERDAFTAR` yang meluncur masuk.
     3. **Notifikasi Langsung:** Lonceng vektor 2D yang berayun lembut memancarkan gelombang sinyal disertai kartu push-toast yang muncul halus.
     4. **Transparansi Keuangan:** Buku besar terbuka dengan grafik batang visual beranimasi dan kaca pembesar audit yang bergeser halus di atas baris catatan (tanpa angka keuangan palsu).
   - Kartu memiliki efek sorotan interaktif (bergilir otomatis secara tenang dan langsung menyorot kartu yang di-hover atau difokuskan).

> Update 2026-12-20 — Mode terang/gelap: seluruh token landing kini adaptif terhadap tema aktif (lihat `docs/archive/ui-infra/theme-mode-plan.md` dan `design-guideline.md`). Permukaan, border, teks, serta ilustrasi memakai token adaptif; kanvas ilustrasi gelap tetap memakai token stage/bright agar kontras terjaga di kedua tema.
>
> Update 2026-12-23 — Redesign terbuka tanpa border kotak (selaras `KabinetSection`): header fitur dipusatkan, 4 kartu fitur berborder dan jendela gelap `bg-landing-ink` dilepas sehingga keempat ilustrasi vektor 2D mengambang langsung di kanvas adaptif `--landing-bg` dengan garis penghubung putus-putus dan indikator aktif minimalis.

## Database Model (Prisma)

Tidak ada perubahan database.

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

- `components/sections/features-section.tsx` (Client Component — section full-bleed satu layar `id="features"`, header Fraunces, dan grid 4 kartu fitur interaktif)
- `components/sections/features-illustration/feature-vector-scenes.tsx` (Client Component — 4 ilustrasi SVG vektor 2D beranimasi untuk Berita, Agenda, Notifikasi, dan Keuangan)

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/#features` | publik | `app/page.tsx` (`Navbar` + `Hero` + `StorySection` + full-bleed `FeaturesSection` + section lain + `Footer`) |

## Security

- Tidak ada data user, input form, atau pemanggilan server pada section ini.
- Ilustrasi keuangan hanya menampilkan grafik batang visual dan garis baris buku besar tanpa nominal uang palsu.

## Design Tokens

Token CSS variables dari `app/globals.css`:
- `--landing-bg`, `--landing-ink`, `--landing-surface`, `--landing-border`
- `--landing-cream`, `--landing-cream-soft`, `--landing-cream-muted`
- `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`
- `--landing-leaf`, `--landing-leaf-light`, `--landing-lamp-glow`
- `--font-fraunces` / `--font-display`
- `.landing-grain`

## Testing Checklist

- [ ] Smooth scroll: klik anchor di Navbar (mis. `Tentang`, `Keuangan`, `Kontak`) menggulir halus saat `prefers-reduced-motion: no-preference`, dan instan bila reduced motion aktif.
- [ ] Happy path `FeaturesSection`: keempat kartu fitur tampil utuh satu layar di desktop tanpa terpotong, masing-masing dengan animasi vektor 2D yang tajam.
- [ ] Interaktivitas: hover atau fokus keyboard pada kartu fitur menyorot kartu tersebut dan menjeda rotasi sorotan otomatis.
- [ ] Reduced motion: seluruh animasi SVG berulang dan rotasi kartu berhenti saat `prefers-reduced-motion` aktif.
- [ ] Responsif: 1 kolom di mobile, 2 kolom di tablet (`sm`), dan 4 kolom sejajar di desktop (`lg`).
- [x] Tidak ada warna hex/rgb hardcoded di komponen.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
