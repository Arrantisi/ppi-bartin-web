# News (Berita) — Plan

## Overview

News/Berita feature untuk PPI Bartin web. Users bisa membuat, melihat, memperbarui, dan menghapus berita. Berita memiliki kategori, thumbnail, ringkasan, dan konten rich text. Tersedia di halaman publik (`/berita`) dan halaman protected (`/home/berita`) dengan fitur CRUD.

## Changelog

### 2026-12-20 — Redesign halaman detail berita bergaya landing

- `features/news/news-detail/index.tsx` dan `related-news.tsx`: seluruh halaman detail (dipakai bersama `/berita/[slug]` & `/home/berita/[slug]`) memakai palet `--landing-*` + `.landing-grain`, judul Fraunces, skeleton loading gelap, state kosong berilustrasi vektor 2D, CTA publik & kartu berita terkait bergaya landing, serta entrance Motion yang menghormati `useReducedMotion()`.
- `components/sections/news-detail-illustration/news-missing-vector.tsx`: ilustrasi vektor 2D beranimasi untuk state berita tidak ditemukan.
- `components/shared/share-popover.tsx`: prop styling opsional (`triggerClassName`, `contentClassName`, `itemClassName`) agar popover bisa berpalet landing tanpa mengubah halaman acara.
- Detail: `docs/archive/redesign/news-detail-redesign-plan.md`.

### 2026-12-20 — Redesign halaman publik `/berita`

- `app/(public)/berita/page.tsx`: full-bleed palet landing (`--landing-*`) + `.landing-grain`, judul Fraunces, badge jumlah artikel, dan aksen vektor 2D buletin beranimasi.
- `components/sections/public-news-illustration/`: komponen publik baru `public-news-editorial.tsx` (hero, sidebar terbaru, grid kartu bergaya landing), `news-bulletin-vector.tsx`, dan `news-empty-vector.tsx` (empty state + CTA `/acara`).
- `components/shared/news-editorial.tsx`, `ContentPageHeader`, `DataKosong`, dan `FrameNews` tidak diubah — `/home/berita` dan `/acara` tetap memakai tampilan lama.
- Detail: `docs/archive/redesign/public-berita-redesign-plan.md`.

### 2026-11-29 — Link share selalu memakai URL publik

- `utils/copy-link.ts`: `toPublicContentPath()` menormalkan `/home/berita` → `/berita` dan `/home/acara` → `/acara`; `handleShare()` / `handleCopyLink()` menerima path opsional dan membangun URL absolut dari `window.location.origin` (bukan `window.location.href` mentah). Path `create`/`update` sengaja tidak dinormalisasi.
- `components/shared/share-popover.tsx`: prop `sharePath` diteruskan ke kedua handler.
- `features/news/news-detail/index.tsx`: mengirim `sharePath={`/berita/${slug}`}`.
- `features/events/acara/event-detail/index.tsx`: mengirim `sharePath={`/acara/${slug}`}`.
- `components/shared/content-actions-drawer.tsx`: menu Opsi memakai `/${title}/${slug}`.
- `proxy.ts` (root): guest yang membuka `/home/berita(/<slug>)` di-redirect ke `/berita(/<slug>)`; `create`/`update` tetap protected.
- Tujuan: link yang dibagikan saat user sedang login tetap bisa dibuka orang yang belum login.

### 2026-11-22 — Redesign halaman detail berita

- `features/news/news-detail/index.tsx`: nav dobel dihapus, diganti breadcrumb ringan; hierarki eyebrow → judul → byline + share/aksi → hero `aspect-[16/9]` → artikel → CTA publik → berita terkait.
- `features/news/news-detail/related-news.tsx`: komponen baru, 3 kartu berita terkait dari `useNews()` (kategori sama, fallback berita lain).
- `components/shared/navigation/nav-main-event.tsx`: header topbar jadi transparan tanpa blur; blur tetap di kapsul menu utama.
- Berlaku juga untuk `/home/berita/[slug]` karena komponen detailnya dipakai bersama.
- Detail: `docs/archive/redesign/news-detail-redesign-plan.md`.

### 2026-11-22 — Pencarian & pagination daftar berita

- `features/news/berita-catagory.tsx`: placeholder pill di samping `ButtonCreate` diganti `ContentSearch`; tab kategori jadi controlled dan halaman direset saat kategori berubah.
- `components/shared/content-search.tsx`, `components/shared/content-pagination.tsx`, `hooks/use-client-list.ts`: komponen & hook baru untuk pencarian, empty state hasil cari, dan navigasi halaman client-side.
- Daftar tidak lagi dibatasi 10 berita total — 10 per halaman, semua bisa diakses lewat pagination.
- CTA empty state diperbaiki ke `/home/berita/create` (sebelumnya `/home/news/create`).
- Detail: `docs/archive/redesign/news-event-search-pagination-plan.md`.

### 2026-11-21 — Batas 10 berita per tampilan

- `features/news/berita-catagory.tsx`: hasil filter tiap tab (termasuk "all") dibatasi `slice(0, 10)` sebelum dirender.
- `app/(public)/berita/page.tsx`: daftar publik juga dibatasi 10 berita terbaru.
- Beranda (`features/home/news/render-news.tsx`) tetap menampilkan 6 pratinjau.

### 2026-11-21 — Pewarnaan label kategori (token only)

- `utils/news-category.ts`: `getNewsCategoryTone()` memetakan kategori ke nada `urgent`/`accent`/`info`/`success`/`neutral`, lengkap dengan kelas teks dan titik berbasis CSS token.
- `components/cards/card-news.tsx` & `features/news/news-detail/index.tsx`: label kategori kini punya titik warna + teks berwarna (warna bukan satu-satunya penanda).
- `features/news/berita-catagory.tsx`: tab aktif memakai `accent/10` + border `accent/30`, tiap tab punya titik nada kategori.
- Unit test: `__tests__/news-category.test.ts`.

---

## Database Model (Prisma)

```prisma
model News {
  id          String   @id @default(uuid())
  judul       String
  catagory    String
  desckripsi  String
  fileKey     String
  ringkasan   String
  slug        String   @unique
  environment String   @default("production")
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  userId      String
  creator     User     @relation("createdNews", fields: [userId], references: [id], onDelete: Cascade)

  @@map("news")
}
```

**Category values:** `beasiswa`, `kegiatan`, `berita-utama`, `kabar-kampus`, `prestasi`, `artikel`, `pengumuman`

---

## Server Actions

### `server/actions/news.ts`

| Action | Function | Input | Output | Auth |
|--------|----------|-------|--------|------|
| createNews | `createNews(data)` | `TcreateNewsSchema` | `TServerPrompt` (slug) | student |
| updateNews | `updateNews(slug, data)` | slug + `TcreateNewsSchema` | `TServerPrompt` | student + owner |
| deleteNews | `deleteNews(newsId)` | newsId | `TServerPrompt` | student + owner |

**Key behaviors:**
- `createNews`: auto-generates slug from `judul` via `createSlug()`. Kirim push notification ke semua subscriber jika `environment === "production"`
- `updateNews`: verifikasi ownership. Jika `fileKey` berubah, hapus file lama dari UploadThing
- `deleteNews`: hapus file terkait dari UploadThing sebelum hapus record

### `server/data/news.ts`

| Function | Description |
|----------|-------------|
| `getNews()` | Fetch all news filtered by environment+role, ordered by `createdAt: "desc"` |
| `getNewsBySlug(slug)` | Fetch single news by slug with creator details |

Environment filtering via `getEnvironmentFilter()`:
- `ADMIN`: sees `local`, `preview`, `production`
- `PENGURUS`: sees `preview`, `production`
- `USER`/public: sees only `production`

---

## Schemas

### `schemas/index.ts`

```ts
export const createNewsSchema = z.object({
  judul: z.string().min(8).max(100),
  desckripsi: z.string().min(8),
  fileKey: z.string().min(8),
  catagory: z.string().refine((v) => CATAGORY_BERITA.includes(v as never)),
  ringkasan: z.string().min(8).max(100),
  environment: environmentSchema,
});

export type TcreateNewsSchema = z.infer<typeof createNewsSchema>;
```

---

## Client Components

### Form

| File | Component |
|------|-----------|
| `components/field/news-form.tsx` | `NewsFormField` — create/update form with UploaderPhoto, RichTextEditor, Select category |

### Feature Pages (`features/news/`)

| File | Component |
|------|-----------|
| `features/news/news-page.tsx` | `NewsPage` — main berita page with HeaderBerita + BeritaCatagory |
| `features/news/news-create-page.tsx` | `NewsCreatePage` — create form wrapper |
| `features/news/news-update-page.tsx` | `NewsUpdatePage` — update form wrapper |
| `features/news/news-detail-page.tsx` | `NewsDetailPage` — detail page |

### Feature Components (`features/news/`)

| File | Component |
|------|-----------|
| `features/news/berita-catagory.tsx` | `BeritaCatagory` — tab filter + grid of FrameNews cards |
| `features/news/header.tsx` | `HeaderBerita` — page header |
| `features/news/news-detail/index.tsx` | `NewsDetailComponent` — full detail with sanitized HTML, drawer actions |
| `features/news/create/index.tsx` | `CreateNewsComponent` — wrapper |
| `features/news/update/index.tsx` | `UpdateNewsComponent` — wrapper with data fetching |

### Home Page Components (`features/home/news/`)

| File | Component |
|------|-----------|
| `features/home/news/berita-terbaru.tsx` | Server component — "Berita terbaru" section |
| `features/home/news/render-news.tsx` | Client component — fetches + renders up to 6 FrameNews cards |

### Shared Components

| File | Component |
|------|-----------|
| `components/cards/card-news.tsx` | `FrameNews` — card with thumbnail, category badge, title, date |
| `components/sections/news-section.tsx` | `NewsSection` — landing page section |
| `components/skeletons/news-catagory-skeleton.tsx` | `NewsCaratogorySkeleton` — loading state |
| `components/shared/content-search.tsx` | `ContentSearch`, `ContentSearchEmpty` — input pencarian + empty state hasil cari |
| `components/shared/content-pagination.tsx` | `ContentPagination` — navigasi halaman daftar |

### Upload

| File | Component |
|------|-----------|
| `features/uploads/upload-event-news.tsx` | `UploaderPhoto` — shared upload component for news & event (drag-drop, preview, max 4MB) |

---

## Routes

| URL | Access | Layout | Description |
|-----|--------|--------|-------------|
| `/berita` | Public | Public | List semua berita (production only) |
| `/berita/[slug]` | Public | Public | Detail berita (read-only, login banner for non-auth) |
| `/home/berita` | Protected | HomeLayoutComponent | Berita page with tab filters + CRUD |
| `/home/berita/create` | Protected | HomeLayoutComponent | Create form |
| `/home/berita/[slug]` | Protected | HomeLayoutComponent | Detail with edit/delete for owner |
| `/home/berita/update/[slug]` | Protected | HomeLayoutComponent | Update form |

**Public route metadata:** `/berita/[slug]/page.tsx` generates OG metadata (title, description, OG image, article published time, Twitter card).

**Catatan akses guest:** `/home/berita` dan `/home/berita/[slug]` tetap protected untuk user login, tetapi `proxy.ts` mengalihkan guest ke `/berita...` (bukan `/login`). Form `create`/`update` tidak dialihkan.

---

## Hooks

| File | Exports |
|------|---------|
| `hooks/use-news.ts` | `useNews()`, `useNewsBySlug({ slug })` — TanStack React Query hooks |
| `hooks/use-client-list.ts` | `useClientList({ items, getSearchText, pageSize })` — filter + pagination client-side |

---

## Security

- Server actions check `studentAccount()` — must be authenticated
- Update/delete: ownership check (`userId === session.user.id`)
- Public routes: read-only, session opsional (detail page show login banner for non-auth)
- Guest yang membuka `/home/berita(/<slug>)` di-redirect ke `/berita(/<slug>)` oleh `proxy.ts`, bukan diberi akses ke data protected
- Link share/copy selalu dinormalisasi ke route publik; tidak membawa prefix `/home`
- Environment filtering: role-based visibility

## Design Tokens

Same as design-guideline.md (CSS variables, Inter font, 8px grid).

## Testing Checklist

- [ ] Buat berita — semua field valid
- [ ] Update berita — pre-fills, ownership check
- [ ] Delete berita — confirmation dialog + UploadThing cleanup
- [ ] Kategori filter — 8 tabs work correctly
- [ ] Public routes — non-auth users can see production berita
- [ ] Share/salin link dari `/home/berita/[slug]` menghasilkan `/berita/[slug]` (bukan `/home/...`)
- [ ] Guest membuka `/home/berita/[slug]` → redirect ke `/berita/[slug]`, bukan `/login`
- [ ] Guest membuka `/home/berita/create` / `update/[slug]` → tetap redirect ke `/login`
- [ ] Environment filter — admin sees all envs, user sees production only
- [ ] Empty state → DataKosong component
- [ ] Loading state → skeleton
- [ ] Pencarian judul/kategori berita menyaring daftar & reset ke halaman 1
- [ ] Pagination prev/next + nomor berfungsi, disable di batas
- [ ] Ganti tab kategori mengembalikan halaman ke 1
- [ ] Empty state hasil pencarian muncul dengan tombol "Hapus pencarian"
- [ ] Detail: tidak ada nav dobel, breadcrumb kembali ke daftar yang sesuai
- [ ] Detail: hero image tidak distort, artikel sanitized, share & aksi penulis berfungsi
- [ ] Detail: 3 berita terkait tampil tanpa menyertakan artikel saat ini
