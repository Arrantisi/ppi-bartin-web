# Home Pemilihan & Customer Service Redesign — Plan

status: done

## Overview

Menyelaraskan seluruh halaman pemilih di `/home/pemilihan` (`/home/pemilihan`, `/home/pemilihan/[slug]`, `/home/pemilihan/[slug]/terima-kasih`, `/home/pemilihan/[slug]/hasil`) dan halaman bantuan `/home/profile/customer-service` dengan bahasa visual portal PPI Bartın terbaru (palet adaptif Light/Dark `--landing-*`: Soft Black / Butter Cream / Burgundy, tipografi Fraunces, kartu `border-2 border-landing-border`, tombol pill burgundy, dan ilustrasi vektor 2D beranimasi pada empty state pemilihan).

## Database Model (Prisma)

Tidak ada perubahan schema Prisma.

## Server Actions

| Action | Path | Input | Output | Auth |
| ------ | ---- | ----- | ------ | ---- |
| — | — | — | — | — |

Tidak ada server action baru. `castVote` dan `customerService` tetap menggunakan implementasi existing.

## Client Components

| File | Perubahan |
| ---- | --------- |
| `features/pemilihan-ketua/pemilihan-empty-vector.tsx` | Baru: ilustrasi vektor 2D beranimasi kotak suara butter cream & burgundy untuk state "Belum ada pemilihan" (menghormati `useReducedMotion()`, 100% token `--landing-*`). |
| `features/pemilihan-ketua/election-ui.tsx` | `BackLink` pill landing, `Notice` berbingkai `border-2 border-landing-border bg-landing-surface/75`, `InfoList` bertoken landing. |
| `features/pemilihan-ketua/voting-deadline.tsx` | Kartu tenggat & sisa waktu voting berbingkai `border-2 border-landing-border bg-landing-surface/75` dengan teks & pembatas `--landing-*`. |
| `features/pemilihan-ketua/ballot.tsx` | Surat suara bertoken landing: kartu calon `border-2 border-landing-border bg-landing-surface/75`, status terpilih burgundy (`border-landing-burgundy ring-1 ring-landing-burgundy`), radio centang burgundy + cream, panel kirim suara & banner QR bertoken landing. |
| `features/pemilihan-ketua/result-summary.tsx` | Ringkasan hasil & bar perolehan suara bertoken landing (bar pemenang `bg-success`, calon lain `bg-landing-burgundy/75`). |
| `features/pemilihan-ketua/pemilihan-page.tsx` | Eyebrow pill `Pemilihan Ketua · PPI Bartın`, judul Fraunces, empty state dengan `PemilihanEmptyVector`, skeleton & tombol pill landing. |
| `features/pemilihan-ketua/pemilihan-detail-page.tsx` | Header Fraunces, `StatePanel` berbingkai landing, skeleton bertoken landing. |
| `features/pemilihan-ketua/terima-kasih-page.tsx` | Header konfirmasi Fraunces + ikon centang berbingkai, tombol pill burgundy. |
| `features/pemilihan-ketua/hasil-page.tsx` | Header hasil Fraunces + subtitle mono/muted, skeleton & tombol pill landing. |
| `features/customer-service/customer-service-page.tsx` | Dibungkus `HomeLayoutComponent`, header editorial dengan tombol kembali pill ke `/home/profile`, eyebrow `Bantuan · Customer Service`, judul Fraunces, dan kartu form berbingkai landing. |
| `features/customer-service/components/customer-service-form.tsx` | Field label, Select, Textarea, dropzone UploadThing, preview foto, dan tombol kirim pill burgundy bertoken `--landing-*`. |

## Routes

| URL | Akses | Layout |
| --- | ----- | ------ |
| /home/pemilihan | student (protected) | HomeLayoutComponent |
| /home/pemilihan/[slug] | student (protected) | HomeLayoutComponent |
| /home/pemilihan/[slug]/terima-kasih | student (protected) | HomeLayoutComponent |
| /home/pemilihan/[slug]/hasil | student (protected) | HomeLayoutComponent |
| /home/profile/customer-service | student (protected) | HomeLayoutComponent |

## Security

- Tidak ada perubahan auth, eligibility check, QR scan verification, maupun validasi Zod (`customerServiceSchema`).
- Seluruh alur voting rahasia, konfirmasi dialog sebelum kirim suara, dan batas upload lampiran (maks 5 foto, 4MB) dipertahankan persis.

## Design Tokens

- Permukaan & teks adaptif Light/Dark: `--landing-bg`, `--landing-surface`, `--landing-fg`, `--landing-fg-soft`, `--landing-cream-muted`, `--landing-border`.
- Aksen & ilustrasi: `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-cream`, `--landing-cream-soft`, `--landing-ink`, `--landing-lamp-glow`, `--landing-lamp-bright`, `--landing-leaf-light`.
- Semantik: `--success`, `--warning`, `--danger`, `--info`, `--destructive`.
- Tanpa warna hex/rgb hardcoded.

## Testing Checklist

- [ ] `/home/pemilihan` tampil rapi di Light Mode & Dark Mode (baik saat ada pemilihan maupun empty state)
- [ ] Alur memilih calon di `Ballot` (buka kartu, pilih, batal, konfirmasi kirim suara, scan QR bila aktif) berfungsi normal
- [ ] `/home/pemilihan/[slug]/terima-kasih` dan `/home/pemilihan/[slug]/hasil` tampil selaras
- [ ] `/home/profile/customer-service` tampil di dalam `HomeLayoutComponent`, form validasi, upload foto, dan submit berfungsi normal
- [ ] Tidak ada warna hex/rgb hardcoded
- [ ] `pnpm lint` dan `pnpm build` lolos
