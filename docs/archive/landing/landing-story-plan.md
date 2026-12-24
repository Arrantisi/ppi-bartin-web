# Landing Story Section Redesign — Plan

status: done

## Overview

Mendesain ulang `StorySection` (`/#about`) pada landing page `/` agar selaras dengan palet dan bahasa visual **2D flat vector beranimasi** pada Hero & Navbar:

1. **Satu Layar Utuh (Full-Page Chapter, Tanpa Terpotong & Tanpa Section Tambahan):**
   - `StorySection` dikeluarkan dari pembungkus sempit `border-x` di `app/page.tsx` sehingga tampil full-bleed `w-full` dengan latar **Soft Black** (`--landing-bg`) + tekstur `.landing-grain` dan konten terpusat `max-w-5xl`.
   - Tinggi section dibuat tepat satu layar penuh di bawah navbar sticky (`min-h-[calc(100svh-3.5rem)] scroll-mt-14 flex items-center`), dengan anggaran tinggi konten internal `~440–470px` sehingga di layar laptop seluruh teks dan ilustrasi tampil utuh tanpa terpotong di bawah dan tanpa tambahan sub-section.
2. **Ilustrasi Vektor 2D Beranimasi — "Peta Perjalanan Mahasiswa di Bartın":**
   - Di kolom kanan terdapat ilustrasi vektor 2D flat orisinal yang menggambarkan perjalanan mahasiswa Indonesia dari pertama tiba hingga terhubung di komunitas PPI Bartın:
     - **Titik 01 (Tiba di Bartın):** Koper perantau + kompas vektor yang bergerak mencari arah.
     - **Titik 02 (Terhubung Komunitas):** Jembatan lengkung sungai Bartın + pin sapaan kakak tingkat.
     - **Titik 03 (Rumah Satu Pintu PPI):** Bangunan ruang komunitas beratap burgundy dengan jendela bercahaya hangat (`--landing-lamp-glow`) dan gelombang sinyal informasi di atapnya, ditemani siluet bukit, pohon pinus bergoyang, sungai beriak, dan bintang berkelip.
   - Penanda perjalanan beranimasi meluncur mengikuti jalur lengkung putus-putus antar ketiga titik secara otomatis (pause saat hover/focus) atau saat pengguna mengeklik tahapan cerita.

> Update 2026-12-20 — Mode terang/gelap: seluruh token landing kini adaptif terhadap tema aktif (lihat `docs/archive/ui-infra/theme-mode-plan.md` dan `design-guideline.md`). Permukaan, border, teks, serta ilustrasi memakai token adaptif; kanvas ilustrasi gelap tetap memakai token stage/bright agar kontras terjaga di kedua tema.
>
> Update 2026-12-23 — Redesign terbuka tanpa border kotak (selaras `KabinetSection`): pembungkus border luar, panggung gelap `bg-landing-ink`, dan kartu caption berborder di `BartinJourneyVector` dilepas sehingga ilustrasi peta perjalanan dan kontur bukit/sungai Bartın mengambang langsung di kanvas adaptif `--landing-bg` dengan keterangan tahap aktif terbuka (`AnimatePresence`) dan tab garis bawah di `StorySection`.

## Database Model (Prisma)

Tidak ada perubahan database.

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

- `components/sections/story-section.tsx` (Client Component — layout dua kolom satu layar penuh `id="about"`, narasi Fraunces + Inter, stepper 3 tahap perjalanan, dan ilustrasi vektor 2D)
- `components/sections/story-illustration/bartin-journey-vector.tsx` (Client Component — ilustrasi SVG vektor 2D beranimasi peta perjalanan mahasiswa di Bartın dengan 3 titik interaktif)

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/#about` | publik | `app/page.tsx` (`Navbar` + `Hero` + full-bleed `StorySection` + section lain + `Footer`) |

## Security

- Tidak ada data user, input form, atau pemanggilan server pada section ini.

## Design Tokens

Token CSS variables dari `app/globals.css`:
- `--landing-bg`, `--landing-ink`, `--landing-surface`, `--landing-border`
- `--landing-cream`, `--landing-cream-soft`, `--landing-cream-muted`
- `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`
- `--landing-wood`, `--landing-leaf`, `--landing-leaf-light`, `--landing-lamp-glow`
- `--font-fraunces` / `--font-display`
- `.landing-grain`

## Testing Checklist

- [ ] Happy path: klik "Tentang" di Navbar menggulir tepat ke `StorySection` satu layar penuh tanpa memotong bagian bawah ilustrasi maupun memunculkan section tambahan.
- [ ] Interaktivitas & animasi vektor 2D: penanda perjalanan berpindah mulus antar 3 titik saat diklik maupun saat auto-cycle; animasi bintang, pinus, kompas, sungai, dan sinyal atap berjalan halus.
- [ ] Reduced motion: seluruh animasi berulang dan auto-cycle berhenti saat `prefers-reduced-motion` aktif.
- [ ] Responsif mobile (390px) & desktop (1440px): tata letak dua kolom di desktop dan tersusun rapi satu kolom di mobile dengan proporsi SVG tajam.
- [x] Tidak ada warna hex/rgb hardcoded di komponen.
- [x] `pnpm lint` lolos tanpa error.
- [x] `pnpm build` lolos tanpa error.
