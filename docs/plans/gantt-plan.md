# Fitur Gantt — Timeline Kegiatan Organisasi — Plan

status: draft

> File plan ini dibuat **sebelum** kode ditulis, sesuai AGENTS.md §1. Setelah fitur selesai diimplementasi, ubah menjadi `status: done`. Saat implementasi dimulai, `docs/file-placement.md` juga wajib di-update di commit yang sama (AGENTS.md §3).

## Overview

Tujuan: menyediakan tampilan **Gantt chart** untuk merencanakan dan memantau kegiatan organisasi PPI Bartin dalam bentuk bar timeline (mulai–selesai), bukan sekadar daftar tanggal seperti `CalendarEntry`.

Masalah yang diselesaikan:

- Rencana kegiatan/divisi tersebar dan sulit dilihat secara kronologis.
- Tidak ada cara untuk melihat overlap antar kegiatan dan siapa penanggung jawabnya.
- Anggota (USER) butuh timeline read-only; hanya ADMIN/PENGURUS yang boleh menyusun dan mengubah jadwal.

Keputusan hasil diskusi:

| Aspek | Keputusan |
| --- | --- |
| Fungsi | Timeline kegiatan organisasi (bukan task tracking pribadi, bukan mengubah CalendarEntry) |
| Interaksi | CRUD + drag-reschedule + resize durations + keyboard fallback |
| Akses | ADMIN & PENGURUS = edit; USER = read-only; tamu = redirect login |
| Tech render | Custom CSS Grid + `date-fns` (sudah terpasang), **tanpa library chart** |

---

## Keputusan Tech & Alasan

| Lapisan | Pilihan | Alasan |
| --- | --- | --- |
| Render chart | **CSS Grid Tailwind + `date-fns` v4** | Sudah ada di dependency; kontrol penuh atas design token, a11y, dan responsive; tidak ada override CSS library pihak ketiga. |
| Drag & resize | **Custom pointer-event hook** (`hooks/use-gantt-drag.ts`) + `touch-action: none` | Snapping presisi per hari, bisa resize ujung bar, tidak perlu dependency. Alternatif `@dnd-kit/core` hanya dipakai kalau drag menjadi kompleks. |
| Keyboard fallback | ArrowLeft/ArrowRight pada bar yang fokus (Shift = 7 hari) | Memenuhi baseline aksesibilitas tanpa mouse. |
| Penyimpanan tanggal | `DateTime @db.Date`, dikirim sebagai string `yyyy-MM-dd` | Menghindari bug timezone/DST; `date-fns` dipakai untuk parse/format. |
| Data fetching | Server Component → `initialData` React Query | Sesuai aturan: fetch di server, interaksi di client. |
| Mutasi | Server Actions + `TServerPrompt<T>` + TanStack Query invalidate | Pola existing (`use-admin-dashboard.ts`). |
| Form | `@tanstack/react-form` + shadcn Field + date picker `next/dynamic` | Pola wajib project. |
| Ikon | Lucide `ChartGantt`, `ChevronLeft/Right`, `GripVertical` | Konsisten dengan aturan ikon. |

**Tidak ada dependency baru yang wajib dipasang.** `date-fns`, `lucide-react`, `@tanstack/react-*`, `sonner`, dan Zod sudah ada.

---

## Database Model (Prisma)

Model baru di `prisma/schema.prisma`. Relasi ke `User` memakai dua named relation karena creator dan assignee berbeda.

```prisma
model GanttTask {
  id          String    @id @default(uuid())
  title       String
  description String?
  category    String                       // enum di Zod: kegiatan|rapat|deadline|lainnya
  status      String    @default("planned") // planned|in_progress|done
  progress    Int       @default(0)         // 0-100
  startDate   DateTime  @db.Date
  endDate     DateTime  @db.Date
  assigneeId  String?
  createdById String
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  assignee    User?     @relation("GanttAssignee", fields: [assigneeId], references: [id], onDelete: SetNull)
  creator     User      @relation("GanttCreator", fields: [createdById], references: [id], onDelete: Cascade)

  @@index([startDate, endDate])
  @@index([assigneeId])
  @@map("ganttTask")
}
```

Tambahan di `model User`:

```prisma
ganttAssigned GanttTask[] @relation("GanttAssignee")
ganttCreated  GanttTask[] @relation("GanttCreator")
```

Migration: `pnpm prisma migrate dev --name add_gantt_task` lalu `pnpm prisma generate` (postinstall juga generate).

**Tidak ada perubahan** pada `Events`, `CalendarEntry`, atau `Participants`.

---

## Zod Schema (`schemas/gantt.ts`)

```ts
const ganttDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid");
const ganttAssigneeId = z.string().trim().max(128); // ID Better Auth, bukan UUID

createGanttTaskSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(1000),
  category: z.enum(["kegiatan", "rapat", "deadline", "lainnya"]),
  status: z.enum(["planned", "in_progress", "done"]),
  progress: z.int().min(0).max(100),
  startDate: ganttDate,
  endDate: ganttDate,
  assigneeId: ganttAssigneeId.nullable(),
}).refine((v) => v.endDate >= v.startDate, {
  message: "Tanggal selesai tidak boleh sebelum tanggal mulai",
  path: ["endDate"],
});

rescheduleGanttTaskSchema = z.object({
  id: z.uuid(),
  startDate: ganttDate,
  endDate: ganttDate,
}).refine(...); // endDate >= startDate

updateGanttTaskSchema  = createGanttTaskSchema.extend({ id: z.uuid() });
deleteGanttTaskSchema  = z.object({ id: z.uuid() });
ganttRangeSchema       = z.object({ from: ganttDate, to: ganttDate }); // dipakai action list
```

Semua input divalidasi ulang di server, bukan hanya di form.

---

## Server Actions

File: `server/actions/gantt.ts` (`"use server"`, semua return `TServerPrompt<T>`).

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| getGanttTasks | `server/data/gantt.ts` (dipanggil lewat page) | `ganttRangeSchema` | `TServerPrompt<TGanttTask[]>` | student (semua role login) |
| createGanttTask | `server/actions/gantt.ts` | `CreateGanttTaskInput` | `TServerPrompt<TGanttTask>` | ADMIN / PENGURUS |
| updateGanttTask | `server/actions/gantt.ts` | `UpdateGanttTaskInput` | `TServerPrompt<TGanttTask>` | ADMIN / PENGURUS |
| rescheduleGanttTask | `server/actions/gantt.ts` | `RescheduleGanttTaskInput` | `TServerPrompt<TGanttTask>` | ADMIN / PENGURUS |
| deleteGanttTask | `server/actions/gantt.ts` | `DeleteGanttTaskInput` | `TServerPrompt<void>` | ADMIN / PENGURUS |

Detail implementasi:

- Helper `authorizeGanttEditor()` → `getCurrentUserRole()` lalu `studentAccount()`; role bukan `ADMIN`/`PENGURUS` → `TServerPrompt` gagal dengan `error: "Forbidden"` (pola `authorizeAdmin` di `server/actions/admin-dashboard.ts`).
- `getGanttTasks` dibungkus `React.cache()` di `server/data/gantt.ts`, dipanggil dari server page; query Prisma `where: { startDate: { lte: to }, endDate: { gte: from } }`, `orderBy: { startDate: "asc" }`, `select` eksplisit.
- DTO yang dikembalikan: `{ id, title, description, category, status, progress, startDate, endDate, assignee: { id, name } | null, createdById, updatedAt }` — **jangan** return row User lengkap / session.
- `rescheduleGanttTask` hanya mengubah `startDate`/`endDate` (payload kecil untuk drag); `updatedAt` dipakai penanda optimistik.
- Semua action memakai `try/catch` + `console.error("[gantt] ...")` + pesan generik `"Terjadi kesalahan server"`.

---

## Client Components

Semua UI spesifik fitur di `features/gantt/components/`; **hooks/types/utils/form tetap di root** sesuai AGENTS.md.

```
features/gantt/components/
├── gantt-page.tsx              # Wrapper HomeLayoutComponent + header halaman
├── gantt-board.tsx             # Orkestrator client: query + state view/range + canEdit
├── gantt-toolbar.tsx           # View Hari|Minggu|Bulan, prev/next/Hari ini, filter, tombol Tambah
├── gantt-timeline-header.tsx   # Header kolom tanggal + grouping bulan
├── gantt-task-list.tsx         # Pane kiri sticky: nama, kategori, assignee, status
├── gantt-task-row.tsx          # Baris grid: task list + area bar
├── gantt-bar.tsx               # Bar dengan label + progress + 2 resize handle
├── gantt-today-line.tsx        # Garis vertikal "hari ini"
├── gantt-task-dialog.tsx       # Create/edit → GanttTaskForm
├── gantt-delete-dialog.tsx     # Konfirmasi hapus (destructive-outline)
└── gantt-empty-state.tsx       # text-disabled terpusat + 1 CTA (Tambah untuk editor)

components/field/gantt-task-form.tsx   # @tanstack/react-form + Field/Input/Textarea/Select + date picker
hooks/
├── use-gantt.ts                # useQuery(["gantt","tasks",range]) + initialData + state view/range
├── use-gantt-mutation.ts       # create/update/reschedule/delete + toast + invalidate
└── use-gantt-drag.ts           # pointer events → delta hari, resize start/end, keyboard
types/gantt.ts                  # TGanttTask, TGanttRange, TGanttView, TGanttDragState
utils/gantt.ts                  # buildTimelineColumns, taskToGridPosition, toISODate, fromISODate, snapDays
__tests__/gantt.test.ts         # Vitest untuk utils murni (grid position, range, snapping)
```

State di `useGantt` hanya UI: `view`, `anchorDate`, `filterCategory`, `dialog`. **Tidak ada** duplikasi tasks di state — sumber kebenaran React Query.

Interaksi utama:

| Aksi | Editor (ADMIN/PENGURUS) | USER |
| --- | --- | --- |
| Klik bar | Buka dialog edit | Buka dialog detail read-only |
| Drag bar | Geser tanggal mulai+selesai (snap per hari) | Tidak ada cursor grab, drag diabaikan |
| Drag handle kiri/kanan | Ubah startDate / endDate | Tidak tersedia |
| Keyboard ArrowLeft/ArrowRight | Geser 1 hari (Shift = 7 hari) | Tidak tersedia |
| Tombol Tambah / Hapus | Tersedia | Disembunyikan (dan tetap diblokir server) |

Skala tampilan:

| View | 1 kolom | Lebar kolom | Snap drag |
| --- | --- | --- | --- |
| Hari | 1 hari | 48px | 1 hari |
| Minggu | 1 minggu (Sen–Min) | 96px | 7 hari |
| Bulan | 1 bulan | 144px | 1 hari (dibulatkan) |

`buildTimelineColumns(view, anchorDate)` menghasilkan kolom; `taskToGridPosition` mengubah tanggal menjadi `gridColumn: "${start+1} / span ${span}"` dengan clamping di batas range. Task yang keluar range dipotong visualnya, bukan dihapus.

---

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/home/gantt` | student (USER read-only, ADMIN/PENGURUS edit) — tamu redirect `/login` | `HomeLayoutComponent` |

Kenapa bukan `/dashboard/gantt`: layout `app/(protected)/dashboard/layout.tsx` sekarang membatasi `role !== "ADMIN" → redirect("/home")`, sehingga PENGURUS tidak bisa masuk. Rute di bawah `/home` membuat gate dilakukan per-halaman dan sesuai aturan `HomeLayoutComponent` untuk halaman protected.

Perubahan pendukung:

- `app/(protected)/home/gantt/page.tsx` — server component: `studentAccount()` (throw → redirect oleh `(protected)/layout.tsx`), `getCurrentUserRole()` → `canEdit`, `safeDb(() => getGanttTasks(defaultRange), [], "gantt list")` untuk ketahanan build, lalu render `<GanttPage initialTasks=... canEdit=... />`. **Tidak pakai** `generateStaticParams` / `revalidate` karena halaman membaca session.
- Menu navigasi: tambah item "Gantt" dengan ikon `ChartGantt` di komponen nav home yang relevan (`components/shared/navigation/nav-main-event.tsx` / sidebar) — visible untuk semua role login.
- Dokumentasi saat implementasi: `docs/plans/gantt-plan.md` (isi plan ini + status), `docs/file-placement.md` (feature, hooks, types, utils, server actions, schema, komponen field baru). `design-guideline.md` hanya diubah kalau ada token/component rule baru — targetnya **tidak ada perubahan** token.

---

## Security

- **Auth check server-side di semua action** — `authorizeGanttEditor()` dipanggil sebelum Zod parse dan sebelum query Prisma; client `canEdit` hanya untuk menyembunyikan UI, bukan jaminan.
- **Role check**: `ADMIN` + `PENGURUS` boleh create/update/reschedule/delete; `USER` hanya read; `getCurrentUserRole()` mengembalikan `"USER"` saat session gagal (fail-closed untuk mutasi).
- **Ownership**: bukan data pribadi — tidak ada pengecekan `userId === session.user.id`; yang dicek adalah role. `createdById` diisi dari session, bukan dari input client.
- **Validasi server**: semua input melewati Zod schema; tanggal di-refine `endDate >= startDate`; `assigneeId` diverifikasi ada di tabel `User` sebelum disimpan.
- **Minimal data**: DTO hanya field yang dipakai UI; tidak mengembalikan `password`, `email`, session, atau row `User` penuh. `assignee` cukup `{ id, name }`.
- **Toast error**: `"Forbidden"` untuk pelanggaran role, `fieldErrors` untuk input invalid, pesan generik untuk exception.

---

## Design Tokens

Memakai token yang sudah ada, tanpa hardcode hex/rgb dan tanpa menambah token baru:

| Token | Pemakaian di Gantt |
| --- | --- |
| `--bg`, `--surface` | Latar halaman dan kartu board |
| `--surface-hover`, `--surface-active` | Hover bar, state drag, header kolom aktif |
| `--border`, `--border-strong` | Grid line, garis baris, border bar |
| `--text-primary`, `--text-secondary`, `--text-disabled` | Label task, tanggal, empty state |
| `--accent` | Garis "hari ini", focus ring, kursor drag |
| `--success`, `--warning`, `--danger` | **Ikon/teks outline saja**: status done / in_progress / deadline; tidak ada bar berlatar warna |
| `--radius-card`, `--radius-control`, `--radius-chip` | Board, input, badge status |
| `--font-mono` | Tanggal, persentase progress, durasi hari |

Aturan visual: bar memakai latar `--surface-hover` dengan border `--border`; kategori ditandai dot + teks; progress ditampilkan sebagai angka mono + garis tipis netral (bukan colored fill); tidak ada shadow pada elemen statis; status badge outline netral + ikon; grid 8px; target sentuh minimal 44px untuk handle; mobile: toolbar wrap, pane kiri sticky, area timeline horizontal scroll.

---

## Testing Checklist

- [ ] Happy path: ADMIN buat kegiatan dengan rentang tanggal → bar muncul di posisi & span yang benar
- [ ] PENGURUS edit judul/status/progress/assignee → bar dan pane kiri ikut berubah
- [ ] Drag bar ke kanan/kiri → `rescheduleGanttTask` terpanggil, tanggal tersimpan setelah reload
- [ ] Resize handle kiri & kanan → hanya tanggal terkait yang berubah; validasi `end >= start` tetap berlaku
- [ ] Keyboard ArrowLeft/ArrowRight (Shift = 7 hari) → tanggal bergeser, fokus tetap di bar
- [ ] Unauthorized: USER tidak melihat tombol Tambah/Hapus **dan** jika action dipanggil manual → `error: "Forbidden"`
- [ ] Tamu → redirect ke `/login`
- [ ] Input invalid: judul kosong, tanggal terbalik, format tanggal salah → `fieldErrors` muncul di form
- [ ] Empty state: tidak ada task dalam range → teks `text-disabled` + satu CTA
- [ ] Range boundary: task mulai sebelum `from` / selesai setelah `to` → bar ter-clamp, tidak overflow
- [ ] Timezone: tanggal tersimpan sebagai `@db.Date`, tidak bergeser saat dibuka di timezone lain
- [ ] View Hari/Minggu/Bulan → jumlah kolom, label, dan snap drag sesuai tabel
- [ ] Optimistik update gagal → React Query rollback + toast error
- [ ] `pnpm lint` lolos
- [ ] `pnpm build` lolos
- [ ] Verifikasi produksi: `pnpm build && PORT=3111 pnpm start`, buka `/home/gantt` sebagai USER dan ADMIN (pastikan tidak 500 karena session + SSG)

---

## Urutan Implementasi

1. `docs/plans/gantt-plan.md` + update `docs/file-placement.md` **sebelum** menulis kode (AGENTS.md §1 & §3).
2. Prisma model + migration + generate.
3. `schemas/gantt.ts`, `types/gantt.ts`, `utils/gantt.ts` + `__tests__/gantt.test.ts`.
4. `server/data/gantt.ts`, `server/actions/gantt.ts`.
5. `hooks/use-gantt.ts`, `hooks/use-gantt-mutation.ts`, `hooks/use-gantt-drag.ts`.
6. `components/field/gantt-task-form.tsx` + komponen `features/gantt/components/*`.
7. Route `/home/gantt` + entri navigasi.
8. Lint → build → verifikasi `next start`, lalu tandai `status: done` di `docs/plans/gantt-plan.md`.
