# Self-Hosted Fonts — Plan

status: done

## Overview

Build gagal acak dengan error `Module not found: Can't resolve '@vercel/turbopack-next/internal/font/google/font'` / `next/font/google queries have exactly one entry`. Penyebabnya: Google Fonts kadang mengembalikan URL font tanpa ekstensi (`/l/font?kit=...&skey=...&v=...`) yang tidak bisa diparse Turbopack (vercel/next.js#99114).

Solusi: font Inter dan JetBrains Mono di-self-host sebagai file `.woff2` di repo dan dimuat dengan `next/font/local`, sehingga build tidak lagi bergantung pada fetch Google Fonts.

## Database Model (Prisma)

Tidak ada perubahan database.

## Server Actions

Tidak ada server action baru.

## Client Components

Tidak ada komponen client baru. Perubahan hanya di `app/layout.tsx`.

## Routes

Tidak ada route baru.

## Security

Tidak ada data user yang terlibat. File font bersifat publik dan berlisensi SIL OFL.

## Design Tokens

- `--font-inter` / `--font-sans`: Inter, weight 400–700 (variable font).
- `--font-mono`: JetBrains Mono, weight 400–500 (variable font).

## Perubahan

- `public/fonts/inter-latin-var.woff2` — Inter latin variable.
- `public/fonts/jetbrains-mono-latin-var.woff2` — JetBrains Mono latin variable.
- `public/fonts/LICENSE-*.txt` — lisensi OFL.
- `app/layout.tsx` — `next/font/google` diganti `next/font/local`, variable name tetap sama.

## Testing Checklist

- [x] Build sukses tanpa fetch Google Fonts
- [x] Font Inter dan JetBrains Mono tetap termuat
- [x] Tidak ada error lint
