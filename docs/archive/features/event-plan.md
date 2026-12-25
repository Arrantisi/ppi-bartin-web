# Event — Implementation Plan

## Status

status: done

## Changelog

### 2026-12-25 — Upgrade HoldButton pendaftaran acara & perbaikan bug mutasi/validasi

- `components/kokonutui/hold-button.tsx`: upgrade ke Pointer Events (`onPointerDown/Move/Up/Leave/Cancel`) + `onContextMenu` preventDefault (aman di mobile iOS/Android), dukungan keyboard (`Space`/`Enter`), deteksi tap singkat (`onShortTap`), pembersihan timer saat unmount, progress bar bertoken (`bg-current/20` + prop `progressClassName`), dan `motion-safe` untuk reduced motion.
- `hooks/use-events.ts`: menambahkan mutation hooks `useJoinEventMutation()` dan `useCancelEventMutation()` berbasis TanStack React Query dengan invalidasi otomatis `["events"]`, `["events_by_slug"]`, dan `["participants", eventId]`.
- `components/buttons.tsx` & `features/events/acara/action-button-event.tsx`: migrasi `HoldButtonJoin` (`900ms`, label `"Tahan untuk daftar"`) dan `HoldButtonCancel` (`1200ms`, label `"Tahan untuk batal"`) ke mutation hooks + hint toast saat tap cepat; hapus tag `<h1>` invalid di dalam `<button>`.
- `server/actions/acara.ts`: menambahkan validasi server-side `batasDaftar` pada `joinEvent`, menyelaraskan batas `MAX_CANCEL_PER_EVENT = 2` (fix off-by-one di `cancelParticipant`), dan memperbaiki `revalidatePath` ke `/home/acara`, `/acara`, `/home`, serta route slug terkait.
- `components/cards/card-event.tsx` & `features/home/events/render-event.tsx`: peserta yang sudah terdaftar tetap melihat tombol aksi meski kuota acara penuh (`isClosed && !isJoined`).

### 2026-12-20 — Redesign halaman publik `/acara` dan detail acara bergaya landing

- `app/(public)/acara/page.tsx`: full-bleed palet landing (`--landing-*`) + `.landing-grain`, header Fraunces, badge jumlah acara, aksen vektor kalender beranimasi, dan pemetaan data kartu publik minimal (tanpa data user peserta lengkap).
- `components/sections/public-events-illustration/`: komponen publik baru `public-events-editorial.tsx` (hero acara, sidebar agenda lain, grid kartu landing), `events-calendar-vector.tsx`, dan `events-empty-vector.tsx` (empty state + CTA `/login`).
- `features/events/acara/event-detail/index.tsx` + `related-events.tsx`: detail acara (dipakai bersama `/acara/[eventSlug]` & `/home/acara/[eventSlug]`) memakai palet landing, skeleton gelap, state kosong berilustrasi vektor 2D, prose bertoken landing, CTA pendaftaran/login bergaya landing, serta kartu acara terkait + entrance Motion.
- `components/sections/event-detail-illustration/event-missing-vector.tsx`: ilustrasi vektor 2D beranimasi kalender kosong.
- `features/events/acara/action-button-event.tsx`, `components/buttons.tsx`, `features/events/acara/avatars/avatar-participant.tsx`: prop opsional gaya landing tanpa mengubah tampilan kartu acara protected.
- Detail: `docs/archive/redesign/public-acara-redesign-plan.md`, `docs/archive/redesign/event-detail-redesign-plan.md`.

### 2026-11-29 — Link share selalu memakai URL publik

- `utils/copy-link.ts`: `toPublicContentPath()` menormalkan `/home/berita` → `/berita` dan `/home/acara` → `/acara`; `handleShare()` / `handleCopyLink()` menerima path opsional dan membangun URL absolut dari `window.location.origin`. Path `create`/`update` tidak dinormalisasi.
- `components/shared/share-popover.tsx`: prop `sharePath` diteruskan ke kedua handler.
- `features/events/acara/event-detail/index.tsx`: mengirim `sharePath={`/acara/${slug}`}`.
- `components/shared/content-actions-drawer.tsx`: menu Opsi memakai `/${title}/${slug}`.
- `proxy.ts` (root): guest yang membuka `/home/acara(/<slug>)` di-redirect ke `/acara(/<slug>)`; `create`/`update` tetap protected.
- Tujuan: link acara yang dibagikan saat user sedang login tetap bisa dibuka orang yang belum login.

### 2026-11-22 — Redesign halaman detail acara

- `features/events/acara/event-detail/index.tsx`: nav dobel dihapus, diganti breadcrumb ringan; hierarki eyebrow/status deadline → judul → byline + share/aksi → hero `aspect-[16/9]` → fact strip (tanggal, lokasi, kuota, deadline) → daftar peserta → artikel → CTA pendaftaran/login → acara terkait.
- `features/events/acara/event-detail/related-events.tsx`: komponen baru, 3 kartu acara terkait dari `useEvents()` (mendatang lebih dulu, tanpa acara saat ini).
- Perbaikan gating: peserta terdaftar kini melihat link lokasi + artikel penuh; user login belum daftar melihat link disensor + overlay CTA; publik tetap lihat pesan masuk + CTA login. Sebelumnya logikanya terbalik.
- Redirect setelah hapus acara mengarah ke `/home/acara` untuk user login (sebelumnya `/acara`).
- Berlaku juga untuk `/home/acara/[eventSlug]` karena komponen detailnya dipakai bersama.
- Detail: `docs/archive/redesign/event-detail-redesign-plan.md`.

### 2026-11-22 — Pencarian & pagination daftar acara

- `features/events/acara/content.tsx`: placeholder pill di samping `ButtonCreate` diganti `ContentSearch` (kode `InputGroup` yang sebelumnya dikomentari kini aktif lewat komponen bersama).
- `components/shared/content-search.tsx`, `components/shared/content-pagination.tsx`, `hooks/use-client-list.ts`: komponen & hook baru untuk pencarian, empty state hasil cari, dan navigasi halaman client-side.
- Daftar tidak lagi dibatasi 10 acara total — 10 per halaman, semua bisa diakses lewat pagination.
- Detail: `docs/archive/redesign/news-event-search-pagination-plan.md`.

### 2026-11-21 — Batas 10 acara per tampilan

- `features/events/acara/content.tsx`: daftar `/home/acara` dibatasi `slice(0, 10)` sebelum dirender.
- `app/(public)/acara/page.tsx`: daftar publik juga dibatasi 10 acara terbaru.
- Beranda (`features/home/events/render-event.tsx`) tetap menampilkan 3 pratinjau.

### 2026-11-21 — Status deadline pada kartu

- `components/cards/card-event.tsx`: teks status deadline sudah berwarna (danger/warning/neutral); kini ditambah titik warna yang sama supaya status lebih cepat dikenali. Teks status tetap tampil, jadi warna bukan satu-satunya indikator.

### 2026-06-09 — Responsive layout fix (mobile/PWA)

- **`components/field/event-form.tsx`**:
  - Container dua grup date+time diubah dari `flex` (side-by-side di semua layar) menjadi single column (`space-y-4`), masing-masing grup full-width
  - Dalam setiap grup, date picker dan time input disejajarkan horizontal (`flex flex-col sm:flex-row`): date picker mengambil sisa ruang (`flex-1`), time input fixed width (`sm:w-36`). Di mobile (<640px) mereka stack vertikal
  - Ini membuat kedua grup (Tanggal Acara & Batas Daftar) simetris sempurna dan tidak tabrakan di mobile/PWA
- **`components/dates/date-picker-future.tsx`**: Tombol `DatePickerField` diubah dari `w-60` (fixed 240px) menjadi `w-full md:w-60` agar menyesuaikan lebar layar mobile.

---

## 1. Overview

Event (Acara) feature for PPI Bartin web. Users can create, view, update, and delete events. Events have a date/time, location, description, capacity limit, and registration deadline with time.

---

## 2. Database Model (Prisma)

### `Event`

```prisma
model Event {
  id          String    @id @default(uuid())
  judul       String
  lokasi      String
  date        DateTime
  deskripsi   String
  maxCapacity Int       @default(0)
  batasDaftar DateTime
  fileKey     String
  slug        String    @unique
  environment String    @default("production")
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  userId      String
  creator     User      @relation("createdEvents", fields: [userId], references: [id], onDelete: Cascade)
  EventPendaftar EventPendaftar[]

  @@map("event")
}

model EventPendaftar {
  id        String   @id @default(uuid())
  eventId   String
  event     Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  kehadiran Boolean  @default(false)

  @@unique([eventId, userId])
  @@map("eventPendaftar")
}
```

---

## 3. Server Actions

### `server/actions/acara.ts`

| Action | Function | Input | Output | Auth |
|--------|----------|-------|--------|------|
| createAcara | `createAcara(data)` | `TcreateEventSchema` | `TServerPrompt` (slug) | student |
| updateAcara | `updateAcara(slug, data)` | slug + `TcreateEventSchema` | `TServerPrompt` | student + owner |
| deleteAcara | `deleteAcara(eventId)` | eventId | `TServerPrompt` | student + owner |
| daftarAcara | `daftarAcara(eventId)` | eventId | `TServerPrompt` | student |
| batalkanDaftarAcara | `batalkanDaftarAcara(eventId)` | eventId | `TServerPrompt` | student |

### `server/data/acara.ts`

| Function | Description |
|----------|-------------|
| `getAcara()` | Fetch all events filtered by environment+role |
| `getAcaraBySlug(slug)` | Fetch single event by slug with registration count |
| `getPesertaBySlug(slug)` | Fetch all registrants for an event |

Environment filtering via `getEnvironmentFilter()` (same pattern as news).

---

## 4. Schemas

### `schemas/index.ts`

```ts
export const createEventSchema = z.object({
  judul: z.string().min(8),
  lokasi: z.string().min(4),
  date: z.date(),
  deskripsi: z.string().min(8),
  maxCapacity: z.number().min(0),
  batasDaftar: z.date(),
  dateTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Format jam tidak valid").optional(),
  batasDaftarTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Format jam tidak valid").optional(),
  fileKey: z.string().min(8),
  environment: environmentSchema,
});

export type TcreateEventSchema = z.infer<typeof createEventSchema>;
```

Validasi `batasDaftar <= date` dilakukan di `onSubmit` form (setelah `mergeTime`), bukan di Zod — karena Zod tidak punya akses ke merged value.

---

## 5. Client Components

### Form

| File | Component |
|------|-----------|
| `components/field/event-form.tsx` | `EventFormField` — create/update form with date picker + time input |

### Feature Pages (`features/events/acara/`)

| File | Component |
|------|-----------|
| `features/events/acara/event-page.tsx` | `EventPage` — list page with category filter |
| `features/events/acara/event-create-page.tsx` | `EventCreatePage` — create form wrapper |
| `features/events/acara/event-update-page.tsx` | `EventUpdatePage` — update form wrapper |
| `features/events/acara/event-detail/index.tsx` | `EventDetail` — detail page with registration + gating peserta |
| `features/events/acara/event-detail/related-events.tsx` | `RelatedEvents` — 3 kartu acara terkait di bawah artikel |

### Cards

| File | Component |
|------|-----------|
| `components/cards/card-event.tsx` | `FrameEvent` — event card with date, capacity, deadline |
| `components/shared/content-search.tsx` | `ContentSearch`, `ContentSearchEmpty` — input pencarian + empty state hasil cari |
| `components/shared/content-pagination.tsx` | `ContentPagination` — navigasi halaman daftar |

### Registration

| File | Component |
|------|-----------|
| `features/events/acara/event-detail/pendaftar.tsx` | `PendaftarSection` — list of registered participants |

---

## 6. Routes

| URL | Access | Layout |
|-----|--------|--------|
| `/acara` | public | PublicLayout |
| `/acara/[eventSlug]` | public | PublicLayout (read-only + CTA login) |
| `/home/acara` | student | HomeLayoutComponent |
| `/home/acara/create` | student | HomeLayoutComponent |
| `/home/acara/[eventSlug]` | student | HomeLayoutComponent |
| `/home/acara/update/[slug]` | student (owner) | HomeLayoutComponent |

**Catatan akses guest:** `proxy.ts` mengalihkan guest di `/home/acara(/<slug>)` ke `/acara(/<slug>)`. Form `create`/`update` tidak dialihkan dan tetap mengarah ke `/login`.

---

## 7. Hooks

| File | Exports |
|------|---------|
| `hooks/use-acara.ts` | `useAcara()`, `useAcaraBySlug()`, `usePesertaBySlug()` — TanStack React Query hooks |
| `hooks/use-client-list.ts` | `useClientList({ items, getSearchText, pageSize })` — filter + pagination client-side |
| `hooks/use-daftar-acara.ts` | `useDaftarAcara()`, `useBatalkanDaftarAcara()` — mutation hooks |

---

## 8. Security

- Server actions check `studentAccount()` — must be authenticated
- Update/delete: ownership check (`userId === session.user.id`)
- Event registration: prevents duplicate registration, checks capacity
- Guest yang membuka `/home/acara(/<slug>)` di-redirect ke `/acara(/<slug>)` oleh `proxy.ts`, bukan diberi akses data protected
- Link share/copy selalu dinormalisasi ke route publik; tidak membawa prefix `/home`
- Environment filtering: users only see events matching their role level

## 9. Design Tokens

Same as design-guideline.md (CSS variables, Inter font, 8px grid).

## 10. Testing Checklist

- [ ] Create event — all fields valid
- [ ] Update event — pre-fills existing data with time
- [ ] Delete event — confirmation dialog
- [ ] Register for event — capacity check
- [ ] Cancel registration
- [ ] Unauthorized access → redirect
- [ ] Share/salin link dari `/home/acara/[eventSlug]` menghasilkan `/acara/[eventSlug]`
- [ ] Guest membuka `/home/acara/[eventSlug]` → redirect ke `/acara/[eventSlug]`, bukan `/login`
- [ ] Guest membuka `/home/acara/create` / `update/[slug]` → tetap redirect ke `/login`
- [ ] Invalid input → error messages
- [ ] Empty state (no events) → DataKosong component
- [ ] Pencarian judul/lokasi acara menyaring daftar & reset ke halaman 1
- [ ] Pagination prev/next + nomor berfungsi, disable di batas
- [ ] Empty state hasil pencarian muncul dengan tombol "Hapus pencarian"
- [ ] Detail: tidak ada nav dobel, breadcrumb kembali ke daftar yang sesuai
- [ ] Detail: peserta terdaftar melihat artikel & link lokasi penuh (tanpa overlay)
- [ ] Detail: user login belum daftar melihat link lokasi disensor + overlay CTA daftar
- [ ] Detail: publik melihat pesan masuk + 3 acara terkait tampil tanpa acara saat ini
