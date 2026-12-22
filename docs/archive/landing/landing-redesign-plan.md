# Landing Page Redesign — Plan

status: done

## Overview

Halaman utama `/` sebelumnya memakai satu hero besar yang menggabungkan lima section, dengan gaya yang belum konsisten dengan frame editorial. Redesign ini memakai block gratis dari registry `@efferd` dengan arah **Editorial bersih**: frame `max-w-5xl`, border vertikal, pemisah antar-section, tipografi tenang, dan aksen warna hanya pada status.

Tujuan:

- Menyusun ulang landing page menjadi section yang jelas dan mudah dirawat.
- Memakai block efferd sebagai titik awal, lalu menyesuaikannya ke design token project.
- Mempertahankan seluruh fungsi: berita, agenda, transparansi keuangan, login, dan theme toggle.
- Menghapus ketergantungan pada gambar remote efferd dan ikon/brand efferd.

Block yang dipakai sebagai referensi (free, style `base-luma`, ikon Tabler). Kode block diadaptasi, tidak disalin mentah; aset remote dan logo efferd tidak dipakai.

| Section | Block referensi |
| --- | --- |
| Header | `header-1` |
| Hero | `hero-3` |
| Fitur | `features-1` |
| Berita | `blogs-2` |
| FAQ | `faqs-1` |
| Contact | `contact-2` |
| CTA | `cta-3` |
| Footer | `footer-2` |

> Update 2026-12-20 — Mode terang/gelap: seluruh token landing kini adaptif terhadap tema aktif (lihat `docs/archive/ui-infra/theme-mode-plan.md` dan `design-guideline.md`). Permukaan, border, teks, serta ilustrasi memakai token adaptif; kanvas ilustrasi gelap tetap memakai token stage/bright agar kontras terjaga di kedua tema.

## Database Model (Prisma)

Tidak ada perubahan schema. Landing page tetap memakai query berita/acara yang sudah ada dan tautan Google Sheets untuk keuangan.

## Server Actions

Tidak ada server action baru.

| Action | Path | Input | Output | Auth |
| --- | --- | --- | --- | --- |
| - | - | - | - | - |

## Client Components

| File | Perubahan |
| --- | --- |
| `app/page.tsx` | Komposisi baru: navbar, frame editorial `max-w-5xl`, section berurutan, footer. |
| `app/(public)/layout.tsx` | Hapus `pt-16` karena navbar sekarang sticky dan sudah berada di alur halaman. |
| `components/sections/navbar.tsx` | Rewrite dari `header-1`: logo PPI, nav publik, theme toggle, CTA masuk, menu mobile inline (bukan portal). |
| `components/sections/hero.tsx` | Rewrite dari `hero-3`: hero kiri-aligned, badge, dua CTA, preview portal lokal tanpa angka keuangan palsu. |
| `components/sections/story-section.tsx` | Baru: dua kolom editorial untuk cerita "Dibuat oleh mahasiswa". |
| `components/sections/features-section.tsx` | Baru dari `features-1`: empat fitur dengan pemisah grid. |
| `components/sections/news-events-section.tsx` | Baru: berita live via `FrameNews`, agenda ringkas via data event, skeleton, dan empty state. |
| `components/sections/finance-section.tsx` | Restyle mengikuti frame editorial; isi dan tautan sheet tetap. |
| `components/sections/faq-section.tsx` | Baru dari `faqs-1`: accordion FAQ anggota, konten disesuaikan ke PPI Bartın. |
| `components/sections/contact-section.tsx` | Baru dari `contact-2`: tiga kanal kontak nyata (Instagram, Bantuan Portal, Agenda). |
| `components/sections/cta-section.tsx` | Baru dari `cta-3`: CTA berbingkai dengan `DecorIcon`. |
| `components/sections/footer.tsx` | Rewrite dari `footer-2`: logo, deskripsi, Instagram, kolom tautan, theme toggle. |
| `components/ui/accordion.tsx` | Komponen accordion (Base UI + Tabler chevron) untuk section FAQ. |
| `components/efferd/decor-icon.tsx` | Satu-satunya helper Efferd yang dipakai; helper `portal`/`grid-filler`/`full-width-divider` dihapus karena tidak dipakai. |
| `hooks/use-scroll.ts` | State scroll dengan hysteresis untuk border/bg header sticky. |

## Routes

| URL | Akses | Layout |
| --- | --- | --- |
| `/` | publik | `app/layout.tsx` + navbar/footer landing |
| `/berita`, `/acara`, `/login` | publik | `app/(public)/layout.tsx` (navbar/footer ikut diperbarui) |

## Security

- Tidak ada data sensitif baru yang dikirim ke client.
- Berita/acara publik tetap memakai hook yang sudah ada; tidak ada data admin.
- Tautan Google Sheets tetap `target="_blank"` + `rel="noopener noreferrer"`, dibaca lewat `env.NEXT_PUBLIC_FINANCE_SHEET_URL`.
- Tidak ada perubahan auth. Link masuk tetap `/home` dan dilindungi layout protected.

## Design Tokens

- `--bg`, `--surface`, `--surface-hover`, `--border`, `--text-primary`, `--text-secondary`, `--text-disabled`.
- Aksen: `--success`, `--warning`, `--danger` hanya untuk status/ikon.
- Radius: `--radius-card` (`rounded-[10px]`), `--radius-control`, `--radius-chip`.
- Tanpa shadow pada elemen statis. Tanpa hardcode hex/rgb baru.
- Font: Inter (`--font-sans`) + JetBrains Mono (`--font-mono`).
- Ikon: `@tabler/icons-react`.

## Testing Checklist

- [x] Happy path: hero tampil, CTA masuk berfungsi, berita/acara live tampil.
- [x] Loading state berita/acara menampilkan skeleton (cek dev log query 2–3 dtk + render skeleton).
- [x] Empty state berita/acara tersedia dengan CTA ke halaman daftar.
- [x] Dark mode: seluruh section tetap terbaca (screenshot light + dark).
- [x] Mobile: menu nav bisa dibuka/tutup via tombol; tombol memiliki `aria-expanded` dan `aria-controls`.
- [x] Unauthorized: `/home` tetap diproteksi layout `(protected)`.
- [x] Tautan sheet keuangan membuka tab baru dengan `rel="noopener noreferrer"`.
- [x] FAQ accordion bisa dibuka/tutup, keyboard-accessible, dan konten sesuai portal PPI Bartın.
- [x] Contact section menampilkan kanal nyata (Instagram, Bantuan Portal, Agenda) dengan tautan yang benar.
- [x] `pnpm lint` dan `pnpm build` lolos.

## Update: Hero Ilustrasi Vektor 2D Beranimasi

Hero section pada `/` dirancang ulang dengan lampu gantung vektor 2D di atas judul Fraunces di tengah dan ilustrasi vektor 2D flat beranimasi di bawahnya (alur info grup chat tercecer → garis putus-putus beranimasi → mockup HP Portal PPI Bartın) dalam palet soft black, butter cream, dan burgundy disertai tekstur grain dan partikel. Lihat detail lengkap di [`docs/archive/landing/landing-hero-illustration-plan.md`](./landing-hero-illustration-plan.md).

## Update: Navbar Palet Landing (Soft Black, Butter Cream, Burgundy)

`components/sections/navbar.tsx` diselaraskan dengan palet hero (`--landing-*`) dan wordmark Fraunces, kapsul navigasi tengah, tombol pill burgundy, serta menu mobile beranimasi. Lihat detail lengkap di [`docs/archive/landing/landing-navbar-plan.md`](./landing-navbar-plan.md).

## Update: Story Section Satu Layar + Vektor 2D Perjalanan Bartın

`components/sections/story-section.tsx` dirancang ulang menjadi satu layar utuh (`min-h-[calc(100svh-3.5rem)]`, full-bleed `--landing-bg` + `.landing-grain`) dengan tipografi Fraunces dan ilustrasi vektor 2D beranimasi peta perjalanan mahasiswa di Bartın. Lihat detail lengkap di [`docs/archive/landing/landing-story-plan.md`](./landing-story-plan.md).

## Update: Smooth Scroll & Features Section Vektor 2D Beranimasi

Menambahkan smooth scroll berbasis CSS yang menghormati `prefers-reduced-motion` serta merombak `components/sections/features-section.tsx` menjadi full-bleed satu layar dengan 4 ilustrasi vektor 2D beranimasi per fitur. Lihat detail lengkap di [`docs/archive/landing/landing-features-plan.md`](./landing-features-plan.md).

## Update: NewsEventsSection & FinanceSection Vektor 2D Beranimasi

Merombak `components/sections/news-events-section.tsx` dan `components/sections/finance-section.tsx` ke palet landing full-bleed satu layar dengan tile kalender vektor 2D, ilustrasi empty-state vektor beranimasi, serta diorama vektor 2D buku besar & spreadsheet terbuka. Lihat detail lengkap di [`docs/archive/landing/landing-news-finance-plan.md`](./landing-news-finance-plan.md).

## Update: Closing Sections (FAQ, Contact, CTA, Footer)

Merombak section penutup (`faq-section`, `contact-section`, `cta-section`, `footer`) ke palet landing adaptif. Lihat [`docs/archive/landing/landing-closing-sections-plan.md`](./landing-closing-sections-plan.md).

## Update: Audit No-Slop & Declutter Halaman `(public)` (2026-12-21)

Audit menyeluruh pada seluruh section landing (`story`, `features`, `news-events`, `finance`, `faq`, `contact`, `cta`), halaman daftar publik (`/acara`, `/berita` beserta editorial cards), serta `/login` — sambil mempertahankan Hero & ilustrasi vektor 2D beranimasi:

- **Eyebrow & Heading:** Menghapus kapsul pill eyebrow ber-border dengan titik kuning yang berulang di setiap section, menggantinya dengan teks mono polos (`text-[11px] uppercase tracking-[0.18em]`), serta menghapus pola `<em className="italic text-landing-lamp-glow">` berulang di setiap `<h2>`/`<h1>` agar penekanan tetap fokus di Hero.
- **Status & Dekorasi:** Menghapus badge `animate-ping` `"Live dari Database"` di `news-events-client.tsx` (diganti label mono `"Pembaruan Terkini"`), menghapus 4 `DecorIcon` sudut pada `cta-section.tsx` dan `login-page.tsx`, serta menyederhanakan ikon berbingkai kotak/lingkaran menjadi ikon polos yang bersih.
- **Border & Kontainer:** Menurunkan ketebalan border kartu dan kontainer dari `border-2` ke `border` 1px (`border-landing-border`) agar tampilan lebih tenang dan editorial.
- **Mobile Hierarchy:** Menyembunyikan ilustrasi vektor dekoratif header/sidebar pada viewport kecil (`hidden sm:block` / `hidden lg:block`) di `/acara`, `/berita`, `faq-section`, `contact-section`, dan `/login` agar konten utama dan CTA langsung terlihat tanpa tertumpuk ilustrasi.


Menyelaraskan 4 bagian penutup landing (`FaqSection`, `ContactSection`, `CtaSection`, `Footer`) ke palet `--landing-*`, tipografi Fraunces, tekstur `.landing-grain`, dan ilustrasi vektor 2D beranimasi. Seluruh bagian penutup selesai: `FaqSection` (`/#faq`) dengan ilustrasi kartu panduan vektor 2D, `ContactSection` (`/#contact`) dengan aksen amplop & pesawat kertas vektor 2D, `CtaSection` dengan bingkai `DecorIcon`, tombol pill burgundy, dan aksen gerbang portal vektor 2D, `Footer` full-bleed berpalet landing dengan wordmark Fraunces, serta pembungkus `max-w-5xl border-x` di `app/page.tsx` dihapus agar seluruh section full-bleed. Lihat detail lengkap di [`docs/archive/landing/landing-closing-sections-plan.md`](./landing-closing-sections-plan.md).
