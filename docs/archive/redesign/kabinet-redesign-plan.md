# Redesign Halaman `/kabinet` (Organigram Interaktif & Avatar Vektor) — Plan

status: done

## Overview

Meredesain halaman publik `/kabinet` agar struktur kepengurusan aktif **Kabinet Suarasa (2026/2027)** PPI Bartın (Presidium + 9 departemen = 10 lini, 44 pengurus) terasa hidup, interaktif, dan selaras dengan tema visual **Merah Maroon Suarasa** (`#811814` / `#7C1516`) + emas hangat tanpa kesan kaku/generik:

1. **Peta Organigram Interaktif Terbuka — Identitas Merah Maroon Suarasa**
   - **Kanvas Terbuka Tanpa Border Pembungkus:** Peta mengambang langsung di kanvas `--landing-bg` dengan cahaya ambient maroon hangat serta diapit ilustrasi vektor 2D beranimasi interaktif (pesawat kertas + daun laurel di kiri, amplop bersegel lilin + tunas pot kayu di kanan).
   - **Puncak Presidium, Emblem Unik & Kabel Beranimasi:** Node unggulan **Presidium** di bagian atas dengan emblem vektor unik + tumpukan mini avatar 3 pimpinan inti, dihubungkan oleh **kabel kurva S organik beranimasi** (pulsa cahaya `--landing-lamp-glow` mengalir di jalur aktif + riak port melingkar, selaras dengan `KabinetTreeVector`) menuju 9 node departemen dan relai antar-baris di bawahnya.
   - **Tactile Card UX & Suarasa Maroon Highlight:** Node aktif berbalik menjadi kartu **Merah Maroon Suarasa (`--landing-burgundy`) + teks emas hangat (`--landing-lamp-bright`)** dengan *stamp offset* tinta, kemiringan organik halus, pegas klik/hover (*spring physics*), emblem vektor 2D unik (`DivisionEmblemBadge`), navigasi tombol panah keyboard (`↑ ↓ ← →`), serta tombol **Kenalan Acak** (*mystery roll*) yang menyorot pengurus terpilih dengan kartu maroon penuh.
   - **9 Node Departemen:** Grid 3×3 di desktop (2 kolom di mobile/tablet) yang dapat diklik atau dinavigasi lewat keyboard (`Tab` / `Enter` / `Space`), menampilkan nomor urut mono (`02`–`10`), nama departemen, jumlah pengurus, dan nama Kepala Departemen.
   - **Panel Anggota Terpilih:** Mengklik node BPH atau departemen mana pun langsung menampilkan daftar anggota lini tersebut secara halus (Motion `AnimatePresence`, patuh `prefers-reduced-motion`), dilengkapi tombol navigasi `Sebelumnya` / `Berikutnya`, mode `Tampilkan Semua`, serta sinkronisasi URL hash (`/kabinet#<slug>`).
2. **Pencarian Real-Time**
   - Kolom pencarian di bagian atas halaman yang menyaring seluruh 45 pengurus secara instan berdasarkan **nama**, **jabatan**, **jurusan**, **jenjang studi (`S1`/`TÖMER`)**, **asal daerah**, atau **nama departemen** (tidak sensitif huruf besar/kecil dan diakritik seperti `İ` / `Ö`).
   - Dilengkapi jumlah hasil, tombol reset cepat, dan state kosong beranimasi (`MemberMissingVector`) jika tidak ada kecocokan.
3. **Kartu Profil Informatif + Avatar Ilustrasi Vektor 2D Sesuai Jenis Kelamin**
   - Setiap pengurus dilengkapi field `gender: "male" | "female"` pada data kabinet.
   - Komponen `MemberGenderAvatar` merender foto asli jika `avatarUrl` tersedia, atau **avatar ilustrasi potret vektor 2D** bergaya editorial PPI Bartın (`--landing-*` tokens, tanpa hardcode warna) yang **sesuai jenis kelamin** dan bervariasi secara deterministik berdasarkan `slug` (variasi aksen warna busana/hijab, gaya rambut/drape, dan kacamata opsional).
   - Kartu profil informatif di `/kabinet` menampilkan avatar vektor, badge jabatan berhierarki (outline style), nama lengkap, jenjang studi (`S1`/`TÖMER`), jurusan, dan asal daerah, lalu menaut ke halaman portofolio `/kabinet/[slug]`.
   - `MemberGenderAvatar` juga dipakai di `/kabinet/[slug]` (header portofolio & rekan satu departemen) agar pengalaman visual konsisten menyeluruh.

---

## Database Model (Prisma)

Tidak ada perubahan schema Prisma (Fase 1 tetap memakai data statis resmi di `server/data/kabinet.ts`).

---

## Server Actions & Data Layer

Tidak ada server action mutasi baru; layer data tetap *read-only* di `server/data/kabinet.ts`.

| Function | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| `getAllKabinet` | `server/data/kabinet.ts` | — | `TKabinetDivision[]` | publik |
| `getKabinetMemberBySlug` | `server/data/kabinet.ts` | `slug: string` | `TKabinetMemberDetail \| null` | publik |
| `getKabinetSummary` | `server/data/kabinet.ts` | — | `TKabinetSummary` | publik |

### Pembaruan Tipe & Pure Utils (Root Level)

- `types/kabinet.ts` — tambah `TKabinetGender = "male" | "female"` dan field `gender: TKabinetGender` pada `TKabinetMember`.
- `utils/kabinet.ts` — tambah pure helpers:
  - `getAvatarVariantIndex(slug: string, variantCount: number): number` — pemilih variasi avatar vektor deterministik (bebas hydration mismatch).
  - `filterKabinetMembers(divisions: TKabinetDivision[], query: string)` — pencarian real-time lintas nama, jabatan, jurusan, jenjang, asal daerah, dan departemen (normalisasi diakritik).
  - `isLeadershipRole(role: string): boolean` — penanda hierarki badge jabatan (`Ketua`, `Wakil Ketua`, `Sekretaris Jenderal`, `Kepala Departemen`).

---

## Client Components

| File | Fungsi |
| --- | --- |
| `features/kabinet/components/member-gender-avatar.tsx` | Avatar ilustrasi potret vektor 2D sesuai `gender` (`male` / `female`) dengan variasi deterministik bertoken `--landing-*` + dukungan fallback otomatis ke `avatarUrl` jika kelak foto asli ditambahkan |
| `features/kabinet/components/kabinet-member-card.tsx` | Kartu profil informatif untuk `/kabinet`: `MemberGenderAvatar`, badge jabatan outline, nama lengkap, jenjang (`S1`/`TÖMER`), jurusan, asal daerah, badge departemen opsional saat mode pencarian, dan panah `↗` |
| `features/kabinet/components/kabinet-organigram.tsx` | Organigram interaktif terbuka (tanpa kotak border pembungkus) untuk `/kabinet`: kolom pencarian real-time, bagan hierarki BPH → 9 departemen, panel anggota departemen terpilih, navigasi prev/next, mode lihat semua, dan dukungan URL hash |
| `features/kabinet/components/kabinet-organigram-cables.tsx` | Aksen vektor 2D beranimasi di sisi kiri/kanan BPH (`OrganigramLeftFlankVector`, `OrganigramRightFlankVector`) dan kabel kurva S + pulsa cahaya mengalir (`OrganigramPrimaryCables`, `OrganigramRowCables`) |
| `features/kabinet/components/kabinet-member-button.tsx` | Diperbarui memakai `MemberGenderAvatar` untuk daftar rekan satu departemen di `/kabinet/[slug]` |
| `features/kabinet/components/member-portfolio-page.tsx` | Diperbarui memakai `MemberGenderAvatar` pada header identitas `/kabinet/[slug]` |

---

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/kabinet` | publik | `app/kabinet/layout.tsx` (`Navbar` + `Footer`, konsisten untuk tamu maupun user login) |
| `/kabinet/[slug]` | publik | `app/kabinet/layout.tsx` (`Navbar` + `Footer`, konsisten untuk tamu maupun user login) |

---

## Security

- Tetap hanya menampilkan field publik (nama, jabatan, departemen, jenjang studi, jurusan, asal daerah, bio peran).
- Email pribadi dan tanggal lahir lengkap tetap tidak disimpan/diekspos di kode maupun HTML publik.
- Pencarian berjalan murni di client atas data publik yang sudah di-whitelist; tidak ada query dinamis ke DB atau evaluasi regex dari input user.

---

## Design Tokens

Seluruh komponen dan SVG avatar wajib memakai CSS variables tanpa hardcode hex/rgb (sesuai `design-guideline.md`):

- `--accent: #7c1516`, `--accent-hover: #961c1d` (Merah Maroon Suarasa tanpa nuansa ungu)
- `--landing-burgundy: #811814`, `--landing-burgundy-hover: #9b1e19`, `--landing-burgundy-deep: #560d0b`
- `--landing-bg`, `--landing-surface`, `--landing-border`, `.landing-grain`
- `--landing-fg`, `--landing-fg-soft`, `--landing-cream`, `--landing-cream-soft`, `--landing-cream-muted`, `--landing-ink`
- `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`, `--landing-lamp-glow`, `--landing-lamp-bright`, `--landing-leaf`, `--landing-leaf-light`, `--landing-leaf-bright`, `--landing-wood`
- Tipografi: Fraunces (`font-display`), Inter (`font-sans`), JetBrains Mono (`font-mono`)
- Tanpa shadow pada elemen statis, badge status/jabatan bergaya outline, ikon `@tabler/icons-react`, patuh `prefers-reduced-motion`

---

## Testing Checklist

- [x] Happy path: `/kabinet` menampilkan organigram BPH di puncak yang terhubung ke 9 departemen di bawahnya
- [x] Happy path: Klik node BPH atau salah satu dari 9 departemen memperbarui panel anggota dengan kartu profil informatif (avatar sesuai jenis kelamin, jabatan, jenjang, jurusan, asal daerah)
- [x] Happy path: Pencarian real-time menemukan pengurus berdasarkan nama, jurusan, asal daerah, jenjang (`TÖMER`/`S1`), atau nama departemen; query tidak cocok menampilkan state kosong + tombol reset
- [x] Happy path: Akses `/kabinet#media-kreatif` otomatis memilih departemen Media Kreatif pada organigram
- [x] Happy path: Klik kartu anggota membuka `/kabinet/[slug]` dengan avatar vektor sesuai gender yang konsisten
- [x] Aksesibilitas: Input pencarian berlabel semantik, node organigram bisa diakses via keyboard (`Tab`/`Enter`/`Space`), animasi menghormati `prefers-reduced-motion`
- [x] Unit test: `__tests__/kabinet.test.ts` menguji `filterKabinetMembers`, `getAvatarVariantIndex`, `isLeadershipRole`, dan kelengkapan `gender` 45 pengurus
- [x] Verifikasi produksi: `pnpm lint` lolos, `pnpm build` lolos, dan `next start` mengembalikan HTTP 200 untuk `/kabinet` dan `/kabinet/[slug]`
