# Pemilihan — Visibilitas Anggota & Toggle Admin Plan

status: done

## Overview

Mengganti feature flag env `NEXT_PUBLIC_ELECTION_ENABLED` dengan pengaturan on/off yang disimpan di database dan hanya bisa diubah ADMIN dari `/dashboard/settings`.

Saat OFF:
- Anggota biasa tidak melihat banner, menu, maupun halaman `/home/pemilihan`.
- ADMIN dan KPU tetap bisa melihat dan mengelola pemilihan lewat `/home/kelola-pemilihan` dan `/dashboard/pemilihan`.
- Semua notifikasi push pemilihan ditekan (tidak dikirim) saat status pemilihan berubah atau hasil dipublikasikan.
- Voting anggota (`castVote`) ditolak.

Saat ON:
- Modul pemilihan tampil ke anggota seperti sebelumnya dan notifikasi berjalan normal.

## Database Model (Prisma)

```prisma
model ElectionSetting {
  id        Int      @id @default(1)
  enabled   Boolean  @default(false)
  updatedAt DateTime @updatedAt

  @@map("election_setting")
}
```

Migration: `prisma/migrations/20261231170000_add_election_setting/migration.sql` — membuat tabel singleton dan seed baris `id=1, enabled=false`.

## Server Actions

| Action             | Path                            | Input                  | Output                          | Auth  |
| ------------------ | ------------------------------- | ---------------------- | ------------------------------- | ----- |
| setElectionEnabled | server/actions/pemilihan-ketua.ts | { enabled: boolean } | TServerPrompt<{ enabled: boolean }> | ADMIN |

## Server Data

- `server/data/election-setting.ts` — `getElectionSetting`, `isElectionEnabledForMembers`, `isElectionVisibleToCurrentUser` (React.cache).

## Client Components

- `features/dashboard/components/election-visibility-card.tsx` — kartu mandiri di `/dashboard/settings` berisi status pill (`Tampil`/`Tersembunyi`), switch on/off, dan daftar dampak dinamis terhadap anggota. Hanya ADMIN yang bisa mengubah.
- `features/dashboard/settings-page.tsx` — grid pengaturan admin yang memuat kartu pemilihan, tema, notifikasi, dan bantuan.
- Update `features/home/home-page.tsx`, `features/pemilihan-ketua/pemilihan-home-banner.tsx`, `features/account/profile/tab-pengaturan.tsx`, `components/sidebar/app-sidebar.tsx`, `components/notification-alert.tsx`, `hooks/use-pemilihan-ketua.ts`.

## Routes

| URL                        | Akses                                | Layout                     |
| -------------------------- | ------------------------------------ | -------------------------- |
| /dashboard/settings        | ADMIN                                | DashboardLayout            |
| /home/pemilihan            | ADMIN, KPU, anggota (hanya saat ON)  | PemilihanLayout            |
| /home/kelola-pemilihan     | ADMIN, KPU                           | HomeLayoutComponent        |
| /dashboard/pemilihan       | ADMIN                                | DashboardLayout            |

## Security

- Toggle hanya bisa diubah lewat server action `setElectionEnabled`; cek role `ADMIN` di server.
- Input divalidasi Zod (`setElectionEnabledSchema`).
- Data member (`getElections`, `getElectionBySlug`, `getElectionById`, `getCandidates`, `getMyElectionState`, `getResults`) dibatasi saat OFF kecuali ADMIN/KPU.
- `castVote` ditolak saat OFF.
- Upload aset calon tetap dibatasi role ADMIN/KPU tanpa bergantung pada toggle.

## Design Tokens

Memakai komponen `Card` dan `Switch` yang sudah ada di UI kit serta token tema yang berlaku di `/dashboard/settings`.

## Testing Checklist

- [ ] Admin bisa mengubah toggle di `/dashboard/settings`; KPU dan anggota tidak bisa mengakses/mengubahnya.
- [ ] Saat OFF: anggota tidak melihat banner/menu dan diarahkan dari `/home/pemilihan`.
- [ ] Saat OFF: ADMIN/KPU tetap bisa membuka `/home/kelola-pemilihan` dan `/dashboard/pemilihan`.
- [ ] Saat OFF: perubahan status/publikasi hasil tidak mengirim push notification.
- [ ] Saat ON: tampilan anggota dan notifikasi kembali normal.
- [x] `pnpm lint` dan `pnpm build` lolos.
