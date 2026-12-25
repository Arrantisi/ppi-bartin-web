# Kabinet PPI Bartın — Plan

status: done

## Overview

Menambahkan fitur **Kabinet** di halaman publik untuk memperkenalkan struktur kepengurusan aktif PPI Bartın (1 kabinet aktif dengan Presidium + 9 departemen = 10 lini, 44 pengurus) beserta halaman portofolio lengkap tiap anggota dan fitur unduh PDF profesional:

1. **Section Kabinet di Landing Page (`/#kabinet`)**
   - Ditempatkan di `app/page.tsx` **tepat di bawah `StorySection`** (`StorySection` → `KabinetSection` → `FeaturesSection`).
   - Menampilkan **pohon (tree) struktur 10 lini kabinet (Presidium & 9 departemen) yang saling tersambung dengan pusat PPI Bartın** dalam bentuk **ilustrasi vektor 2D beranimasi** (Motion).
   - Node pusat menampilkan identitas **PPI Bartın**, bercabang ke **10 node lini/departemen** dengan garis penghubung beranimasi (*stroke dash* / titik paket cahaya), interaktif saat hover/klik/keyboard focus untuk menampilkan ringkasan singkat divisi terpilih, serta CTA menuju `/kabinet`.
2. **Navigasi Publik (`Navbar` & `Footer`)**
   - Menambahkan tautan **Kabinet** (`/kabinet`) di kapsul `Navbar` (desktop & mobile) dan di grup **Organisasi** pada `Footer`.
3. **Halaman Khusus Daftar Kabinet (`/kabinet`)**
   - Didesain ulang dari referensi tabel editorial: pemisah garis tipis `--landing-border` (tanpa kartu besar, tanpa shadow, dan **tanpa** slot ajakan `? You?`).
   - Kolom kiri menampilkan nomor urut mono, nama departemen/divisi, dan jumlah anggota; kolom kanan menampilkan grid **tombol anggota kompak** (avatar bulat/inisial + nama + jabatan + ikon panah `↗` yang muncul saat hover/focus).
   - Fase 1 memakai **data statis resmi PPI Bartın** berisi **10 lini (Presidium + 9 departemen, 44 pengurus)**:
     1. **Presidium** — 3 pengurus (Ketua, Wakil Ketua, Sekretaris Jenderal)
     2. **Departemen Sekretaris** — 2 pengurus
     3. **Departemen Keuangan & Ekonomi** — 4 pengurus (Kadep: Dinda Mahel Lhelga)
     4. **Departemen Akademik & Pelajar** — 4 pengurus
     5. **Departemen Agama** — 4 pengurus
     6. **Departemen Advokasi** — 4 pengurus
     7. **Departemen PSDM** — 4 pengurus
     8. **Departemen Media Kreatif** — 7 pengurus
     9. **Departemen BMB** — 7 pengurus
     10. **Departemen JK** — 5 pengurus
   - Dilengkapi aksen **vektor 2D beranimasi** di header halaman (`/kabinet`) yang selaras dengan `/berita` dan `/acara`.
4. **Halaman Portofolio Anggota (`/kabinet/[slug]`)**
   - Saat tombol anggota di `/kabinet` diklik, pengguna masuk ke halaman portofolio lengkap anggota tersebut yang berisi:
     - **Identitas:** foto/avatar, nama lengkap, jabatan, departemen/divisi, periode kabinet, jurusan, dan angkatan.
     - **Bio singkat.**
     - **Jenjang Pendidikan / Karir:** timeline terstruktur dari **SD → SMP → SMA/MA → Universitas** (nama institusi, tahun, jurusan/catatan opsional).
     - **Program Kerja & Kontribusi di PPI.**
     - **Pengalaman & Proyek.**
     - **Keahlian (Skills).**
     - **Tautan Sosial** (Instagram, LinkedIn, GitHub — hanya `https://`).
     - Navigasi ke anggota lain dalam departemen yang sama.
   - **Unduh PDF Profesional:** tombol **Unduh PDF** menghasilkan file `Portofolio-<Nama>-PPI-Bartin.pdf` secara langsung (direct download) menggunakan `jspdf` yang di-load secara *lazy* (`await import("jspdf")`) saat tombol diklik, menghasilkan dokumen A4 bergaya CV/portofolio profesional dengan teks vektor tajam (*selectable text*), header identitas rapi, dan pagination otomatis untuk konten panjang.
   - Dilengkapi state *anggota tidak ditemukan* dengan **vektor 2D beranimasi**.

---

## Database Model (Prisma)

**Fase 1 (Saat Ini): Tidak ada perubahan schema Prisma.**

Data disimpan secara statis dan terstruktur di `server/data/kabinet.ts` dengan tipe TypeScript terpusat di `types/kabinet.ts`.

> **Catatan Fase 2 (Opsional):** Bila kelak pengurus ingin mengelola kabinet langsung dari `/dashboard`, struktur statis ini dapat dipindahkan ke model Prisma `CabinetDivision` + `CabinetMember` tanpa mengubah kontrak komponen UI.

---

## Server Actions & Data Layer

Fase 1 bersifat *read-only* (publik, data statis), sehingga belum memerlukan `"use server"` mutation action.

| Function | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| `getAllKabinet` | `server/data/kabinet.ts` | — | `TKabinetDivision[]` | publik |
| `getKabinetMemberBySlug` | `server/data/kabinet.ts` | `slug: string` | `TKabinetMemberDetail \| null` | publik |
| `getKabinetSummary` | `server/data/kabinet.ts` | — | `TKabinetSummary` | publik |

### Struktur Tipe Data (`types/kabinet.ts`)

- `TKabinetEducation`: `level` (`"SD" | "SMP" | "SMA" | "Universitas" | string`), `institution`, `period`, `detail?`
- `TKabinetExperience`: `title`, `organization`, `period`, `description`
- `TKabinetSocial`: `platform` (`"instagram" | "linkedin" | "github" | "website"`), `label`, `url`
- `TKabinetMember`: `slug`, `name`, `role`, `divisionSlug`, `avatarUrl?`, `studyLevel`, `major`, `origin?`, `batch?`, `bio`, `education: TKabinetEducation[]`, `contributions: string[]`, `experiences: TKabinetExperience[]`, `skills: string[]`, `socials: TKabinetSocial[]`
- `TKabinetDivision`: `id`, `slug`, `code`, `name`, `shortName`, `description`, `order`, `members: TKabinetMember[]`

---

## Client Components & Vektor Animasi

### 1. Landing Page (`components/sections/`)

| File | Fungsi |
| --- | --- |
| `components/sections/kabinet-section.tsx` | Section full-bleed `/#kabinet` di `app/page.tsx` (sebelum `FaqSection`) dengan tata letak terpusat, judul Fraunces, info departemen aktif tanpa kotak border, dan CTA ke `/kabinet` |
| `components/sections/kabinet-illustration/kabinet-tree-vector.tsx` | **Vektor 2D beranimasi (Motion) terpusat tanpa border:** mengambang langsung di kanvas adaptif `--landing-bg` dengan pusat emblem resmi **PPI Bartın** tersambung ke **7 node medali departemen** (ikon vektor 2D unik per divisi), cincin koneksi antar-departemen, denyut radial, pulsa cahaya di cabang aktif, interaktif via hover/klik/keyboard, dan patuh `prefers-reduced-motion` |

### 2. Halaman Publik `/kabinet` & `/kabinet/[slug]` (`features/kabinet/components/`)

| File | Fungsi |
| --- | --- |
| `features/kabinet/components/kabinet-header-vector.tsx` | **Vektor 2D beranimasi (Motion):** aksen struktur organisasi / kartu anggota tersambung di header `/kabinet` |
| `features/kabinet/components/kabinet-directory.tsx` | Daftar editorial 7 departemen dengan pemisah garis tipis `--landing-border` (tanpa tombol `? You?`), kolom kiri label departemen, kolom kanan grid tombol anggota kompak |
| `features/kabinet/components/kabinet-member-button.tsx` | Tombol anggota kompak (`Link` ke `/kabinet/[slug]`): avatar bulat/inisial + nama + panah `↗` saat hover/focus, efek permukaan `--landing-surface`, keyboard accessible |
| `features/kabinet/components/member-portfolio-page.tsx` | Halaman portofolio `/kabinet/[slug]`: breadcrumb, header identitas + tombol **Unduh PDF**, bio, timeline jenjang pendidikan (SD–SMP–SMA–Universitas), kontribusi/proker, pengalaman/proyek, keahlian, tautan sosial, dan rekan satu departemen |
| `features/kabinet/components/member-portfolio-pdf-button.tsx` | Tombol **Unduh PDF** yang memuat generator PDF (`utils/kabinet-pdf.ts`) secara *lazy* untuk mengunduh file A4 `Portofolio-<Nama>-PPI-Bartin.pdf` + feedback toast `sonner` |
| `features/kabinet/components/member-missing-vector.tsx` | **Vektor 2D beranimasi (Motion):** ilustrasi kartu profil kosong untuk state anggota tidak ditemukan |

### 3. Shared Types & Utils (Root Level sesuai `AGENTS.md §4`)

- `types/kabinet.ts` — seluruh tipe data kabinet & portofolio
- `utils/kabinet.ts` — helper murni (`getMemberInitials`, `formatPortfolioFilename`, `isSafeHttpsUrl`, `normalizePdfText`)
- `utils/kabinet-pdf.ts` — generator PDF A4 profesional berbasis `jspdf` (di-import dinamis saat tombol diklik agar tidak membebani bundle awal)

### 4. Navigasi, SEO & Dependency

- `package.json` — tambah dependency `jspdf` untuk direct download PDF profesional
- `components/sections/navbar.tsx` — tambah `{ label: "Kabinet", href: "/kabinet" }` di `navLinks`
- `components/sections/footer.tsx` — tambah link **Kabinet** (`/kabinet`) di grup **Organisasi**
- `app/sitemap.ts` — daftarkan `/kabinet` dan seluruh `/kabinet/[slug]`

---

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/` (`/#kabinet`) | publik | Landing (`Navbar` + sections + `Footer`) |
| `/kabinet` | publik | `app/(public)/layout.tsx` (tamu: `Navbar`+`Footer`, login: `HomeLayoutComponent`) |
| `/kabinet/[slug]` | publik | `app/(public)/layout.tsx` (tamu: `Navbar`+`Footer`, login: `HomeLayoutComponent`) |

> **Catatan Teknis Penting (`docs/file-placement.md`):** Karena `app/(public)/layout.tsx` memanggil `auth.api.getSession({ headers: await headers() })`, route `/kabinet/[slug]/page.tsx` **tidak boleh** mengekspor `generateStaticParams` agar tidak memicu error `DYNAMIC_SERVER_USAGE` (HTTP 500) pada production build.

---

## Security

- **Whitelist data publik:** Hanya field publik di `types/kabinet.ts` yang disimpan dan ditampilkan.
- **Tidak ada data sensitif:** Tidak menampilkan alamat email pribadi, tanggal lahir lengkap, `nomorSiswa`, alamat rumah, nomor telepon pribadi, atau data akun internal user di halaman publik maupun PDF.
- **Validasi slug:** `getKabinetMemberBySlug(slug)` mencocokkan slug secara ketat terhadap daftar statis; jika tidak ditemukan, merender tampilan state kosong yang aman.
- **Tautan eksternal aman:** Semua URL sosial divalidasi hanya menerima skema `https://` (`isSafeHttpsUrl`) dan dibuka dengan `rel="noopener noreferrer" target="_blank"`.

---

## Design Tokens

Seluruh warna komponen dan SVG vektor wajib memakai CSS variables tanpa hardcode hex/rgb (mengikuti `design-guideline.md`):

- **Permukaan & Latar:** `--landing-bg`, `--landing-surface`, `--landing-border`, kelas `.landing-grain`
- **Teks:** `--landing-fg`, `--landing-fg-soft`, `--landing-cream-muted`
- **Aksen & Vektor:** `--landing-burgundy`, `--landing-burgundy-hover`, `--landing-burgundy-deep`, `--landing-cream`, `--landing-ink`, `--landing-lamp-glow`, `--landing-lamp-bright`, `--landing-leaf`, `--landing-leaf-light`, `--landing-stage-bg`, `--landing-stage-surface`
- **Tipografi:** Fraunces (`font-display`) untuk judul editorial, Inter (`font-sans`) untuk nama & isi, JetBrains Mono (`font-mono`) untuk nomor urut, tahun jenjang pendidikan, label divisi/eyebrow, dan metadata
- **Aturan visual:** Tanpa shadow statis, border tipis 1px `--landing-border`, ikon dari `@tabler/icons-react`, semua animasi vektor mematuhi `prefers-reduced-motion`

---

## Testing Checklist

- [x] Happy path: Section tree kabinet di `/` muncul tepat sebelum `FaqSection`, 7 departemen tersambung ke pusat PPI Bartın, animasi halus dan interaktif di desktop & mobile
- [x] Happy path: Klik **Kabinet** di `Navbar` / `Footer` / CTA landing membuka `/kabinet`
- [x] Happy path: Halaman `/kabinet` menampilkan 7 departemen (masing-masing 2–4 tombol anggota kompak, tanpa tombol `? You?`), tampilan rapi di mode terang & gelap
- [x] Happy path: Klik tombol anggota membuka `/kabinet/[slug]` dengan portofolio lengkap termasuk timeline jenjang pendidikan (SD–SMP–SMA–Universitas)
- [x] Happy path: Klik tombol **Unduh PDF** langsung mengunduh file `Portofolio-<Nama>-PPI-Bartin.pdf` yang rapi, terstruktur, dan teksnya bisa diseleksi
- [x] Invalid slug: Akses `/kabinet/slug-tidak-ada` menampilkan ilustrasi vektor *tidak ditemukan* + tombol kembali ke `/kabinet`
- [x] Aksesibilitas: Navigasi keyboard (Tab/Enter/Space) berfungsi pada node tree, tombol anggota, dan tombol unduh PDF; animasi berhenti saat `prefers-reduced-motion: reduce`
- [x] Unit test: `__tests__/kabinet.test.ts` menguji helper murni di `utils/kabinet.ts`
- [x] Verifikasi produksi: `pnpm lint` lolos, `pnpm build` lolos, dan `pnpm start` mengembalikan HTTP 200 untuk `/`, `/kabinet`, dan `/kabinet/<slug>`
