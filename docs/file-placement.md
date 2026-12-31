# File Placement Rules

Aturan penempatan file berdasarkan struktur proyek yang sudah ada. Tujuan: konsistensi, predictability, dan tidak ada tumpang tindih antara shared code dan feature-specific code.

---

## Root Directories

```
app/              # Halaman dan routing (Next.js App Router)
components/       # Komponen UI shared — reusable, feature-agnostic
features/         # Logika dan UI per fitur
hooks/            # Shared custom React hooks
types/            # Shared TypeScript type definitions
utils/            # Shared pure utility functions
lib/              # Konfigurasi dan helper (auth, prisma, env, supabase, uploadthing)
server/           # Server-only logic (actions, data fetching, adapters)
prisma/           # Skema database
schemas/          # Zod validation schemas
public/           # Aset statis (manifest, service worker, ikon, logo, fonts/, pemilihan/, splash/)
docs/             # Dokumentasi: README.md (indeks), file-placement.md, performance-plan.md, plans/ (aktif), archive/ (done)
proxy.ts          # Next.js proxy: redirect guest dari /home/berita|acara ke route publik
design-guideline.md  # Token warna, tipografi, spacing, aturan komponen UI
__tests__/        # Unit test Vitest (finance-parser.ts, finance-dummy.ts)
.env.example      # Template environment variables (source of truth: lib/env/index.ts)
icons/            # Custom icon components (index.tsx + SVGs)
props/            # JSON mock data untuk form fields
```

---

## `app/` — Routing Only

- Hanya berisi page files (`page.tsx`, `layout.tsx`, `loading.tsx`)
- Group routes dengan `(public)/`, `(protected)/`
- **Tidak boleh** ada logika bisnis di sini — impor dari `features/` atau `components/`

```
app/
├── (public)/
│   ├── acara/
│   ├── berita/
│   ├── login/
│   └── not-found.tsx          # 404 konten-saja di dalam layout publik
├── kabinet/                   # Halaman publik murni (Navbar + Footer, tidak berubah ke HomeLayout saat login): /kabinet & /kabinet/[slug]
├── not-found.tsx              # 404 global: navbar + footer + konten
├── error.tsx                  # Error boundary route (memakai ErrorContent)
├── global-error.tsx           # Root error boundary mandiri (<html> + <body>)
├── robots.ts                  # Metadata route /robots.txt
├── sitemap.ts                 # Metadata route /sitemap.xml (ISR 3600s, safeDb)
├── (protected)/
│   ├── dashboard/               # Panel ADMIN (role gate di layout)
│   │   ├── layout.tsx
│   │   ├── page.tsx             # Overview/KPI
│   │   ├── loading.tsx
│   │   ├── users/               # Kelola user: role, ban, hapus
│   │   ├── events/              # Kelola acara: environment, export, hapus
│   │   ├── acara/create/        # Buat acara tanpa keluar ke /home
│   │   ├── news/                # Kelola berita: publish, hapus
│   │   ├── berita/create/       # Buat berita tanpa keluar ke /home
│   │   ├── tickets/             # Pesan masuk + [id]
│   │   ├── finance/             # Ringkasan keuangan
│   │   └── settings/
│   └── home/
│       ├── customer-service/        # Bantuan (CS form sederhana, tanpa upload)
│       ├── acara/
│       ├── berita/
│       ├── finance/                 # Dashboard keuangan (client query + CRUD)
│       └── profile/
│           └── customer-service/    # CS form (dengan upload) + admin list/detail
│               └── list/
│                   └── [id]/
├── api/
│   ├── auth/
│   ├── export/participants/
│   ├── finance/                     # GET snapshot keuangan (JSON)
│   ├── subscribe/
│   └── uploadthing/
├── globals.css
├── layout.tsx
└── page.tsx
```

---

## `proxy.ts` — Request-Level Redirect

File root Next.js 16 (pengganti konvensi `middleware.ts`). Hanya untuk routing
ringan yang harus berjalan sebelum layout, misalnya mengalihkan guest dari URL
portal `/home/berita|acara` ke URL publik `/berita|acara` supaya link yang
dibagikan user login tetap bisa dibuka tanpa login.

- Ekspor fungsi bernama `proxy` (atau default) + `config.matcher`.
- Jangan taruh logika bisnis/DB di sini — untuk pengecekan session pakai
  `getSessionCookie` dari `better-auth/cookies` (optimistic check), bukan query DB.
- Form `create`/`update` dan halaman portal lain tidak boleh terkena redirect ini.

---

## `components/` — Shared UI Primitives

Hanya komponen yang bisa dipakai ulang lintas fitur. Jangan taruh komponen spesifik-fitur di sini.

```
components/
├── ui/               # Atomic: button, input, dialog, alert-dialog, select, card, badge, table, sidebar, collapsible, dll.
├── layout/           # Layout wrappers: home-layout, responsive-page-container, content-form-shell (shell form 2 kolom, appearance="default" | "landing")
├── shared/           # Cross-cutting: share-popover, delete-dialog, nav-main-event, finance-sheet-link, responsive-table-card (primitif mobile card list untuk tabel responsif default & landing), content-search (+ empty vektor 2D), content-pagination, content-page-header (header editorial + slot ilustrasi vektor 2D), news-editorial (hero + sidebar + grid daftar berita bertoken --landing-*), not-found-content (+ not-found-vector ilustrasi peta & kompas 2D beranimasi), error-content (panel error boundary reusable)
├── cards/            # Reusable cards: card-event (tile tanggal vektor 2D + EventActionButton), card-news (bertoken --landing-*)
├── field/            # Form fields: event-form, calendar-event-form, news-form, create-bantuan (Bantuan/CS form sederhana tanpa upload)
├── providers/        # React context: realtime, tanstack-query, theme
├── sections/         # Landing & public shell: navbar, hero (+ hero-copy, hero-illustration/), story (+ story-illustration/), features (+ features-illustration/), news-events (+ news-events-illustration/), finance (+ finance-illustration/), faq (+ faq-illustration/), contact (+ contact-illustration/), cta (+ cta-illustration/), public-news-illustration/, news-detail-illustration/, public-events-illustration/, event-detail-illustration/, footer
├── efferd/           # Helper visual from Efferd registry: decor-icon
├── skeletons/        # Loading skeletons (finance, admin-* per halaman /dashboard)
├── sidebar/          # App sidebar: nav-main (submenu collapsible), nav-user, app-sidebar
├── dashboard/        # Dashboard: data-table, columns
├── dates/            # Date picker: date-picker-future, date-time-picker (tanggal + jam)
├── animate-ui/       # Animated: dialog, alert-dialog, tooltip
└── kokonutui/        # Third-party patterns
```

### Landing page (`app/page.tsx`)

Landing page disusun dari section terpisah full-bleed di
`components/sections/` yang dirender langsung di `app/page.tsx` tanpa frame
`max-w-5xl border-x`. Section memakai helper visual Efferd dari
`components/efferd/` (mis. `DecorIcon`), bukan copy block remote langsung.

| File | Isi |
| --- | --- |
| `sections/navbar.tsx` | Header sticky publik berpalet `--landing-*`: emblem + wordmark Fraunces, kapsul nav tengah, theme toggle, pill CTA burgundy, menu mobile Motion |
| `sections/hero.tsx` | Hero full-bleed dengan lampu vektor 2D, teks tengah Fraunces, dan ilustrasi alur produk 2D beranimasi (`.landing-grain`, `HeroStage`) |
| `sections/hero-copy.tsx` | Judul Fraunces editorial, deskripsi, dan CTA hero dengan animasi entrance Motion |
| `sections/hero-illustration/` | Komponen hero vektor 2D beranimasi berbasis Motion (`hero-stage.tsx`, `vector-lamp.tsx`, `product-flow-illustration.tsx`, `dust-particles.tsx`) |
| `sections/story-section.tsx` | Section cerita satu layar penuh (`/#about`) berpalet `--landing-*` dengan judul Fraunces, stepper 3 tahap, dan peta vektor 2D |
| `sections/story-illustration/` | Ilustrasi SVG vektor 2D beranimasi perjalanan mahasiswa di Bartın (`bartin-journey-vector.tsx`) |
| `sections/features-section.tsx` | Section fitur satu layar penuh (`/#features`) berpalet `--landing-*` dengan 4 kartu fitur interaktif |
| `sections/features-illustration/` | 4 ilustrasi SVG vektor 2D beranimasi per fitur (`feature-vector-scenes.tsx`) |
| `sections/news-events-section.tsx` | Server Component fetch berita & agenda publik lalu merender `NewsEventsClient` |
| `sections/news-events-illustration/` | Papan berita & agenda berpalet `--landing-*` dengan tile tanggal vektor 2D & ilustrasi empty state beranimasi (`news-events-client.tsx`) |
| `sections/finance-section.tsx` | Section transparansi keuangan satu layar penuh (`/#finance`) berpalet `--landing-*` + tautan Google Sheets |
| `sections/finance-illustration/` | Diorama vektor 2D beranimasi buku besar ke spreadsheet terbuka (`finance-ledger-vector.tsx`) |
| `sections/kabinet-section.tsx` | Section kabinet satu layar penuh (`/#kabinet`, sebelum `FaqSection`) berpalet `--landing-*` + CTA `/kabinet` |
| `sections/kabinet-illustration/` | Pohon vektor 2D beranimasi 10 lini kabinet (Presidium & 9 departemen) terhubung ke pusat PPI Bartın (`kabinet-tree-vector.tsx`, `kabinet-section-client.tsx`) |
| `sections/faq-section.tsx` | FAQ full-bleed (`/#faq`) berpalet `--landing-*` + `.landing-grain`, judul Fraunces, dan accordion Base UI bergaya landing |
| `sections/faq-illustration/` | Ilustrasi vektor 2D beranimasi kartu panduan & tanda tanya (`faq-guide-vector.tsx`) |
| `sections/contact-section.tsx` | Kontak full-bleed (`/#contact`) berpalet `--landing-*` + `.landing-grain`, judul Fraunces, 3 kanal nyata (Instagram, Bantuan Portal, Ikut Kegiatan) |
| `sections/contact-illustration/` | Aksen vektor 2D beranimasi amplop, pesawat kertas, dan jalur putus-putus (`contact-postcard-vector.tsx`) |
| `sections/cta-section.tsx` | CTA full-bleed berpalet `--landing-*` + `.landing-grain` dengan bingkai `DecorIcon` di 4 sudut, tombol pill burgundy `Masuk ke Portal` + `Lihat Berita` |
| `sections/cta-illustration/` | Aksen vektor 2D beranimasi gerbang portal & panah masuk (`cta-portal-vector.tsx`) |
| `sections/footer.tsx` | Footer publik full-bleed berpalet `--landing-*` + `.landing-grain`: wordmark Fraunces, link Layanan & Organisasi, pill Instagram `@ppibartin`, `ThemeToggle` |

> Navbar dan footer dipakai `app/(public)/layout.tsx` (tamu `/berita`, `/acara`, `/login`)
> serta `app/kabinet/layout.tsx` (`/kabinet` dan `/kabinet/[slug]` selalu memakai layout publik,
> baik saat login maupun tamu). Navbar bersifat sticky (bukan fixed), jadi layout tidak menambahkan padding atas.

### Halaman publik `/berita`

Halaman publik `/berita` memakai palet landing full-bleed; komponennya diletakkan di
`components/sections/public-news-illustration/` agar tidak memengaruhi
`components/shared/news-editorial.tsx` yang dipakai `/home/berita`.

| File | Isi |
| --- | --- |
| `sections/public-news-illustration/public-news-editorial.tsx` | Editorial berita publik bergaya landing: hero article, sidebar "Terbaru", grid kartu, entrance Motion |
| `sections/public-news-illustration/news-bulletin-vector.tsx` | Aksen vektor 2D beranimasi lembar buletin & jalur putus-putus untuk header `/berita` |
| `sections/public-news-illustration/news-empty-vector.tsx` | Ilustrasi vektor 2D beranimasi papan buletin kosong + CTA `/acara` |

### Halaman detail berita `/berita/[slug]` & `/home/berita/[slug]`

Halaman detail berita memakai palet landing full-bleed dan komponen bersama
`features/news/news-detail/`. Ilustrasi state kosong diletakkan di
`components/sections/news-detail-illustration/`; `SharePopover` menerima prop
styling opsional agar halaman acara tidak berubah.

| File | Isi |
| --- | --- |
| `sections/news-detail-illustration/news-missing-vector.tsx` | Ilustrasi vektor 2D beranimasi lembar berita kosong untuk state "Berita tidak ditemukan" |
| `features/news/news-detail/index.tsx` | Detail berita bergaya landing: breadcrumb, judul Fraunces, byline + share/opsi, hero gambar, prose bertoken landing, CTA publik, state loading/tidak ditemukan |
| `features/news/news-detail/related-news.tsx` | 3 kartu berita terkait bergaya landing dengan entrance Motion |

### Halaman publik `/acara`

Halaman publik `/acara` memakai palet landing full-bleed; komponennya diletakkan di
`components/sections/public-events-illustration/` agar tidak memengaruhi
`components/cards/card-event.tsx` dan `DataKosong` yang dipakai `/home/acara`,
dashboard, dan beranda.

| File | Isi |
| --- | --- |
| `sections/public-events-illustration/public-events-editorial.tsx` | Editorial acara publik bergaya landing: hero acara, sidebar "Agenda lain", grid kartu, status deadline, entrance Motion |
| `sections/public-events-illustration/events-calendar-vector.tsx` | Aksen vektor 2D beranimasi kalender & pin lokasi untuk header `/acara` |
| `sections/public-events-illustration/events-empty-vector.tsx` | Ilustrasi vektor 2D beranimasi kalender meja kosong + satu CTA `/login` |

### Halaman detail acara `/acara/[eventSlug]` & `/home/acara/[eventSlug]`

Halaman detail acara memakai palet landing full-bleed dan komponen bersama
`features/events/acara/event-detail/`. Ilustrasi state kosong diletakkan di
`components/sections/event-detail-illustration/`.

| File | Isi |
| --- | --- |
| `sections/event-detail-illustration/event-missing-vector.tsx` | Ilustrasi vektor 2D beranimasi kalender kosong untuk state "Acara tidak ditemukan" |
| `features/events/acara/event-detail/index.tsx` | Detail acara bergaya landing: breadcrumb, judul Fraunces, status deadline, byline + share/opsi, hero gambar + tombol perbesar, fact strip, peserta, prose bertoken landing, CTA pendaftaran/publik, state loading/tidak ditemukan |
| `features/events/acara/event-detail/related-events.tsx` | 3 kartu acara terkait bergaya landing dengan entrance Motion |
| `features/events/acara/action-button-event.tsx` | Tombol daftar/batal/status dengan prop opsional `appearance="landing"` |
| `features/events/acara/avatars/avatar-participant.tsx` | Stack avatar peserta dengan prop opsional kelas landing |

---

## `features/` — Feature Code

Setiap fitur adalah sub-direktori. Komponen spesifik-fitur taruh di `features/<feature>/components/`.

**Aturan:**
- `features/<feature>/components/` — semua komponen (.tsx)
- **Tidak boleh** ada `hooks/`, `types/`, `utils/` di dalam feature
- Hooks → taruh di root `hooks/`
- Types → taruh di root `types/`
- Utils → taruh di root `utils/`
- Barrel export (`index.ts` / `components.ts`) — opsional, hanya kalau ada komponen yang dipakai fitur lain. Kalau cuma dipakai di dalam feature sendiri, nggak perlu.

```
features/
├── calendar/
│   └── components/         # calendar-view, calendar-mini, event-list, event-dialog, dll.
├── account/
│   ├── auth/               # login-page (full-bleed landing palette + DecorIcon), login-portal-vector (ilustrasi vektor 2D gerbang portal)
│   ├── profile/            # header-band (+ profile-portal-vector.tsx), tabs-section, tab-profil, tab-kegiatan, tab-pengaturan, profile-update-component
│   └── registering/        # onboarding-shell (header 3-step + DecorIcon + split/wide), register-profile-vector (ilustrasi vektor 2D pencocokan kartu öğrenci), 01, 02, 03 step pages
├── events/
│   ├── acara/              # header (EventsCalendarVector), content (search + CardEvent + pagination), create, update
│   │   └── event-detail/
│   │       └── related-events.tsx   # 3 kartu acara terkait di bawah artikel
│   ├── components.ts       # barrel export
│   └── events-page.tsx
├── news/
│   ├── header.tsx          # HeaderBerita (NewsBulletinVector)
│   ├── berita-catagory.tsx # Search, kapsul tab kategori, NewsEditorial / FrameNews, pagination
│   ├── create/
│   ├── update/
│   ├── news-detail/
│   │   └── related-news.tsx      # 3 kartu berita terkait di bawah artikel
│   ├── components.ts
│   └── news-page.tsx
├── customer-service/         # CS form + admin list/detail
│   ├── components/
│   │   ├── customer-service-form.tsx
│   │   ├── admin-ticket-list.tsx
│   │   └── admin-ticket-detail.tsx
│   ├── customer-service-page.tsx
│   ├── admin-list-page.tsx
│   ├── admin-detail-page.tsx
│   └── index.ts
├── finance/                  # Dashboard keuangan
│   ├── components/
│   │   ├── finance-dashboard.tsx       # Orkestrasi query; navigation="tabs" (home) | "sections" (dashboard); appearance="default" | "landing"
│   │   ├── finance-portal-vector.tsx   # Ilustrasi vektor 2D beranimasi header /home/finance (palet --landing-*)
│   │   ├── finance-report-section.tsx   # Pembagi blok A/B/C/D + anchor untuk submenu sidebar
│   │   ├── finance-metric-card.tsx     # Kartu satu metrik dengan pasangan nilai IDR + TRY
│   │   ├── finance-fund-cards.tsx      # Blok A: saldo dana lembaga/darurat/abadi + legenda
│   │   ├── finance-summary-cards.tsx   # Blok A: pendapatan/pengeluaran/total saldo
│   │   ├── finance-budget-table.tsx    # Blok B: penyerapan anggaran per lembaga
│   │   ├── finance-wajib-kas.tsx       # Blok D: rekap + tabel status kas anggota (filter)
│   │   ├── finance-toolbar.tsx         # Search + filter + tombol Tambah
│   │   ├── finance-data-table.tsx      # Tabel + klik baris → dialog detail + urutan terbaru + pagination
│   │   ├── finance-columns.tsx         # Definisi kolom TanStack Table
│   │   ├── finance-transaction-card.tsx# Kartu detail transaksi di dalam dialog
│   │   ├── finance-tokens.tsx          # Badge arus/MU, token rekening, badge dokumen
│   │   ├── finance-transaction-form.tsx# Form tambah/edit (shadcn Field + a11y + footer sticky)
│   │   ├── finance-date-picker.tsx     # Tanggal ISO via shadcn Calendar + Popover (next/dynamic)
│   │   ├── finance-action-dialog.tsx   # Dialog tambah/edit
│   │   ├── finance-delete-dialog.tsx   # Konfirmasi hapus nilai baris
│   │   └── finance-empty-state.tsx     # Empty state + CTA
│   └── finance-page.tsx               # Wrapper HomeLayoutComponent
├── home/
│   ├── events/                 # acara-mendatang & render-event (carousel kartu kegiatan bergaya landing)
│   ├── news/                   # berita-terbaru & render-news (daftar berita terbaru bergaya landing)
│   ├── header.tsx              # Hero sapaan anggota berbingkai DecorIcon + CTA pill burgundy
│   ├── home-lounge-vector.tsx  # Ilustrasi vektor 2D beranimasi meja anggota & papan info PPI Bartın
│   ├── home-empty-vector.tsx   # Ilustrasi vektor 2D beranimasi empty state kegiatan & berita di /home
│   ├── content.tsx             # Grid 12 kolom + Suspense untuk ringkasan keuangan
│   ├── finance-shortcut.tsx    # Server async: getFinanceSnapshot + fallback netral
│   ├── finance-summary.tsx     # Ringkasan DKE server-only (4 kartu, tanpa daftar transaksi)
│   ├── finance-info-hint.tsx   # Client: tooltip tanda tanya untuk penjelasan tiap kartu
│   └── home-page.tsx
├── uploads/
│   ├── upload-candidate-asset.tsx   # Drag-drop foto calon + proposal PDF (UploadThing)
│   ├── upload-event-news.tsx        # Drag-drop foto berita/acara
│   ├── upload-photo-profile.tsx     # Ganti foto profil
│   └── index.ts
├── dashboard/
│   ├── admin-dashboard-page.tsx     # Server component: role gate + agregasi snapshot
│   ├── settings-page.tsx            # Halaman pengaturan admin (grid 12 kolom: pemilihan, tema, notifikasi, bantuan)
│   └── components/
│       ├── election-visibility-card.tsx     # Switch ADMIN on/off modul pemilihan + daftar dampak
│       ├── settings-theme-card.tsx          # Pemilih tema Terang/Gelap/Sistem (segmen)
│       ├── settings-notification-card.tsx   # Status & switch notifikasi push perangkat
│       ├── settings-help-card.tsx           # Tautan bantuan @ppibartin + catatan akses ADMIN
│       ├── admin-kpi-grid.tsx       # KPI cards + status sistem
│       ├── admin-action-queue.tsx   # Antrean tiket/user/event/berita/ban
│       ├── admin-trend-chart.tsx    # Grafik batang 14 hari (CSS)
│       ├── admin-distribution-chart.tsx
│       ├── admin-capacity-list.tsx
│       ├── admin-quick-actions.tsx
│       ├── admin-empty-state.tsx
│       ├── admin-management-shell.tsx # Header halaman manajemen
│       ├── admin-confirm-delete.tsx   # Dialog konfirmasi destruktif (mode controlled dari dropdown)
│       ├── admin-row-actions.tsx      # Satu tombol "…" untuk detail/aksi tambahan/hapus
│       ├── admin-table-pagination.tsx # Navigasi halaman: prev/next + nomor + ellipsis
│       ├── admin-column-toggle.tsx    # Customize Column (show/hide kolom data)
│       ├── admin-detail-dialog.tsx    # Kartu detail generik + section/stats/field + tombol muat ulang
│       ├── admin-users-table.tsx      # Role/ban/hapus + filter/pagination 10 baris + kolom + detail
│       ├── admin-events-table.tsx     # Environment/export/hapus + pagination + kolom + detail
│       ├── admin-news-table.tsx       # Publish/hapus + pagination + kolom + detail
│       ├── admin-tickets-page.tsx     # Wrapper CS admin (basePath /dashboard)
│       └── admin-finance-page.tsx     # Wrapper finance (tanpa HomeLayout)
├── notifications/
├── kabinet/                  # Organigram kabinet publik (/kabinet) & portofolio anggota (/kabinet/[slug])
│   └── components/           # kabinet-header-vector, kabinet-organigram, kabinet-organigram-cables, kabinet-member-card, member-gender-avatar, kabinet-member-button, member-portfolio-page, member-portfolio-pdf-button, member-missing-vector
└── realtime/
```

---

## `hooks/` — Shared Custom Hooks

Semua custom React hooks yang dipakai lintas fitur atau dalam satu fitur tapi perlu di-share.

- Nama file: `use-<nama>.ts` / `use-<nama>.tsx`
- Contoh: `use-calendar.ts`, `use-events.ts`, `use-news.ts`, `use-users.ts`, `use-mobile.ts`

```
hooks/
├── use-admin-dashboard.ts   # Mutasi + query detail admin, toast fieldErrors
├── use-calendar.ts
├── use-events.ts
├── use-finance.ts           # Phase 4: polling + mutate transaksi keuangan
├── use-news.ts
├── use-users.ts
├── use-customer-service.ts
├── use-mobile.ts
├── use-scroll.ts            # Hysteresis scroll state untuk header sticky
├── use-css-var-colors.ts    # Membaca token CSS `--landing-*` (reaktif terhadap perubahan tema) untuk canvas partikel debu hero
├── use-client-list.ts        # Filter + pagination client-side (search + halaman daftar berita/acara)
├── use-construct-url.ts
├── use-mounted.ts            # Guard hydration (`useSyncExternalStore`) untuk komponen yang bergantung tema/browser
├── use-push-notifications.ts
├── use-pwa-install-tour.ts
└── ...
```

---

## `types/` — Shared Type Definitions

Semua type/interface yang dipakai lintas fitur.

- `types/index.ts` — types general proyek (Tparticipants, TupdateEventProps, TCatagory, dll.)
- `types/<domain>.ts` — types per domain (misal `types/calendar.ts` untuk CalendarEvent, Category)

```
types/
├── index.ts          # Tparticipants, TupdateEventProps, TCatagory, TServerPrompt, dll.
├── admin-dashboard.ts # Snapshot KPI, TAdminTablePage<T>, baris & detail admin
├── calendar.ts       # CalendarEvent, Category, ViewType, DialogState
├── finance.ts        # TFinanceTransaction, TFinanceTotals, TFinanceDashboardReport, TWajibKasReport, TFinanceSnapshot
└── kabinet.ts        # TKabinetDivision, TKabinetMember, TKabinetEducation, TKabinetExperience, TKabinetSocial, TKabinetMemberDetail, TKabinetSummary
```

---

## `utils/` — Shared Pure Functions

Fungsi utility murni (tanpa side effect, tanpa React) yang dipakai lintas fitur.

```
utils/
├── admin-dashboard.ts      # toPercent, buildDailyTrend, formatDateFull, firstSearchParam, parseAdminPage (pure)
├── calendar-utils.ts       # date-fns helpers untuk calendar
├── date-format.ts          # Format tanggal umum
├── finance-parser.ts       # Parser tanggal/nominal/link, ringkasan DASHBOARD, WAJIB KAS, total BUKU BESAR KEUANGAN
├── slug.ts                 # Slug generation
├── image-url.ts            # URL image helpers
├── copy-link.ts            # Share/clipboard helpers + toPublicContentPath (normalkan /home/berita|acara)
├── get-twowords.ts         # Text helpers
├── meta-description.ts     # HTML rich-text -> meta/OG description (`stripHtml`, `toMetaDescription`)
├── news-category.ts        # getNewsCategoryTone + kelas warna token untuk label kategori berita
├── election-qr.ts          # Pure format/parse & window check token QR dinamis pemilu
├── election-sheet-parser.ts # Parser URL/ID & matcher baris Google Sheet pemilih ke akun user
├── pemilihan-ketua.ts      # Pure functions & label/helper pemilihan ketua
├── rich-text.ts            # Pure helpers HTML rich-text (`looksLikeHtml`, `isRichTextEmpty`, `toRichTextHtml`)
├── sanitize-rich-text.ts   # Sanitasi HTML rich-text basic memakai DOMPurify
├── kabinet.ts              # Pure helpers kabinet (`getMemberInitials`, `formatPortfolioFilename`, `isSafeHttpsUrl`, `normalizePdfText`, `normalizeSearchText`, `getAvatarVariantIndex`, `isLeadershipRole`, `filterKabinetMembers`)
└── kabinet-pdf.ts          # Generator PDF A4 portofolio anggota berbasis `jspdf` (di-load lazy)
```

### `meta-description.ts`

Untuk `generateMetadata` halaman yang isinya rich-text Tiptap (acara, berita).

Jangan menulis helper ini inline di dalam `generateMetadata`. Dua halaman
memerlukan proses yang sama persis, dan versi inline pernah salah dalam tiga
hal: tag HTML dihapus tanpa diganti spasi (sehingga `</p><p>` menempel dua
paragraf jadi satu kata), ellipsis ditambahkan tanpa syarat sehingga deskripsi
pendek tetap berakhiran `"..."`, dan panjang hasil melebihi `maxLength` karena
ellipsis ditambahkan sesudah pemotongan.

`stripHtml()` mengganti tag block-level dengan **spasi**, membuang seluruh
isi `<script>`/`<style>` (bukan hanya tagnya), dan decode entity HTML.
`toMetaDescription()` additionally memotong di batas kata dan hanya
menambahkan `"..."` bila teksnya benar-benar dipotong.

---

## `server/` — Server-Only Code

```
server/
├── actions/           # Server actions ("use server")
│   ├── acara.ts           # CRUD events
│   ├── news.ts            # CRUD news
│   ├── user.ts            # User management
│   ├── profile.ts         # Profile update
│   ├── calendar-entry.ts  # CRUD personal calendar entries
│   ├── customer-service.ts# CS ticket creation + push notification
│   ├── customer-service-admin.ts  # Admin: getTickets, updateStatus, deleteTicket
│   ├── finance.ts                # CRUD transaksi ke Sheets (BENDAHARA/ADMIN)
│   ├── admin-dashboard.ts        # Mutasi + action detail ADMIN-only (role, ban, hapus, publish)
│   ├── subscribe-notification.ts
│   └── ...
├── data/              # Data access / query functions
│   ├── users.ts
│   ├── events.ts
│   ├── news.ts
│   ├── finance.ts                # getFinanceSnapshot (React.cache)
│   ├── finance-dummy.ts          # Data contoh read-only untuk preview UI
│   ├── admin-dashboard.ts        # Snapshot + tabel pagination 10 + detail (React.cache, ADMIN saja)
│   ├── customer-service.ts
│   └── kabinet.ts                # Data statis resmi Presidium & 9 departemen (44 pengurus) (`getAllKabinet`, `getKabinetMemberBySlug`, `getKabinetSummary`)
└── adapters/
    └── index.ts
```

---

## `lib/` — Configurations & Clients

```
lib/
├── auth/              # Better Auth config
├── db/                # Prisma client singleton (index.ts)
├── env/               # Environment variable validation
├── supabase/          # Supabase client
├── uploadthing/       # UploadThing config
├── push/              # Web push helpers
├── generated/         # Auto-generated Prisma client
├── election-qr.ts     # Server-only HMAC signing & verifikasi token QR dinamis pemilu
├── google-sheets.ts   # Phase 3: auth + batchGet 3 tab (buku besar, DASHBOARD, WAJIB KAS) + update/clear
├── utils.ts           # General lib helpers
└── og.ts              # Open Graph helpers
```

### `lib/env/index.ts` — validasi environment variables

Semua env variable didefinisikan dan divalidasi di sini (Zod), lalu dicerminkan
di `.env.example` pada root. Variable baru wajib ditambahkan ke **keduanya**.
Contoh: `NEXT_PUBLIC_FINANCE_SHEET_URL` untuk tombol laporan keuangan di
`components/sections/finance-section.tsx`.

---

## `schemas/` — Validation Schemas

Zod schemas untuk form validation.

```
schemas/
├── admin-dashboard.ts # Schema mutasi admin + adminUserIdSchema (ID Better Auth non-UUID) + adminDetailIdSchema
├── index.ts           # createEventSchema, dll.
├── finance.ts         # Schema CRUD transaksi keuangan
└── utils.ts           # Schema utilities
```

---

## Ringkasan Aturan

| Tipe File | Lokasi | Contoh |
|-----------|--------|--------|
| Page/route | `app/` | `app/(protected)/home/profile/page.tsx` |
| Shared UI component | `components/ui/` | `components/ui/button.tsx` |
| Feature component | `features/<name>/components/` | `features/calendar/components/calendar-mini.tsx` |
| Field form | `components/field/` | `components/field/calendar-event-form.tsx` |
| Custom hook | `hooks/` | `hooks/use-calendar.ts` |
| Type definition | `types/` | `types/calendar.ts` |
| Utility function | `utils/` | `utils/calendar-utils.ts` |
| Server action | `server/actions/` | `server/actions/calendar-entry.ts` |
| Data query | `server/data/` | `server/data/users.ts` |
| Zod schema | `schemas/` | `schemas/index.ts` |
| Prisma schema | `prisma/` | `prisma/schema.prisma` |
| Prisma migration | `prisma/migrations/` | `prisma/migrations/20261119000000_add_bendahara_role/migration.sql` |
| Unit test | `__tests__/` | `__tests__/finance-parser.test.ts` |
| Config/client | `lib/` | `lib/db/index.ts` |
| Resilient DB helper | `lib/db/` | `lib/db/safe.ts` |
| Docs (referensi) | `docs/` | `docs/README.md`, `docs/file-placement.md` |
| Docs (plan aktif) | `docs/plans/` | `docs/plans/gantt-plan.md` |
| Docs (arsip done) | `docs/archive/<kategori>/` | `docs/archive/features/pemilihan-ketua-plan.md` |

**Golden rule:** hooks, types, dan utils milik sebuah feature tidak boleh disembunyikan di dalam `features/<name>/`. Taruh di root `hooks/`, `types/`, `utils/` agar mudah ditemukan dan dipakai lintas fitur.

### `lib/db/safe.ts` — helper query yang boleh gagal diam-diam

`next build` meng-*prerender* route saat build. Kalau satu query throw karena database tidak
terjangkau, **seluruh build gagal** — bahkan untuk perubahan yang tidak menyentuh database.
`safeDb` dan `safeStaticParams` membuat kegagalan itu turun jadi "data kosong" supaya deploy tetap jalan.

```ts
// instead of
const events = await getAllEvents();

// use this
const events = await safeDb(() => getAllEvents(), [], "acara list");
```

| Helper | Kegunaan |
| --- | --- |
| `safeDb(op, fallback, context?)` | bungkus satu query, kembalikan `fallback` kalau error |
| `safeStaticParams(op, context?)` | `generateStaticParams` yang tidak pernah menggagalkan build |

> ⚠️ **Jangan dipakai untuk jalur auth atau operasi kritis.** Di auth, kegagalan harus menghasilkan
> error, bukan `[]` — kalau tidak, "gagal cek" akan terlihat sama dengan "tidak punya akses".
> Gunakan `prisma` langsung untuk: auth check, mutasi, dan apa pun yang kegagalannya tidak boleh
> ditelan diam-diam.

> ⚠️ Jangan sampai mengembalikan metadata "Tidak Ditemukan" saat query gagal — itu berbeda dari
> record memang tidak ada. Di `generateMetadata`, warnalah `null` sebagai fallback dan pakai
> metadata netral.

#### 🚨 `generateStaticParams` DILARANG di route yang membaca session

`safeStaticParams` membuat build tahan gagal, tapi ia **bukan** jaminan route aman. Kalau route
sekaligus punya `generateStaticParams` dan memanggil dynamic API di body-nya — `headers()`,
`cookies()`, `auth.api.getSession()` — hasilnya route 500 di produksi, bukan build gagal.

Mekanismenya:

1. `generateStaticParams` menandai route sebagai SSG (`●`)
2. saat prerender, dynamic API memicu `DYNAMIC_SERVER_USAGE`
3. prerender dibatalkan, **tidak ada HTML yang dihasilkan**
4. route tetap terklasifikasi SSG, jadi request runtime memakai on-demand render yang melempar
   `DYNAMIC_SERVER_USAGE` lagi → **500 di setiap request**

Build tetap terlihat hijau: Next mencetak `Generating static pages (44/44)` tanpa menandai route
itu gagal. Kegagalan baru ketahuan saat production build dijalankan dengan `next start`, atau saat
route diakses. `/acara/[eventSlug]` dan `/berita/[slug]` pernah seperti ini karena keduanya memanggil
`auth.api.getSession({ headers: await headers() })`.

**Aturan:** kalau `page.tsx` (atau komponen yang dipanggilnya) memanggil `headers()`, `cookies()`,
atau `auth.api.getSession()`, maka route itu **wajib dinamis** — jangan tambahkan
`generateStaticParams`, `revalidate`, atau `dynamicParams`.

Kalau memang butuh static shell sementara halaman tetap butuh session, session-nya harus dibaca di
komponen client, bukan di server page.

**Cara verifikasi sebelum deploy** — build saja tidak cukup:

```bash
pnpm build && PORT=3111 pnpm start      # WAJIB, bukan `pnpm dev`
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3111/acara/<slug-asli>
```

`pnpm dev` tidak akan menunjukkan masalah ini karena dev server tidak melakukan prerender.

---

## Fitur `pemilihan-ketua` (Pemilihan Ketua PPI Bartin)

- `features/pemilihan-ketua/` — komponen spesifik fitur (member + admin); `pemilihan-home-banner.tsx` banner kondisional di `/home`; `election-qr-scanner.tsx` pemindai QR kamera instan (native `BarcodeDetector` + fallback `jsqr`, dimuat `next/dynamic`); `admin-election-detail/` modul detail pemilihan admin (overview, penanda tahap, actions, candidate list/card/form, audit log); `admin-sheet-sync-card.tsx` sinkronisasi pemilih dari Google Sheet; `admin-election-qr.tsx` layar QR dinamis panggung KPU (`/qr`); `election-status-badge.tsx` badge status bersama; `election-status-action.tsx` tombol transisi status + konfirmasi bersama (list & detail admin); `ballot.tsx` surat suara member (baca, scan QR, pilih, kirim); `voting-deadline.tsx` status pemilih + jadwal voting; `result-summary.tsx` ringkasan hasil & perolehan suara; `election-ui.tsx` potongan UI member bersama; `editorial-theme.ts` font + kelas tema editorial member; `editorial-cover.tsx` sampul dan tata letak satu kolom bersambung (gambar sampulnya dibuat `scripts/sampul-pemilu.py`); `rules-poster.tsx` aturan main dan pita penyambung (gambarnya dibuat `scripts/aturan-pemilu.py`); `step-carousel.tsx` carousel cara memilih; `ballot-paper.tsx` surat suara dan kotak suara; `vote-confirm-dialog.tsx` konfirmasi sebelum suara dikirim; `thank-you-poster.tsx` poster terima kasih; `voted-story.tsx` halaman untuk yang sudah memilih dan `voted-cover.tsx` sampulnya (gambarnya dibuat `scripts/sudah-memilih-pemilu.py`, huruf judulnya `scripts/judul-sudah-memilih.py`); `pinned-poster.tsx` kerangka poster bertumpuk yang bergerak mengikuti gulir (gambarnya dibuat `scripts/sesudah-memilih-pemilu.py`); `calendar-poster.tsx` kalender sobek (kertas dan turusnya dibuat `scripts/kalender-pemilu.py`, lembar 3D-nya digerakkan `paper-tear.ts`); `think-poster.tsx` poster "Pikir sendiri" sebelum surat suara (kolasenya dibuat `scripts/pikir-pemilu.py`, sobekannya digeser jari lewat `loose-papers.tsx`); `stairs-poster.tsx` poster tangga "Naik bersama" (gambarnya dibuat `scripts/tangga-pemilu.py`); `vote-curtain.tsx` peralihan dari surat suara ke halaman terima kasih, dipasang di layout pemilihan; `glide.ts` gulir mulus antarbagian; `portal-link.tsx` tautan masuk ke halaman pemilihan beserta animasinya; `portal-exit.tsx` tombol kembali ke portal dan `reopen-link.tsx` tombol dari terima kasih ke pemilihan, beserta animasinya; `curtain-link.tsx` tautan berperalihan dan `paper-screen.ts` lembar kertas yang dipakai ketiganya; `masthead-font.ts` huruf judul sampul; `motion-stage.tsx` pengatur gerak masuk dan condong halaman pemilihan; `paper-cut.tsx` + `paper-cut.worker.ts` efek guntingan kertas pada gambar pilihan (alas kertasnya, kelas `.lembar`, dibuat `scripts/lembar-kertas.py`); `options-guide.tsx` bagian "Kenali pilihanmu" (poster semua pilihan dan profil calon); `poster.tsx` judul, logo, gambar calon, dan elemen grafis tema editorial. Komponen admin dipakai bersama `/dashboard/pemilihan` dan `/home/kelola-pemilihan`; base link dipilih lewat `useElectionAdminBasePath()`.
- `components/ui/rich-text-content.tsx` — renderer aman (DOMPurify) untuk konten rich-text basic
- `schemas/pemilihan-ketua.ts` — Zod schemas
- `server/actions/pemilihan-ketua.ts` — server actions ("use server"); pengelolaan `ADMIN`/`KPU`
- `server/data/pemilihan-ketua.ts` — data fetching ("use server", React.cache); data admin dibatasi `ADMIN`/`KPU`
- `types/pemilihan-ketua.ts` — types per domain
- `hooks/use-pemilihan-ketua.ts` — TanStack Query hooks + `useElectionAdminBasePath`
- `utils/pemilihan-ketua.ts` — pure functions, termasuk `resolveElectionAdminBasePath`
- `utils/election-qr.ts` — pure format/parse & validasi lokal token QR dinamis pemilu
- `utils/election-sheet-parser.ts` — pure parser & matcher Google Sheet pemilih ke akun `User`
- `lib/election-qr.ts` — server-only HMAC-SHA256 signing & verifikasi token QR dinamis pemilu
- `components/skeletons/admin-election-skeleton.tsx` — skeleton halaman admin pemilihan (detail, hasil, pemilih, edit)
- `server/data/election-setting.ts` — pengaturan singleton `ElectionSetting` (`getElectionSetting`, `isElectionEnabledForMembers`, `isElectionVisibleToCurrentUser`) dengan `React.cache`; default nonaktif bila tabel belum ada.
- `features/dashboard/components/election-visibility-card.tsx` — switch on/off modul pemilihan untuk anggota di `/dashboard/settings` (khusus ADMIN).
- Routes: `app/(protected)/home/pemilihan/...` (layout guard: anggota hanya saat toggle ON; ADMIN/KPU selalu bisa), `app/(protected)/home/kelola-pemilihan/...` (ADMIN/KPU; `[slug]`, `[slug]/edit`, `[slug]/pemilih`, `[slug]/hasil`, `[slug]/qr`, `create`), `app/(protected)/dashboard/pemilihan/...` (ADMIN)
- Toggle visibilitas: disimpan di tabel `election_setting` (model `ElectionSetting`), diubah lewat server action `setElectionEnabled` (ADMIN) di `/dashboard/settings`. Saat OFF, anggota tidak melihat modul dan semua push notification pemilihan ditahan; KPU/ADMIN tetap bisa mengelola.
- UploadThing: `app/api/uploadthing/core.ts` (route `onOploadCandidate`, `onOploadCandidatePdf`)
- Prisma: model `Election`, `ElectionSetting`, `Candidate`, `Vote`, `VoteReceipt`, `ElectionVoter`, `ElectionAuditLog`
- Docs: `docs/archive/features/pemilihan-ketua-plan.md`, `docs/archive/features/pemilihan-visibilitas-anggota-plan.md`
