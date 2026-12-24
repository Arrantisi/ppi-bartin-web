# Admin Dashboard Redesign (`/dashboard`) — Plan

status: done

## Overview

Menyelaraskan shell admin (`/dashboard/layout.tsx` + sidebar) dan halaman overview `/dashboard` (serta `/dashboard/finance` melalui `appearance="landing"`) dengan palet adaptif Light/Dark `--landing-*` (Soft Black / Butter Cream / Burgundy), tekstur `.landing-grain`, tipografi Fraunces (`font-display`) untuk heading, `font-mono` untuk angka KPI & timestamp, serta kartu berbingkai `border border-landing-border bg-landing-surface/70`.

**Update 2026-12-21 — Perombakan Arsitektur Informasi & Visualisasi `/dashboard` (Editorial Command Center):**
Menggantikan dinding 12 kotak KPI seragam + 6 kotak antrean kosong + 5 daftar demografi bertumpuk menjadi 6 blok fokus yang jauh lebih terstruktur, interaktif, dan kaya konteks visual:
1. **Header + Pintasan Kreasi Primer:** Mengintegrasikan tombol `+ Buat Acara` & `+ Buat Berita` langsung di header sehingga kartu `AdminQuickActions` yang menduplikasi sidebar dihapus dari overview.
2. **4 Domain Pillar Cards (`AdminKpiGrid`):** Mengonsolidasikan 12 metrik lepas menjadi 4 pilar domain yang dapat diklik langsung (`Anggota`, `Kegiatan`, `Berita`, `Tiket Bantuan`), masing-masing dengan angka utama, meter progres proporsional, dan sub-metrik kontekstual.
3. **Interactive 14-Day SVG Pulse Chart (`AdminTrendChart`):** Grafik area/kurva SVG ganda dengan filter seri (`Semua`, `Anggota`, `Pendaftar`), garis panduan skala, dan panel detail interaktif saat kursor/fokus menyentuh tanggal.
4. **Smart Action Inbox (`AdminActionQueue`):** Menggabungkan 6 kategori antrean ke dalam satu panel Inbox terpadu yang hanya menonjolkan kategori aktif (`count > 0`) dengan chip filter, sementara kategori bersih (`0`) diringkas menjadi satu baris status aman di kaki panel (tidak ada lagi 6 kartu kosong).
5. **Tabbed Demographics Breakdown (`AdminDistributionChart`):** Mengubah 5 daftar bertumpuk menjadi panel bertab editorial underline (`Fakultas`, `Angkatan`, `Role`, `Gender`, `Tiket`) dengan bar proporsional berpersentase (`%`) dan sorotan segmen dominan.
6. **Event Capacity Radial Gauges (`AdminCapacityList`) + System Telemetry Strip (`AdminSystemStrip`):** Menampilkan okupansi acara dengan indikator cincin SVG (`radial progress`) dan menempatkan telemetri sistem (`Sesi aktif`, `Subscriber push`, `Akun diblokir`) sebagai strip ringkas di bagian bawah.

Perbaikan tambahan di layout: mengganti breadcrumb template `"Building Your Application"` menjadi `"Portal Admin"` yang mengarah ke `/dashboard`, dan mengganti wrapper `h-screen m-3` menjadi `flex-1 px-4 pt-2 pb-10 md:px-6`.

## Database Model (Prisma)

Tidak ada perubahan schema Prisma.

## Server Actions

| Action | Path | Input | Output | Auth |
| ------ | ---- | ----- | ------ | ---- |
| — | — | — | — | — |

Tidak ada server action baru.

## Client Components

| File | Perubahan |
| ---- | --------- |
| `app/(protected)/dashboard/layout.tsx` | Latar `.landing-grain bg-landing-bg text-landing-fg`, ambient radial lembut, header border `border-landing-border`, breadcrumb `Portal Admin`, wrapper konten `flex-1`. |
| `components/sidebar/app-sidebar.tsx` | Permukaan sidebar bertoken `--landing-surface` + `border-landing-border`, brand `PPI Bartın` memakai `font-display`. |
| `components/sidebar/nav-main.tsx` | Label grup `font-mono uppercase tracking-[0.14em]`, menu item aktif memakai aksen burgundy (`data-[active=true]:bg-landing-burgundy data-[active=true]:text-landing-cream`). |
| `features/dashboard/admin-dashboard-page.tsx` | Header editorial dengan eyebrow pill `Ringkasan · Admin`, judul Fraunces `Dashboard Admin`, dan kartu status pembaruan bertoken landing. |
| `features/dashboard/components/admin-kpi-grid.tsx` | 12 kartu KPI + 3 kartu strip sistem berbingkai `border-2 border-landing-border bg-landing-surface/75`, angka `font-mono`, chip ikon berbingkai. |
| `features/dashboard/components/admin-quick-actions.tsx` | Kartu akses cepat berbingkai landing + tombol pintasan `border-landing-border bg-landing-bg/70 hover:border-landing-fg/30`. |
| `features/dashboard/components/admin-action-queue.tsx` | 6 kartu antrean tindakan berbingkai landing, badge count mono, dan item tautan hover landing. |
| `features/dashboard/components/admin-trend-chart.tsx` | Grafik batang 14 hari berbingkai landing (batang `bg-landing-burgundy` & `bg-landing-lamp-glow`). |
| `features/dashboard/components/admin-distribution-chart.tsx` | Kartu komposisi anggota berbingkai landing + progress bar adaptif. |
| `features/dashboard/components/admin-capacity-list.tsx` | Kartu okupansi event berbingkai landing + progress bar `bg-landing-burgundy` / `bg-warning`. |
| `features/dashboard/components/admin-empty-state.tsx` | Empty state berbingkai `border-landing-border` + tombol pill landing. |
| `features/dashboard/components/admin-finance-page.tsx` | Mengaktifkan `appearance="landing"` pada `FinanceDashboard` untuk `/dashboard/finance`. |
| `features/dashboard/components/admin-users-table.tsx`, `admin-events-table.tsx`, `admin-news-table.tsx` | Update 2026-12-21: menyelaraskan toolbar filter, mobile cards (`appearance="landing"`), dan tabel desktop (`border` 1px, header mono, hover halus) dengan palet `--landing-*` bergaya *no-slop*. |
| `features/dashboard/components/admin-table-pagination.tsx`, `admin-column-toggle.tsx`, `admin-detail-dialog.tsx`, `admin-row-actions.tsx` | Update 2026-12-21: pagination pill burgundy, dropdown kolom & aksi, serta dialog detail bertoken `--landing-*`. |

## Routes

| URL | Akses | Layout |
| --- | ----- | ------ |
| /dashboard | ADMIN | DashboardLayout (SidebarProvider) |
| /dashboard/finance | ADMIN | DashboardLayout (SidebarProvider) |

## Security

- Tidak ada perubahan auth guard (`role !== "ADMIN" → redirect("/home")`).
- Tidak ada perubahan query data (`getAdminDashboardSnapshot`).

## Design Tokens

- `--landing-bg`, `--landing-surface`, `--landing-fg`, `--landing-fg-soft`, `--landing-cream-muted`, `--landing-border`, `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`, `--landing-cream`, `--landing-lamp-glow`, `--landing-leaf-light`.
- Semantik: `--success`, `--warning`, `--danger`, `--info`.
- Tanpa warna hex/rgb hardcoded.

## Testing Checklist

- [ ] Shell sidebar & header `/dashboard` tampil rapi di Light & Dark Mode
- [ ] Breadcrumb menampilkan `Portal Admin` (bukan "Building Your Application")
- [ ] Menu aktif di sidebar tersorot burgundy dengan kontras jelas
- [ ] Seluruh kartu overview (KPI grid, system strip, trend chart, quick actions, action queue, distribution chart, capacity list) tampil seragam
- [ ] `/dashboard/finance` tampil selaras dengan `appearance="landing"`
- [ ] Tidak ada warna hex/rgb hardcoded
- [ ] `pnpm lint` dan `pnpm build` lolos
