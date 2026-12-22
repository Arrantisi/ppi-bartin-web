# Home Profile Redesign (`/home/profile` & `/home/profile/update`) — Plan

status: done

## Overview

Menyelaraskan halaman profil anggota `/home/profile` (header profil, tab Profil, tab Kegiatan/Kalender, tab Pengaturan) serta `/home/profile/update` dengan bahasa visual portal PPI Bartın terbaru (palet adaptif Light/Dark `--landing-*`: Soft Black / Butter Cream / Burgundy, tipografi display Fraunces, kartu berbingkai `border-2 border-landing-border`, bilah tab kapsul burgundy, tombol pill, serta ilustrasi vektor 2D beranimasi pada layar desktop).

Sesuai preferensi tata letak mobile: ilustrasi vektor 2D pada header profil hanya ditampilkan di layar desktop (`lg:block`) agar tampilan mobile tetap ringkas dan langsung fokus ke informasi profil & tab.

## Database Model (Prisma)

Tidak ada perubahan schema Prisma. Data profil tetap diambil melalui `useProfileUser()` / `getProfileUser()`.

## Server Actions

| Action | Path | Input | Output | Auth |
| ------ | ---- | ----- | ------ | ---- |
| — | — | — | — | — |

Tidak ada server action baru. `updateProfile` dan `deleteAccount` tetap menggunakan implementasi existing.

## Client Components

| File | Perubahan |
| ---- | --------- |
| `features/account/profile/profile-portal-vector.tsx` | Baru: ilustrasi vektor 2D beranimasi kartu anggota PPI Bartın (butter cream, pita burgundy, bintang/aksen melayang) dengan `useReducedMotion()` dan 100% token `--landing-*`. |
| `features/account/profile/profile-page.tsx` | Menyelaraskan `ProfilePageSkeleton` dengan palet `--landing-*`. |
| `features/account/profile/header-band.tsx` | Header profil editorial: avatar bulat dengan ring `--landing-border`, eyebrow pill, nama Fraunces, handle & fakultas mono/muted, chip status landing, tombol `Edit profil` pill, serta `ProfilePortalVector` (`hidden lg:block`). |
| `features/account/profile/tabs-section.tsx` | Bilah tab kapsul `rounded-2xl border-2 border-landing-border bg-landing-surface/65` dengan tab aktif `bg-landing-burgundy text-landing-cream`. |
| `features/account/profile/tab-profil.tsx` | Kartu informasi akademik, kontak, pengaturan cepat, 3 stat card, dan riwayat kegiatan bertoken `--landing-*` + switch burgundy. |
| `features/account/profile/tab-kegiatan.tsx` | Menyelaraskan wadah kalender & daftar event dengan palet `--landing-*`. |
| `features/calendar/components/calendar-mini.tsx` | Menyelaraskan kalender mini dengan palet `--landing-*` (permukaan `bg-landing-surface/75`, tanggal terpilih `bg-landing-burgundy`, dot acara `bg-landing-lamp-glow`). |
| `features/calendar/components/split-event-list.tsx` | Menyelaraskan daftar event harian/agenda dan toggle pill dengan palet `--landing-*`. |
| `features/account/profile/tab-pengaturan.tsx` | Grup pengaturan (Akun, Preferensi, Lainnya, Sesi) berbingkai `border-2 border-landing-border bg-landing-surface/75` dengan ikon berbingkai dan switch burgundy. |
| `components/push-notification-switch.tsx` | Menambah prop opsional `appearance?: "default" | "landing"` agar selaras di tab Profil & Pengaturan. |
| `features/account/profile/profile-update-component.tsx` | Header editorial + kartu form & Danger Zone bertoken `--landing-*`. |

## Routes

| URL | Akses | Layout |
| --- | ----- | ------ |
| /home/profile | student (protected) | HomeLayoutComponent |
| /home/profile/update | student (protected) | HomeLayoutComponent |

## Security

- Tidak ada perubahan auth, role check (`useCurrentUserRole`), maupun validasi server action.
- Menu Panel Admin, Pesan Masuk, dan Kelola Pemilihan tetap hanya muncul sesuai role (`ADMIN`, `PENGURUS`, `KPU`).
- Konfirmasi penghapusan akun & proses sign-out dipertahankan persis.

## Design Tokens

- Permukaan & teks adaptif Light/Dark: `--landing-bg`, `--landing-surface`, `--landing-fg`, `--landing-fg-soft`, `--landing-cream-muted`, `--landing-border`.
- Aksen & ilustrasi: `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-cream`, `--landing-cream-soft`, `--landing-ink`, `--landing-lamp-glow`, `--landing-lamp-bright`, `--landing-leaf-light`.
- Semantik: `--success`, `--danger`, `--destructive`.
- Tipografi: `font-display` (Fraunces), `font-mono` (JetBrains Mono).
- Tanpa warna hex/rgb hardcoded.

## Testing Checklist

- [ ] `/home/profile` tampil selaras di Light Mode dan Dark Mode
- [ ] Header mobile ringkas tanpa vektor menumpuk; desktop menampilkan `ProfilePortalVector`
- [ ] Tab Profil, Kegiatan (Kalender + Harian/Agenda), dan Pengaturan berfungsi normal
- [ ] Toggle Mode Gelap & Notifikasi Push berfungsi normal
- [ ] Tautan role-based (Panel Admin, Pesan Masuk, Kelola Pemilihan) serta Logout berfungsi normal
- [ ] `/home/profile/update` form update profil & Danger Zone berfungsi normal
- [ ] Tidak ada warna hex/rgb hardcoded
- [ ] `pnpm lint` dan `pnpm build` lolos
