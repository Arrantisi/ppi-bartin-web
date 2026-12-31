# Dokumentasi — PPI Bartin Web

Indeks dokumentasi arsitektur, panduan, dan plan fitur untuk proyek **PPI Bartin Web**.

---

## Struktur Folder

```
docs/
├── README.md                  # Indeks dokumentasi (file ini)
├── file-placement.md          # Aturan penempatan file & struktur proyek
├── performance-plan.md        # Referensi optimasi (Vercel React Best Practices)
├── plans/                     # Plan fitur aktif (draft, planned, ongoing)
└── archive/                   # Plan yang sudah selesai (status: done)
    ├── features/              # Fitur inti (admin, kalender, CS, acara, berita, pemilu)
    ├── finance/               # Dashboard & sistem keuangan DKE
    ├── landing/               # Landing page publik
    ├── redesign/              # Redesign portal /home, /dashboard, publik & auth
    └── ui-infra/              # Komponen UI, tema, font, loading, 404
```

### Konvensi Penempatan Plan

1. **Fitur baru / masih dikerjakan** → buat di `docs/plans/<nama-fitur>-plan.md` (gunakan `kebab-case`).
2. **Setelah selesai** → tandai `status: done` di bagian atas dan pindahkan ke subfolder yang sesuai di `docs/archive/<kategori>/`. Jangan hapus agar riwayat keputusan tetap terjaga.
3. **Referensi utama** (`file-placement.md`, `performance-plan.md`) tetap di root `docs/`.

---

## Referensi Utama

- [file-placement.md](./file-placement.md) — Aturan penempatan file, struktur direktori, dan pola arsitektur proyek.
- [performance-plan.md](./performance-plan.md) — Audit & panduan performa berbasis Vercel React Best Practices (`status: done`).

---

## Plan Aktif (`docs/plans/`)

| Dokumen | Status | Ringkasan |
| --- | --- | --- |
| [email-password-plan.md](./plans/email-password-plan.md) | `planned` | Autentikasi email & password selain Google OAuth |
| [gantt-plan.md](./plans/gantt-plan.md) | `draft` | Timeline kegiatan organisasi (Gantt chart) |
| [link-profil-plan.md](./plans/link-profil-plan.md) | `planned` | Halaman link profil publik anggota |
| [maintenance-plan.md](./plans/maintenance-plan.md) | `ongoing` (`p0-done`) | Audit kesehatan & maintenance berkala proyek |

---

## Arsip Plan Selesai (`docs/archive/`)

### Fitur Inti (`archive/features/`)

- [admin-dashboard-plan.md](./archive/features/admin-dashboard-plan.md) — Panel admin `/dashboard`
- [calendar-plan.md](./archive/features/calendar-plan.md) — Kalender kegiatan di tab profil
- [customer-service-plan.md](./archive/features/customer-service-plan.md) — Umpan balik & tiket CS
- [event-plan.md](./archive/features/event-plan.md) — Manajemen & tampilan acara
- [kabinet-plan.md](./archive/features/kabinet-plan.md) — Section tree kabinet di landing, daftar `/kabinet`, portofolio anggota & unduh PDF
- [news-plan.md](./archive/features/news-plan.md) — Manajemen & tampilan berita
- [pemilihan-ketua-plan.md](./archive/features/pemilihan-ketua-plan.md) — Sistem pemilihan ketua & QR voting
- [pemilihan-visibilitas-anggota-plan.md](./archive/features/pemilihan-visibilitas-anggota-plan.md) — Toggle admin untuk visibilitas modul pemilihan ke anggota & penahanan notifikasi

### Keuangan / DKE (`archive/finance/`)

- [finance-dashboard-plan.md](./archive/finance/finance-dashboard-plan.md) — Arsitektur awal dashboard keuangan
- [finance-dashboard-ui-backend-plan.md](./archive/finance/finance-dashboard-ui-backend-plan.md) — UI/UX & integrasi backend Google Sheets
- [finance-form-shadcn-plan.md](./archive/finance/finance-form-shadcn-plan.md) — Penyeragaman form transaksi ke shadcn
- [finance-kpi-from-ledger-plan.md](./archive/finance/finance-kpi-from-ledger-plan.md) — Perhitungan KPI dari Buku Besar
- [finance-ledger-card-view-plan.md](./archive/finance/finance-ledger-card-view-plan.md) — Detail kartu transaksi Buku Besar
- [finance-rekening-icon-plan.md](./archive/finance/finance-rekening-icon-plan.md) — Token & ikon kolom rekening
- [finance-tabs-plan.md](./archive/finance/finance-tabs-plan.md) — Layout 4 tab `/home/finance` & anchor `/dashboard/finance`
- [finance-wajib-kas-plan.md](./archive/finance/finance-wajib-kas-plan.md) — Parser & tampilan blok Wajib Kas
- [home-finance-redesign-plan.md](./archive/finance/home-finance-redesign-plan.md) — Redesign halaman `/home/finance`
- [home-finance-summary-plan.md](./archive/finance/home-finance-summary-plan.md) — Kartu ringkasan DKE di beranda `/home`

### Landing Page (`archive/landing/`)

- [landing-redesign-plan.md](./archive/landing/landing-redesign-plan.md) — Master plan redesign landing page
- [landing-navbar-plan.md](./archive/landing/landing-navbar-plan.md) — Redesign navbar landing
- [landing-hero-illustration-plan.md](./archive/landing/landing-hero-illustration-plan.md) — Hero & ilustrasi alur vektor 2D
- [landing-story-plan.md](./archive/landing/landing-story-plan.md) — Section cerita perjalanan mahasiswa
- [landing-features-plan.md](./archive/landing/landing-features-plan.md) — Smooth scroll & section fitur
- [landing-news-finance-plan.md](./archive/landing/landing-news-finance-plan.md) — Section berita, acara & keuangan
- [landing-closing-sections-plan.md](./archive/landing/landing-closing-sections-plan.md) — Section FAQ, kontak, CTA & footer

### Redesign Portal, Publik & Auth (`archive/redesign/`)

- [dashboard-redesign-plan.md](./archive/redesign/dashboard-redesign-plan.md) — Redesign panel `/dashboard`
- [home-redesign-plan.md](./archive/redesign/home-redesign-plan.md) — Redesign beranda `/home`
- [home-desktop-layout-plan.md](./archive/redesign/home-desktop-layout-plan.md) — Layout desktop `/home`
- [home-navigation-plan.md](./archive/redesign/home-navigation-plan.md) — Navigasi topbar & bottom nav `/home`
- [home-acara-berita-redesign-plan.md](./archive/redesign/home-acara-berita-redesign-plan.md) — Redesign `/home/acara` & `/home/berita`
- [home-pemilihan-cs-redesign-plan.md](./archive/redesign/home-pemilihan-cs-redesign-plan.md) — Redesign `/home/pemilihan` & CS
- [home-cs-list-kelola-pemilihan-plan.md](./archive/redesign/home-cs-list-kelola-pemilihan-plan.md) — Redesign list CS & kelola pemilihan
- [home-profile-redesign-plan.md](./archive/redesign/home-profile-redesign-plan.md) — Redesign `/home/profile` & update profil
- [public-acara-redesign-plan.md](./archive/redesign/public-acara-redesign-plan.md) — Redesign halaman publik `/acara`
- [public-berita-redesign-plan.md](./archive/redesign/public-berita-redesign-plan.md) — Redesign halaman publik `/berita`
- [kabinet-redesign-plan.md](./archive/redesign/kabinet-redesign-plan.md) — Redesign `/kabinet` (organigram interaktif, pencarian real-time & avatar vektor sesuai gender)
- [event-detail-redesign-plan.md](./archive/redesign/event-detail-redesign-plan.md) — Redesign detail acara
- [news-detail-redesign-plan.md](./archive/redesign/news-detail-redesign-plan.md) — Redesign detail berita
- [news-events-layout-plan.md](./archive/redesign/news-events-layout-plan.md) — Layout bersama berita & acara
- [news-event-search-pagination-plan.md](./archive/redesign/news-event-search-pagination-plan.md) — Pencarian & pagination berita/acara
- [login-redesign-plan.md](./archive/redesign/login-redesign-plan.md) — Redesign halaman login
- [register-profile-redesign-plan.md](./archive/redesign/register-profile-redesign-plan.md) — Redesign register & onboarding profil

### UI & Infrastruktur (`archive/ui-infra/`)

- [button-destructive-variant-plan.md](./archive/ui-infra/button-destructive-variant-plan.md) — Variant tombol destructive
- [dialog-redesign-plan.md](./archive/ui-infra/dialog-redesign-plan.md) — Redesign Dialog/AlertDialog editorial & penggantian seluruh dialog sistem browser
- [loading-vector-plan.md](./archive/ui-infra/loading-vector-plan.md) — Vektor animasi loading PPI Bartin
- [mobile-table-ux-plan.md](./archive/ui-infra/mobile-table-ux-plan.md) — UX tabel responsif mobile
- [nextjs-best-practices-plan.md](./archive/ui-infra/nextjs-best-practices-plan.md) — Error boundaries, SEO metadata routes (`robots.ts`/`sitemap.ts`), env & security headers
- [nextjs-server-only-suspense-plan.md](./archive/ui-infra/nextjs-server-only-suspense-plan.md) — Guard `server-only`, hardening auth `server/data/`, dan streaming `<Suspense>` `/dashboard`
- [not-found-page-plan.md](./archive/ui-infra/not-found-page-plan.md) — Halaman 404 & tombol kembali
- [pwa-ios-splash-screen-plan.md](./archive/ui-infra/pwa-ios-splash-screen-plan.md) — Splash screen iOS (`appleWebApp.startupImage`) & optimasi TTFB `ProtectedLayout`
- [self-hosted-fonts-plan.md](./archive/ui-infra/self-hosted-fonts-plan.md) — Konfigurasi font self-hosted
- [theme-mode-plan.md](./archive/ui-infra/theme-mode-plan.md) — Mode terang / gelap (dark/light mode)
