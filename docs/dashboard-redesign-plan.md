# Admin Dashboard Redesign (`/dashboard`) — Plan

status: done

## Overview

Menyelaraskan shell admin (`/dashboard/layout.tsx` + sidebar) dan halaman overview `/dashboard` (serta `/dashboard/finance` melalui `appearance="landing"`) dengan palet adaptif Light/Dark `--landing-*` (Soft Black / Butter Cream / Burgundy), tekstur `.landing-grain`, tipografi Fraunces (`font-display`) untuk heading, `font-mono` untuk angka KPI & timestamp, serta kartu berbingkai `border-2 border-landing-border bg-landing-surface/75`.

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
