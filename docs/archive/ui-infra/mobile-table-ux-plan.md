status: done

# Mobile Table UI/UX Improvement — Plan

## Overview

Memperbaiki pengalaman pengguna (UI/UX) pada seluruh tabel aktif di aplikasi PPI Bartin Web untuk layar smartphone (320px–430px) dan tablet, tanpa mengubah business logic, database, API, maupun tampilan desktop yang sudah baik.

Menerapkan 6 prinsip desain tabel mobile:
1. **Rank by Use, Not Position** — tampilkan informasi utama terlebih dahulu.
2. **Restructure It** — susun ulang struktur menjadi mobile row/card list di bawah breakpoint tabel, bukan mengecilkan tabel desktop.
3. **Two Lines Per Row** — maksimal dua baris informasi utama per item agar mudah dipindai.
4. **Label the Ambiguous** — beri label eksplisit pada setiap angka, tanggal, dan metrik.
5. **One Slot for the Amount** — posisi nominal/angka konsisten rata kanan dengan `font-mono tabular-nums`.
6. **The Table Owns the Breakpoint** — setiap tabel memiliki breakpoint responsif sendiri (`md:` atau `lg:`) agar tidak ada overflow atau elemen bertabrakan, sambil memastikan seluruh data sekunder tetap dapat diakses (*Hidden Isn't Deleted*).

## Database Model (Prisma)

Tidak ada perubahan schema Prisma. Fitur ini murni perbaikan UI/UX pada layer presentasi client.

## Server Actions

| Action | Path | Input | Output | Auth |
| ------ | ---- | ----- | ------ | ---- |
| — (tidak ada perubahan server action) | — | — | — | — |

## Client Components

### Komponen Reusable Baru
- `components/shared/responsive-table-card.tsx` — primitif ringan untuk tampilan mobile table list/card (`MobileTableList`, `MobileTableCard`, `MobileTableRow`, `MobileTableMetaGrid`, `MobileTableMetaItem`, `MobileTableAmount`), mendukung varian `default` dan `landing`.

### Komponen Tabel & Helper yang Dimodifikasi
- `features/dashboard/components/admin-column-toggle.tsx` — dukungan `className` agar hanya tampil pada breakpoint tabel desktop (`hidden lg:inline-flex`).
- `features/dashboard/components/admin-table-pagination.tsx` — responsivitas layout pagination di layar 320px–430px dengan target sentuh nyaman.
- `features/dashboard/components/admin-row-actions.tsx` — peningkatan ukuran target sentuh di mobile (`size-9 sm:size-8`).
- `features/finance/components/finance-data-table.tsx` — mobile card/row layout (`< lg`) 2 baris utama + slot nominal rata kanan + aksi Edit/Hapus mudah disentuh; klik item membuka `Dialog` detail transaksi lengkap; tabel desktop (`lg+`) tetap dipertahankan.
- `features/finance/components/finance-budget-table.tsx` — mobile card layout (`< md`) dengan header lembaga + progress bar dan grid 3 metrik berlabel (`Pagu`, `Realisasi`, `Sisa`) + ringkasan Total; tabel desktop (`md+`) tetap dipertahankan.
- `features/finance/components/finance-wajib-kas.tsx` — mobile card list (`< lg`) dengan ringkasan nama, progress bulan lunas, status badge, jumlah tunggakan, dan collapsible/expandable detail 12 bulan per kuartal; perbaikan lebar filter mobile; matriks desktop (`lg+`) tetap dipertahankan.
- `features/dashboard/components/admin-users-table.tsx` — mobile card list (`< lg`) dengan baris 1 (nama, email, status badge, aksi) & baris 2 (angkatan/fakultas, role selector berlabel); perbaikan toolbar filter mobile; tabel desktop (`lg+`) tetap dipertahankan.
- `features/dashboard/components/admin-events-table.tsx` — mobile card list (`< lg`) dengan baris 1 (judul, pembuat, kuota peserta, aksi) & baris 2 (tanggal acara, batas daftar, environment selector berlabel); perbaikan toolbar filter mobile; tabel desktop (`lg+`) tetap dipertahankan.
- `features/dashboard/components/admin-news-table.tsx` — mobile card list (`< lg`) dengan baris 1 (judul, kategori, aksi) & baris 2 (penulis, diperbarui, environment selector berlabel); perbaikan toolbar filter mobile; tabel desktop (`lg+`) tetap dipertahankan.
- `features/events/acara/avatars/table-participant.tsx` — perbaikan toolbar search + export responsif dan struktur baris list peserta yang rata kiri dan tidak terpotong di layar 320px.

## Routes

| URL | Akses | Layout |
| --- | ----- | ------ |
| `/home/finance` | student / member | HomeLayoutComponent |
| `/dashboard/finance` | admin / bendahara | DashboardLayout |
| `/dashboard/users` | admin | DashboardLayout |
| `/dashboard/events` | admin / pengurus | DashboardLayout |
| `/dashboard/news` | admin / pengurus | DashboardLayout |
| `/home/acara`, `/acara`, `/home` (dialog peserta) | public / student | HomeLayoutComponent / PublicLayout |

## Security

- Tidak ada perubahan auth check, role check, ownership check, maupun validasi server.
- Seluruh kontrol mutasi (`canWrite`, `isSelf`, `userCreatorId === userId`) tetap menggunakan kondisi existing yang sama di tampilan mobile maupun desktop.

## Design Tokens

Menggunakan token CSS variables proyek (tanpa hardcode hex/rgb):
- Default surface & border: `bg-card`, `bg-surface`, `bg-surface-hover`, `border-border`, `text-text-primary`, `text-text-secondary`, `text-text-disabled`, `text-primary`.
- Landing appearance (Finance `/home/finance`): `bg-landing-surface`, `bg-landing-bg`, `border-landing-border`, `text-landing-fg`, `text-landing-cream-muted`, `bg-landing-burgundy`.
- Status badges: `text-success`, `border-success/30`, `text-danger`, `border-danger/30`, `text-warning`, `text-info`.
- Typography: `font-sans` (Inter), `font-mono tabular-nums` (JetBrains Mono untuk angka/nominal/tanggal), `font-display` (Fraunces pada landing appearance).

## Testing Checklist

- [x] Happy path — semua 7 tabel disusun ulang dengan breakpoint responsif (`md:` / `lg:`) tanpa horizontal overflow di 320px–430px, tablet, maupun desktop
- [x] Interaksi — search, filter, pagination, sorting, detail dialog, expandable wajib kas, inline select (role/environment), edit/delete, dan export CSV dipertahankan utuh
- [x] Hidden Isn't Deleted — seluruh data sekunder tetap dapat diakses melalui detail dialog atau expandable section
- [x] Empty state — menggunakan `MobileTableEmpty` pada mobile dan baris empty state pada desktop
- [x] Accessibility — navigasi keyboard, `aria-label`, `aria-expanded`, `aria-controls`, dan touch target memadai
- [x] Verification — `pnpm lint`, `pnpm exec tsc --noEmit`, dan `pnpm build` lolos tanpa error
