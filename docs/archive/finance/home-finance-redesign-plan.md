# Home Finance Redesign (`/home/finance`) — Plan

status: done

## Overview

Menyelaraskan tampilan halaman `/home/finance` dengan bahasa visual portal PPI Bartın terbaru (palet adaptif Light/Dark `--landing-*`: Soft Black / Butter Cream / Burgundy, tipografi display Fraunces, kartu berbingkai `border-2 border-landing-border`, tombol pill burgundy dengan lingkaran panah cream, serta ilustrasi vektor 2D beranimasi).

Karena `FinanceDashboard` juga dipakai di `/dashboard/finance` (yang belum masuk fase redesign dashboard), seluruh penyesuaian dikendalikan melalui prop opsional `appearance?: "default" | "landing"` (default `"default"` untuk `/dashboard/finance`, dan `"landing"` diaktifkan pada `features/finance/finance-page.tsx` untuk `/home/finance`). Dengan cara ini, `/dashboard/finance` tidak terdampak dan siap beralih ke `appearance="landing"` saat fase `/dashboard` dikerjakan.

## Database Model (Prisma)

Tidak ada perubahan schema Prisma. Seluruh data tetap bersumber dari endpoint `/api/finance` (Google Sheets bendahara / data pratinjau).

## Server Actions

| Action | Path | Input | Output | Auth |
| ------ | ---- | ----- | ------ | ---- |
| — | — | — | — | — |

Tidak ada server action baru. Mutasi tambah/edit/hapus transaksi (khusus role `BENDAHARA` / `ADMIN`) tetap memakai hooks existing di `hooks/use-finance.ts`.

## Client Components

| File | Perubahan |
| ---- | --------- |
| `features/finance/finance-page.tsx` | Mengaktifkan `appearance="landing"` pada `FinanceDashboard` untuk `/home/finance`. |
| `features/finance/components/finance-portal-vector.tsx` | Baru: ilustrasi vektor 2D beranimasi (buku kas terbuka, stempel transparan, batang ringkasan, dan koin/aksen mengambang) yang menghormati `useReducedMotion()` dan 100% memakai CSS variables `--landing-*`. |
| `features/finance/components/finance-dashboard.tsx` | Menambah prop `appearance?: "default" | "landing"`. Mode `"landing"`: header editorial dengan eyebrow pill, judul Fraunces, tombol `FinanceSheetLink` pill burgundy sejajar badge status, ilustrasi `FinancePortalVector` (tampil di `md:` ke atas agar mobile tetap ringkas), banner demo/error bergaya landing, dan bilah tab kapsul landing. |
| `features/finance/components/finance-report-section.tsx` | Prop `appearance?: "default" | "landing"`: nomor blok dalam badge pill mono + judul Fraunces + pembatas `border-landing-border`. |
| `features/finance/components/finance-metric-card.tsx` | Prop `appearance?: "default" | "landing"`: kartu `border-2 border-landing-border bg-landing-surface/75`, judul Fraunces, ikon berbingkai, angka `font-mono`. |
| `features/finance/components/finance-fund-cards.tsx` | Meneruskan `appearance` ke `FinanceMetricCard` dan menyesuaikan gaya legend marker. |
| `features/finance/components/finance-summary-cards.tsx` | Meneruskan `appearance` ke `FinanceMetricCard`. |
| `features/finance/components/finance-budget-table.tsx` | Prop `appearance?: "default" | "landing"`: kartu & tabel penyerapan anggaran bertoken landing + progress bar burgundy/lamp-glow. |
| `features/finance/components/finance-toolbar.tsx` | Prop `appearance?: "default" | "landing"`: input pencarian, select filter, tombol refresh, dan tombol tambah transaksi bergaya landing. |
| `features/finance/components/finance-data-table.tsx` | Prop `appearance?: "default" | "landing"`: tabel buku besar, pagination, dan dialog detail transaksi bertoken landing. |
| `features/finance/components/finance-columns.tsx` | Menerima `appearance` untuk menyesuaikan warna teks/token sel tabel. |
| `features/finance/components/finance-transaction-card.tsx` | Prop `appearance?: "default" | "landing"`: kartu detail transaksi bergaya landing. |
| `features/finance/components/finance-tokens.tsx` | Prop `appearance?: "default" | "landing"` pada badge arus kas, mata uang, token rekening, dan badge dokumen. |
| `features/finance/components/finance-empty-state.tsx` | Prop `appearance?: "default" | "landing"`: empty state berbingkai landing + CTA pill. |
| `features/finance/components/finance-wajib-kas.tsx` | Prop `appearance?: "default" | "landing"`: kartu ringkasan, filter, dan tabel kuartalan wajib kas bertoken landing. |
| `components/shared/finance-sheet-link.tsx` | Prop `appearance?: "default" | "landing"`: tombol pill burgundy dengan lingkaran panah butter cream. |
| `components/skeletons/finance-skeleton.tsx` | Prop `appearance?: "default" | "landing"`: skeleton loading dengan permukaan `--landing-surface` dan border `--landing-border`. |

## Routes

| URL | Akses | Layout |
| --- | ----- | ------ |
| /home/finance | student (protected) | HomeLayoutComponent |

## Security

- Tidak ada perubahan auth maupun API. `/home/finance` tetap berada di route group `(protected)` di dalam `HomeLayoutComponent`.
- Hak tulis (`canWrite`) tetap diverifikasi di server action / API dan hanya ditampilkan untuk role `BENDAHARA` atau `ADMIN` saat bukan mode demo.

## Design Tokens

- Permukaan & teks adaptif Light/Dark: `--landing-bg`, `--landing-surface`, `--landing-fg`, `--landing-fg-soft`, `--landing-cream-muted`, `--landing-border`.
- Aksen & stage ilustrasi: `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`, `--landing-cream`, `--landing-cream-soft`, `--landing-ink`, `--landing-lamp-glow`, `--landing-lamp-bright`, `--landing-leaf-light`, `--landing-wood`.
- Status semantik (outline, teks + ikon): `--success`, `--danger`, `--warning`.
- Tipografi: `font-display` (Fraunces) untuk heading & judul kartu/blok, `font-mono` (JetBrains Mono) untuk angka nominal, kode mata uang, tanggal, dan eyebrow.
- Tanpa warna hex/rgb hardcoded di komponen.

## Testing Checklist

- [ ] `/home/finance` tampil selaras dengan palet `--landing-*` di Light Mode dan Dark Mode
- [ ] Semua 4 tab (`Ringkasan`, `Anggaran`, `Buku Besar`, `Wajib Kas`) dan sinkronisasi URL hash (`#laporan-dasar`, `#penyerapan-anggaran`, `#buku-besar`, `#wajib-kas`) berfungsi normal
- [ ] Filter pencarian, kategori, arus kas, mata uang, pagination, dan dialog detail transaksi di tab Buku Besar berfungsi normal
- [ ] Filter nama, angkatan, dan status di tab Wajib Kas berfungsi normal
- [ ] Tombol `Lihat Laporan Keuangan` (Google Sheets) membuka tab baru dengan benar
- [ ] State loading (`FinanceSkeleton`), mode demo, error state, dan empty state tampil rapi
- [ ] Ilustrasi vektor 2D berhenti beranimasi saat `prefers-reduced-motion` aktif
- [ ] `/dashboard/finance` tetap memakai tampilan `default` tanpa regresi
- [ ] Tidak ada warna hex/rgb hardcoded
- [ ] `pnpm lint` dan `pnpm build` lolos
