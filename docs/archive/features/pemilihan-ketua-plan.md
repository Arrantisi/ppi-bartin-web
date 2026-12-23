# Pemilihan Ketua — Plan

status: done

## Changelog

### 2026-12-23 — Feature flag env untuk menonaktifkan fitur pemilihan

- `lib/env/index.ts` & `.env.example`: tambah `NEXT_PUBLIC_ELECTION_ENABLED` (`"true"` untuk aktif, `"false"` atau kosong untuk nonaktif) serta helper `isElectionEnabled`.
- UI entry points:
  - `features/home/home-page.tsx` & `features/pemilihan-ketua/pemilihan-home-banner.tsx`: sembunyikan banner pemilihan di `/home` saat nonaktif.
  - `features/account/profile/tab-pengaturan.tsx`: sembunyikan menu **Kelola Pemilihan** saat nonaktif.
  - `components/sidebar/app-sidebar.tsx`: sembunyikan item **Pemilihan Ketua** di sidebar `/dashboard` saat nonaktif.
  - `components/notification-alert.tsx`: hapus penyebutan jadwal pemilihan pada deskripsi prompt notifikasi saat nonaktif.
  - `hooks/use-pemilihan-ketua.ts`: nonaktifkan query React Query (`enabled: isElectionEnabled && ...`).
- Route & backend guards:
  - `app/(protected)/home/pemilihan/layout.tsx` (baru), `app/(protected)/home/kelola-pemilihan/layout.tsx`, `app/(protected)/dashboard/pemilihan/layout.tsx` (baru): redirect ke `/home` atau `/dashboard` saat nonaktif.
  - `server/actions/pemilihan-ketua.ts`, `server/data/pemilihan-ketua.ts`, dan `app/api/uploadthing/core.ts`: tolak mutasi/upload dan kembalikan data kosong saat fitur dinonaktifkan.

### 2026-12-22 — Simetri tombol status mobile + alur ruang pemilihan (1 vs >1)

- `features/pemilihan-ketua/election-status-action.tsx` & `admin-election-list.tsx`: tombol transisi status (`Tutup voting`, `Buka voting`, dll.) kini full-width & teks hint terpusat di mobile agar simetris dengan tombol `Kelola`/`Pemilih`/`Hasil` di `/home/kelola-pemilihan` maupun `/home/kelola-pemilihan/[slug]`.
- `features/pemilihan-ketua/pemilihan-home-banner.tsx`: saat hanya ada 1 pemilihan aktif, tombol di banner `/home` langsung mengarah ke `/home/pemilihan/[slug]`; saat ada >1 pemilihan aktif, tombol mengarah ke `/home/pemilihan`.
- `features/pemilihan-ketua/pemilihan-page.tsx`: saat ada 1 pemilihan aktif tetap langsung menampilkan ruang pemilihan; saat ada >1 pemilihan aktif menampilkan daftar pilih ruang pemilihan (`ElectionRoomPicker`) menuju `/home/pemilihan/[slug]`.

### 2026-12-22 — Refresh manual untuk layar QR pemilu

- `features/pemilihan-ketua/admin-election-qr.tsx`: auto-refresh 30 detik dan countdown progress bar dimatikan; pembaruan QR dilakukan manual lewat tombol **Perbarui QR** (tersedia di mode normal maupun layar penuh/panggung).
- `hooks/use-pemilihan-ketua.ts`: `useElectionQrToken` diubah menjadi `refetchOnWindowFocus: false` agar QR tidak berubah tiba-tiba saat berpindah jendela. Masa berlaku validasi token di server tetap 5 menit sejak dibuat.

### 2026-12-19 — QR Dinamis Panggung + Sync Pemilih Google Sheet (4 Slice selesai)

Alur pemilu on-site bersama KPU:
- **Hak pilih dari Google Form/Sheet:** hanya anggota yang sudah mendaftar lewat Google Form (disinkronkan langsung dari Google Sheet ke `ElectionVoter` berdasarkan `nomorSiswa` atau `name`, dengan `voterScope = CUSTOM`). Semua pemilih wajib memiliki akun web PPI Bartin.
- **Tampilan anggota:** semua anggota tetap bisa melihat banner di homepage serta halaman detail pemilihan & profil calon, tetapi tombol **Scan QR Pemilu** dikunci bagi yang belum terdaftar di daftar pemilih.
- **QR dinamis tanpa delay:**
  - Layar KPU (`/home/kelola-pemilihan/[slug]/qr` dan `/dashboard/pemilihan/[slug]/qr`) menampilkan QR dinamis (`ppibartin:vote:<electionId>:<bucket>:<sig>`) yang berotasi setiap 30 detik (ditandatangani HMAC-SHA256 dengan `Election.qrSecret` di server).
  - Di HP pemilih, data calon & status eligibility sudah di-preload saat halaman pemilihan dibuka. Begitu kamera membaca QR yang format + `electionId`-nya cocok, UI langsung membuka mode pilih calon lewat local state (**0 ms delay**), lalu mengirimkan `qrToken` tersebut ke `castVote` di server.
  - Server memverifikasi signature HMAC dan memastikan token masih dalam masa berlaku (5 menit sejak bucket diterbitkan, toleransi clock skew 1 bucket) sebelum mencatat suara anonim.

**Pembagian pengerjaan per slice:**
1. **Slice 1 (Fondasi Schema, QR Token & Validasi Server):**
   - `prisma/schema.prisma`: tambah `requireQrScan`, `qrSecret`, `voterSheetId`, `voterSheetRange` pada model `Election` + migration.
   - `utils/election-qr.ts` + `__tests__/election-qr.test.ts`: helper murni format/parse payload QR, signing HMAC-SHA256 (server), dan verifikasi window waktu.
   - `schemas/pemilihan-ketua.ts`, `server/actions/pemilihan-ketua.ts`, `server/data/pemilihan-ketua.ts`, `types/pemilihan-ketua.ts`: dukungan `requireQrScan` di create/update election, validasi `qrToken` di `castVote`, dan action `getElectionQrToken` khusus `ADMIN`/`KPU`.
   - `features/pemilihan-ketua/admin-election-form.tsx`: toggle **Wajib scan QR di lokasi**.
2. **Slice 2 (Sync Pemilih Google Sheet):**
   - `lib/google-sheets.ts`: helper baca range generik memakai Service Account yang sudah ada.
   - `utils/election-sheet-parser.ts` + `__tests__/election-sheet-parser.test.ts`: parser spreadsheet ID/URL, deteksi kolom Nomor Siswa & Nama, dan pencocokan ke akun `User`.
   - `server/actions/pemilihan-ketua.ts` + `hooks/use-pemilihan-ketua.ts` + `features/pemilihan-ketua/admin-election-voters.tsx`: action & UI sync Google Sheet + laporan cocok / belum punya akun.
3. **Slice 3 (Layar QR Dinamis KPU):**
   - Route `/home/kelola-pemilihan/[slug]/qr` & `/dashboard/pemilihan/[slug]/qr` + komponen `AdminElectionQrPage` (QR besar, countdown auto-refresh 30 detik, mode layar penuh).
4. **Slice 4 (Scanner QR Instan & Alur Voting Pemilih):**
   - Komponen `ElectionQrScanner` (khusus format `qr_code`, kamera belakang) + integrasi state instan di `features/pemilihan-ketua/ballot.tsx`, `pemilihan-page.tsx`, dan `pemilihan-detail-page.tsx`.

**Testing Checklist (QR Dinamis + Google Sheet Sync):**
- [ ] Happy path: KPU sync pemilih dari Google Sheet → tampilkan QR dinamis → pemilih scan → langsung pilih calon tanpa delay → suara tercatat & receipt dibuat.
- [ ] Unauthorized access: user biasa memanggil `getElectionQrToken` atau `syncVotersFromGoogleSheet` ditolak server (`Unauthorized`).
- [ ] QR invalid / kedaluwarsa / milik pemilihan lain: `castVote` menolak dengan pesan jelas dan tidak mencatat suara.
- [ ] Non-eligible member: tetap melihat banner & profil calon, tombol Scan QR dikunci dengan keterangan belum terdaftar.
- [ ] Empty state: daftar hasil sync tanpa baris / semua belum cocok tampil dengan jelas.

### 2026-12-15 (revisi 7) — Halaman hasil dan terima kasih disamakan

- `result-summary.tsx` (baru): pemenang, suara masuk, partisipasi, kuorum, dan kartu perolehan tiap calon. Dipakai `/hasil` dan `/home/pemilihan/[slug]`, menggantikan dua versi terpisah.
- `election-ui.tsx` kini berisi `BackLink`, `Notice`, dan `InfoList` untuk semua halaman pemilih. `CandidateAvatar` dan `CandidateNumber` dihapus.
- `/terima-kasih`: satu konfirmasi, satu info hasil, satu tombol utama. Pemeriksaan status suara tidak berubah.
- Kartu pemenang hanya ditandai bila hasil sudah final.
- Pilihan calon bisa dibatalkan dengan mengetuk kartunya lagi, selama suara belum dikirim.
- Deskripsi calon membuka dan menutup dengan animasi 300ms; dimatikan bila perangkat memakai mode kurangi gerakan.
- Bar kirim yang menempel di atas navigasi diganti panel satu baris di alur halaman, tepat setelah daftar calon, supaya tidak menutupi calon lain. Isinya calon terpilih, "Batal", dan "Kirim suara" (outline biru, token `info`, karena `accent` maroon tidak terbaca di mode gelap). Panel selalu ada; tombol nonaktif sebelum memilih.

### 2026-12-15 (revisi 6) — Hierarki, kartu calon, dan bilah kirim

- `voting-deadline.tsx`: panel status dengan tiga informasi terpisah (status pribadi, batas memilih, sisa waktu), menggantikan kalimat panjang. Setelah memilih, sisa waktu tidak ditampilkan.
- `ballot.tsx`: judul "Pilih satu calon" dan instruksi; tiap calon menjadi kartu `rounded-2xl border bg-surface`. Kartu terpilih memakai border `accent`, centang, dan nomor berwarna. Garis lingkaran pilihan memakai `text-secondary` agar kontrasnya di atas 3:1.
- Bilah bawah menampilkan nama calon terpilih, "Belum terkirim", dan tombol "Kirim suara". Posisinya menghitung `safe-area-inset-bottom` supaya tidak tertindih navigasi di iPhone.
- Kartu yang dibuka digeser secukupnya agar isinya tidak tertutup bilah (menghormati `prefers-reduced-motion`).
- Aturan pemenang, kerahasiaan, dan suara yang tidak bisa diubah menjadi daftar ringkas di bawah calon.

### 2026-12-15 (revisi 5) — Surat suara, utamakan HP

- Halaman pemilih kini satu daftar tanpa kartu bertumpuk: `ballot.tsx`. Mengetuk baris calon menandai pilihan sekaligus membuka misi, program, latar belakang, dan proposal. Tombol "Kirim suara untuk nomor N" menempel di atas navigasi bawah, lalu dialog konfirmasi. `castVote` tidak berubah.
- Komponen yang sama dipakai di `/home/pemilihan` (bisa langsung memilih) dan `/home/pemilihan/[slug]`. Bila pengguna tidak bisa memilih, daftar menjadi mode baca (buka/tutup) tanpa radio.
- `candidate-compare.tsx`, tautan `?calon=`, `SectionCard`, garis waktu, `memberVoterScopeLabel`, dan header ganda di `/home/pemilihan` dihapus.
- Lebar konten maksimal `max-w-2xl` di desktop.
- Bagian "Ketua sebelumnya" dihapus dari `/home/pemilihan`; halaman ini hanya menampilkan pemilihan yang dibuka atau terjadwal. Hasil pemilihan lama tetap bisa dibuka lewat banner Beranda, notifikasi, dan tautan langsung.

### 2026-12-15 (revisi 4) — Status pribadi pemilih dan perbandingan calon

- Label "Voting dibuka" yang berkedip dan empat kotak hitung mundur dihapus. Gantinya `voting-deadline.tsx`: kalimat status pribadi ("Kamu belum memilih. Kirim suaramu sebelum Jumat, 18 Desember pukul 13.10.") dan garis waktu dari buka sampai tutup dengan sisa waktu. `election-countdown.tsx` dihapus.
- Istilah teknis di halaman pemilih diganti lewat `memberVoterScopeLabel` dan `memberWinnerRuleLabel` (`utils/pemilihan-ketua.ts`).
- `/home/pemilihan`: `candidate-compare.tsx` membandingkan jawaban semua calon per topik (Visi, Misi, Program, Profil). Topik tanpa isi dari calon mana pun disembunyikan.
- Tombol "Pilih nomor N" membuka `/home/pemilihan/[slug]?calon=<id>` dengan calon sudah ditandai. Suara tetap baru terkirim setelah "Kirim suara" dan dialog konfirmasi; `castVote` tidak berubah.

### 2026-12-08 (revisi 3) — Disamakan dengan gaya halaman lain di app

- Poster foto dihapus. Semua halaman pemilih memakai pola Beranda/Kegiatan: `ContentPageHeader`, kartu `rounded-3xl border bg-card` dengan judul kecil + ikon bulat, kartu isi `rounded-[10px] border bg-surface`, label `card-meta`/`subheadline`.
- `/home/pemilihan`: header "Pemilihan Ketua", kartu pemilihan berjalan (`bg-accent-subtle`, seperti sapaan di Beranda) berisi status, judul, tombol, hitung mundur, dan jadwal/pemilih/aturan menang; kartu "Calon ketua" berisi daftar calon horizontal (avatar, nomor, nama, visi); kartu "Ketua sebelumnya".
- `/home/pemilihan/[slug]`: kartu calon horizontal yang sama, dengan indikator pilih bulat di kanan; terpilih = `border-accent bg-accent-subtle`. Cap "Dicoblos" dan nomor raksasa dihapus. Radio + fieldset, dialog konfirmasi, dan `castVote` tidak berubah.
- `/hasil` dan `/terima-kasih` mengikuti pola yang sama. Hitung mundur jadi empat kotak kecil.
- Komponen bersama baru `features/pemilihan-ketua/election-ui.tsx` (`SectionCard`, `CandidateAvatar`, `CandidateNumber`). `ELECTION_PHOTOS` dan foto `public/images/pemilihan/` dihapus.

### 2026-12-08 — Form admin dikunci ke pemilihan ketua

- Field "Tipe Pemilihan" (Ketua/Pasangan) dihapus dari `admin-election-form.tsx`. Pemilihan baru selalu dikirim dengan `type: "KETUA"`; saat edit, pemilihan lama tetap memakai tipe yang tersimpan. Enum `PASANGAN` di Prisma dan `schemas/pemilihan-ketua.ts` tidak diubah.

### 2026-12-08 (revisi 2) — Poster foto Bartın, fokus ke pemilihan ketua

- `/home/pemilihan` tidak lagi berupa daftar dengan filter. Pemilihan yang sedang dibuka (atau yang berikutnya terjadwal) tampil sebagai poster foto Amasra senja dengan judul "Ketua PPI Bartin {periode}", hitung mundur, dan tombol "Pilih sekarang". Di bawahnya: kartu calon (nomor besar, nama, visi singkat), blok aturan "Satu akun, satu suara" (siapa yang boleh memilih, batas waktu, aturan pemenang), lalu "Ketua sebelumnya" dengan nama pemenang tiap periode.
- Detail, hasil, dan terima kasih memakai header foto yang sama; garis pemisah diganti bidang `surface`; angka tidak lagi memakai monospace.
- Foto: `public/images/pemilihan/amasra-senja.jpg` (Jorge Franganillo, CC BY 2.0) dan `amasra-siang.jpg` (Babbsack, CC BY-SA 3.0), keduanya dari Wikimedia Commons. Konstanta + teks kredit di `ELECTION_PHOTOS` (`utils/pemilihan-ketua.ts`); kredit tampil di kaki setiap halaman pemilihan.

### 2026-12-08 (revisi) — Gaya editorial "kertas suara"

- Glow, kotak bertumpuk, chip, dan tile hitung mundur dihapus. Diganti tipografi besar, garis pemisah (`border-y-2 border-text-primary`), dan baris daftar.
- Daftar: judul besar "Pemilihan", sorotan voting terbuka di antara dua garis tebal, filter jadi tab bergaris bawah (Semua/Dibuka/Terjadwal/Selesai), pencarian hanya muncul bila lebih dari 5 pemilihan, pemilihan lain tampil sebagai baris yang seluruhnya bisa diklik.
- Detail: nomor urut calon jadi elemen utama kartu; kartu terpilih diberi border `accent` dan cap "Dicoblos". Panel "Voting sedang dibuka" dihapus karena sudah terwakili badge, hitung mundur, dan petunjuk di judul daftar calon.
- Hasil: statistik dan perolehan suara tanpa kartu; persentase besar per calon. Terima kasih: cap "Sudah mencoblos".

### 2026-12-08 — Redesign visual halaman pemilih

- `/home/pemilihan`: hero dengan glow token (`accent`/`success`) + ringkasan jumlah dibuka/terjadwal/selesai; kartu sorotan untuk pemilihan `OPEN` yang paling dekat ditutup (hitung mundur, jumlah calon & suara masuk, CTA "Pilih sekarang"); filter status jadi chip (`aria-pressed`) menggantikan Select; kartu daftar diberi garis status.
- `/home/pemilihan/[slug]`: hero dengan hitung mundur (tutup saat `OPEN`, buka saat `SCHEDULED`); penanda langkah Pilih → Konfirmasi → Selesai; kartu calon grid 2 kolom dengan inisial/foto besar, nomor watermark, state terpilih `ring-accent`; bar kirim suara sticky ber-blur dengan avatar calon terpilih. Radio + fieldset, `castVote`, dan dialog konfirmasi tidak berubah.
- `/hasil` dan `/terima-kasih`: banner pemenang/sukses dengan glow, ikon lebih besar.
- Komponen baru `features/pemilihan-ketua/election-countdown.tsx` (tampilan saja; batas waktu tetap dicek server).

### 2026-12-06 — Rapikan UI/UX halaman pemilih + dashboard pengelola

Tidak ada perubahan server action, data fetching, schema, atau aturan transisi status. Semua perubahan di lapisan tampilan.

**Halaman pemilih**
- `pemilihan-page.tsx`: pencarian pakai ikon dan tidak lagi menyebut "slug"; padding bar filter dirapikan; status tidak lagi ditulis dua kali (badge + kalimat); periode pindah ke bawah judul; info jadwal/jumlah calon jadi satu baris ikon; CTA status `OPEN` menjadi "Pilih sekarang"; tombol hasil/detail berdampingan.
- `pemilihan-detail-page.tsx`: seluruh kartu calon bisa diklik (radio native `name="calon"` di dalam `fieldset` + `legend`, bisa dipilih dengan keyboard); indikator centang + ring pada kartu terpilih; Visi tetap terlihat, Misi/Program/Latar belakang dilipat dengan `<details>`; bar "Kirim suara" pindah ke bawah daftar calon dan menempel di bawah layar (`bottom-24` di HP agar tidak tertutup nav bawah, `md:bottom-4`); judul daftar "Pasangan calon" untuk tipe `PASANGAN`. Alur `castVote` + `ConfirmStatusDialog` + redirect ke `/terima-kasih` tidak berubah.
- `hasil-page.tsx`, `terima-kasih-page.tsx`, `pemilihan-detail-page.tsx`: label/ikon status lokal diganti komponen bersama `election-status-badge.tsx`; label cakupan pemilih memakai `voterScopeLabel`.

**Dashboard pengelola**
- `admin-election-detail/election-stage-stepper.tsx` (baru): penanda tahap Draft → Terjadwal → Dibuka → Ditutup → Dipublikasikan → Arsip di bawah header detail.
- `admin-election-detail/election-actions-card.tsx`: aksi status memakai `election-status-action.tsx`; saat Draft belum siap dijadwalkan, tampil checklist syarat (min. 1 calon, jadwal buka, jadwal tutup) dari `getScheduleReadiness`. Tombol navigasi dipisah dari aksi status.
- `admin-election-list.tsx`: aksi status cepat memakai `election-status-action.tsx` (hint satu baris di bawah tombol, tanpa teks sebaris yang sesak); tanggal dibuat memakai `formatElectionDate`; nilai kosong konsisten "-".
- Loading detail/edit/hasil/pemilih memakai `components/skeletons/admin-election-skeleton.tsx`, bukan teks "Memuat...".
- `election-status-action.tsx` tetap memakai `usePublishResults` untuk CLOSED → PUBLISHED (notifikasi ikut terkirim) dan `useSetElectionStatus` untuk transisi lain. Daftar admin tidak menampilkan Arsipkan, sama seperti sebelumnya.

**Utils & test**
- `utils/pemilihan-ketua.ts`: tambah `electionTypeLabel`, `candidateSectionTitle`, `ELECTION_STAGES`, `electionStageIndex`, `getScheduleReadiness`, `statusTransitionCopy`, `formatElectionDate`.
- `__tests__/pemilihan-ketua.test.ts`: unit test helper baru.

### 2026-12-07 — Role `KPU` + area kelola pemilihan di `/home`

- `prisma/schema.prisma` + migration `20261207000000_add_kpu_role`: tambah role `KPU` untuk pengelola/pengawas pemilihan. `adminRoleSchema`, filter role admin dashboard, dan form role pengguna ikut mengenali `KPU`.
- Route pengelolaan baru `app/(protected)/home/kelola-pemilihan/` (`page`, `create`, `[slug]`, `[slug]/edit`, `[slug]/hasil`, `[slug]/pemilih`) memakai komponen admin yang sama dengan `/dashboard/pemilihan`. Layout-nya membatasi akses ke `ADMIN` dan `KPU`; role lain diarahkan ke `/home`.
- Entry point **Kelola Pemilihan** ditambahkan di `features/account/profile/tab-pengaturan.tsx` (tab Pengaturan profil) untuk `ADMIN`/`KPU`.
- `server/actions/pemilihan-ketua.ts`: `requireAdmin` diganti `requireElectionManager` yang menerima `ADMIN` + `KPU`; `revalidateElectionAdmin()` merevalidasi halaman pengelolaan di kedua area (dashboard dan home) termasuk sub-halaman `edit`, `hasil`, dan `pemilih`.
- `server/data/pemilihan-ketua.ts`: `getElections({ includeDrafts: true })`, `getVoterPool`, `getElectionVoters`, `getVotedVoters`, dan `getAuditLog` kini menolak role selain `ADMIN`/`KPU`.
- `utils/pemilihan-ketua.ts` + `hooks/use-pemilihan-ketua.ts`: `resolveElectionAdminBasePath` dan `useElectionAdminBasePath` memilih base link `/dashboard/pemilihan` atau `/home/kelola-pemilihan` sesuai route aktif, sehingga navigasi tidak keluar dari area asal.
- `__tests__/pemilihan-ketua.test.ts`: unit test resolver base path.

### 2026-12-05 — Refactor label, formatter, dan helper aset

- `utils/pemilihan-ketua.ts`: tambah `winnerRuleShortLabel`, `memberElectionStatusLabel` (PUBLISHED = "Hasil tersedia"), `formatMemberElectionDateTime` (format `d MMM yyyy, HH:mm`, null bila kosong), dan `formatVotePercent`.
- `features/pemilihan-ketua/admin-election-list.tsx`, `admin-election-results.tsx`, dan `admin-election-voters.tsx`: label status/cakupan/aturan/visibilitas, formatter tanggal, persentase, dan URL aset calon kini memakai helper bersama; definisi lokal dihapus.
- `features/pemilihan-ketua/pemilihan-page.tsx`, `hasil-page.tsx`, `pemilihan-detail-page.tsx`, `terima-kasih-page.tsx`, dan `pemilihan-home-banner.tsx`: formatter tanggal member, persentase, dan URL aset calon memakai helper bersama; definisi lokal dihapus.
- `__tests__/pemilihan-ketua.test.ts`: unit test `formatMemberElectionDateTime`, `formatVotePercent`, dan `candidateAssetUrl`.
- Tidak ada perubahan tampilan atau perilaku UI.

### 2026-12-05 — Rich text profil calon & refactor `admin-election-detail`

- `features/pemilihan-ketua/admin-election-detail/`: file `admin-election-detail.tsx` (~843 baris) dipecah menjadi modul kecil (`index.tsx`, `election-overview.tsx`, `election-actions-card.tsx`, `candidate-list.tsx`, `candidate-card.tsx`, `candidate-form.tsx`, `election-audit-log.tsx`). Label/style maps dan helper tanggal/aset dipindah ke `utils/pemilihan-ketua.ts`, tipe `TAdminElectionDetail` ditambah di `types/pemilihan-ketua.ts`.
- `features/pemilihan-ketua/admin-election-detail/candidate-form.tsx`: dimigrasi ke `@tanstack/react-form` dengan `candidateSchema` dan `FieldError`. Field **Visi** tetap memakai `Textarea`; **Misi**, **Program kerja**, dan **Latar belakang** memakai `RichTextEditor` (dynamic) dengan mode `toolbar="basic"` (paragraf, bold, italic, bullet list, numbered list) + penghitung karakter teks polos.
- `components/ui/rich-text-editor.tsx`: tambah prop `toolbar?: "full" | "basic"` dan `ariaLabel?: string`.
- `components/ui/rich-text-content.tsx`: komponen baru untuk merender HTML rich text basic dengan sanitasi ulang via DOMPurify.
- `utils/rich-text.ts` & `utils/sanitize-rich-text.ts`: helper pure (`looksLikeHtml`, `isRichTextEmpty`, `plainTextToHtml`, `toRichTextHtml`) dan sanitasi DOMPurify (`sanitizeRichText`) yang juga menangani data lama berbentuk teks biasa. Unit test di `__tests__/rich-text.test.ts`.
- `schemas/pemilihan-ketua.ts` & `server/actions/pemilihan-ketua.ts`: validasi `mission`, `program`, `bio` menghitung panjang teks tanpa tag HTML (`stripHtml` ≤ 5000 karakter), konten kosong (mis. `<p></p>`) dinormalisasi menjadi `undefined`/`null`, dan HTML disanitasi di server sebelum disimpan.
- `features/pemilihan-ketua/admin-election-detail/candidate-card.tsx`: preview Misi dan Program di kartu admin di-strip ke teks polos (`stripHtml`) sebelum `line-clamp`.
- `features/pemilihan-ketua/pemilihan-detail-page.tsx`: halaman publik/member merender Misi, Program kerja, dan Latar belakang dengan `RichTextContent`; Visi tetap teks polos.

### 2026-12-04 — Notifikasi push untuk semua perubahan status

- `server/actions/pemilihan-ketua.ts`: `setElectionStatus` kini mengirim push untuk `SCHEDULED` dan `CLOSED`; `OPEN` dan `PUBLISHED` tetap seperti sebelumnya. Pesan `SCHEDULED` memuat jadwal buka–tutup dalam WIB; pesan `CLOSED` mengarah ke halaman detail (bukan `/hasil`, karena hasil belum tentu sudah bisa dilihat member).
- `utils/date-format.ts`: tambah `formatWibDateTime()` memakai `Intl.DateTimeFormat` + `timeZone: "Asia/Jakarta"`, karena server berjalan di UTC.
- `__tests__/date-format.test.ts`: unit test konversi UTC→WIB dan pergantian hari.
- Setiap push tetap dibungkus `try/catch` sendiri; kegagalan push tidak membatalkan perubahan status. `DRAFT` dan `ARCHIVED` sengaja tanpa push.
- `publishResults` tetap mengirim push `PUBLISHED`; tidak ada push ganda karena transisi status divalidasi server.

### 2026-12-03 — Ringkasan hasil di home + daftar pemilihan

- `features/pemilihan-ketua/pemilihan-home-banner.tsx`: banner punya mode hasil. Saat pemilihan sudah final dan hasilnya boleh dilihat anggota, banner menampilkan pemenang, suara, persentase, turnout, dan CTA **Lihat hasil** ke halaman hasil resmi. Pemilihan dengan `resultVisibility = ADMIN_ONLY` tidak pernah menampilkan pemenang dan statusnya disebut "Selesai", bukan "Hasil tersedia".
- `features/pemilihan-ketua/pemilihan-page.tsx`: kartu pemilihan menampilkan ringkasan pemenang/seri/belum ada suara untuk status `CLOSED`/`PUBLISHED`/`ARCHIVED` yang hasilnya terlihat, plus CTA **Lihat hasil** dan **Detail pemilihan**. Kartu `PUBLISHED` + `ADMIN_ONLY` diberi label "Selesai" agar tidak menjanjikan hasil yang terkunci.
- `types/pemilihan-ketua.ts`: `TElectionListItem` menambah `resultVisibility` agar UI bisa membedakan hasil publik dan hasil khusus pengurus.
- `features/pemilihan-ketua/pemilihan-detail-page.tsx`: pemilihan `PUBLISHED` + `ADMIN_ONLY` menampilkan label "Selesai" dan penjelasan bahwa hasil hanya untuk pengurus, bukan tautan hasil yang tidak bisa dibuka.
- `hooks/use-pemilihan-ketua.ts`: perubahan status election ikut menginvalidasi cache hasil, sehingga banner/kartu langsung mengikuti hasil yang baru dibuka atau ditutup.
- Ringkasan di home/daftar hanya tampilan; sumber kebenaran tetap `getResults` dan halaman `/home/pemilihan/[slug]/hasil`.

### 2026-12-03 — Redesign terima kasih + halaman hasil

- `features/pemilihan-ketua/terima-kasih-page.tsx`: redesign. Konfirmasi suara tercatat dengan status pemilihan, penjelasan anonimitas, status hasil (tersedia, hanya pengurus, atau menunggu publikasi), tombol lihat hasil daftar pemilihan, serta state gagal muat / suara tidak ditemukan / pemilihan tidak tersedia.
- `features/pemilihan-ketua/hasil-page.tsx`: redesign. Hero status/periode/aturan menang/pemilih/batas voting, banner pemenang atau seri, stat cards (suara, pemilih, turnout, quorum), bar perolehan per calon dengan foto, catatan anonimitas, serta loading/error/locked state per kondisi visibilitas hasil.
- `server/data/pemilihan-ketua.ts` `getResults`: `resultVisibility = ADMIN_ONLY` kini selalu `published: false`, sehingga halaman member tidak lagi menampilkan hasil yang seharusnya hanya untuk admin.
- `features/pemilihan-ketua/admin-election-results.tsx`: badge "Terlihat oleh anggota" ikut mempertimbangkan `ADMIN_ONLY`, konsisten dengan `published` server.

### 2026-12-03 — Redesign detail pemilih + voting OPEN

- `features/pemilihan-ketua/pemilihan-detail-page.tsx`: redesign total. Hero status/jadwal/pemilih/calon, panel state kontekstual (belum login, belum eligible, sudah memilih, terjadwal, dibuka, waktu habis, ditutup, arsip), kartu calon dengan nomor/foto/wakil/visi/misi/program/bio/proposal, panel pilihan sticky saat bisa memilih, konfirmasi kirim suara memakai `ConfirmStatusDialog` (bukan `window.confirm`), dan ringkasan hasil bila sudah terlihat.
- `server/data/pemilihan-ketua.ts` + `server/actions/pemilihan-ketua.ts`: status `OPEN` kini menjadi sumber kebenaran bahwa voting dibuka. `openAt` hanya catatan jadwal dan tidak lagi menahan voting, sehingga pemilihan berstatus Dibuka selalu menampilkan tombol pilih. `closeAt` tetap ditegakkan di `getMyElectionState` dan `castVote`; setelah `closeAt` lewat suara ditolak sambil menunggu admin menutup.
- `setElectionStatus` ke `OPEN` mengisi `openAt = now` (waktu buka sebenarnya) dan menolak bila `closeAt` sudah lewat agar tidak membuka voting yang langsung kedaluwarsa.
- `types/pemilihan-ketua.ts` + `TElectionMyState`: tambah flag `open` (status OPEN dan masih di dalam `closeAt`) untuk membedakan "belum dibuka" dan "waktu habis".
- `utils/pemilihan-ketua.ts` + `__tests__/pemilihan-ketua.test.ts`: `isVotingOpen` mengikuti semantik baru (OPEN + `closeAt`, `openAt` tidak menahan).
- `features/pemilihan-ketua/pemilihan-page.tsx`: kartu status `OPEN` hanya menampilkan batas tutup, bukan jadwal buka lama yang bisa sudah lewat.
- Penyebab bug tombol tidak muncul: election `OPEN` dengan `openAt` di masa depan. UI lama menyembunyikan tombol tanpa penjelasan; sekarang status OPEN langsung bisa dipilih dan setiap kondisi punya panel penjelasan.

### 2026-12-02 — Redesign halaman member /home/pemilihan
- `features/pemilihan-ketua/pemilihan-page.tsx`: redesign — header + hitungan, pencarian + filter status, kartu pemilihan dengan badge status, fase, periode, deskripsi, jadwal, jumlah calon, CTA `Lihat pemilihan`, empty/loading/error state, urutan yang bisa ditindaklanjuti.

### 2026-12-02 — Banner pemilihan di home
- Komponen baru `features/pemilihan-ketua/pemilihan-home-banner.tsx`: banner `/home/pemilihan`, tidak bergantung user canVote; render `null` saat memuat/error/kosong; muncul `SCHEDULED`, tetap `OPEN`/`CLOSED`/`PUBLISHED`, hilang `DRAFT`/`ARCHIVED`; CTA `/home/pemilihan`. Di-render di `features/home/home-page.tsx`.

### 2026-12-02 — Konfirmasi aksi status irreversible
- Komponen baru `features/pemilihan-ketua/confirm-status-dialog.tsx` (`ConfirmStatusDialog`): shadcn `AlertDialog`, trigger + title + description + Batal/Konfirmasi, `isPending`.
- `features/pemilihan-ketua/admin-election-detail.tsx`: semua transisi status dibungkus `ConfirmStatusDialog` dengan penjelasan dampak — **Jadwalkan pemilihan**, **Buka voting**, **Tutup voting**, **Publikasikan hasil**, **Arsipkan**. Arsipkan memakai `IconArchive`. Aksi `confirm()` native tidak dipakai.
- `features/pemilihan-ketua/admin-election-list.tsx`: tombol status di daftar juga dibungkus `ConfirmStatusDialog` + caption di bawah tombol; aksi `confirm()` native tidak dipakai.
- `server/actions/pemilihan-ketua.ts` `setElectionStatus` diperketat: status `ARCHIVED` final, `PUBLISHED` hanya bisa → `ARCHIVED`, tidak bisa kembali ke `DRAFT`, dan `SCHEDULED` hanya dari `DRAFT`.
- Catatan kuorum: mengosongkan quorum lewat form edit belum menyetel `null` (server `updateElection` menganggap `undefined` = tidak berubah).

### 2026-12-02 — Tombol edit pemilihan + arsip status
- `features/pemilihan-ketua/admin-election-form.tsx`: form kini mendukung `mode="edit"` + `election`, memakai `updateElection` + `updateElectionSchema`, prefill nilai, tombol "Simpan perubahan", dan router kembali ke detail. `AdminElectionForm` diekspor.
- Komponen baru `features/pemilihan-ketua/admin-election-edit-form.tsx` + route `app/(protected)/dashboard/pemilihan/[slug]/edit/page.tsx`.
- `features/pemilihan-ketua/admin-election-detail.tsx`: tombol **Edit pemilihan** (Draft/Terjadwal) + **Arsipkan** (Dipublikasikan → ARCHIVED).
- Status update sudah ada; kini juga transisi → ARCHIVED.

### 2026-12-02 — Konfirmasi hapus pakai shadcn AlertDialog
- Komponen baru `components/ui/alert-dialog.tsx` (shadcn style di atas `@base-ui/react/alert-dialog`): `AlertDialog`, `AlertDialogTrigger`, `AlertDialogContent`, `AlertDialogHeader`, `AlertDialogFooter`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogAction`, `AlertDialogCancel`.
- Hapus pemilihan di `features/pemilihan-ketua/admin-election-list.tsx` tidak lagi memakai `window.confirm`; memakai `AlertDialog` terkontrol (`DeleteElectionDialog`) dengan judul, penjelasan dampak, tombol Batal + Hapus, dan pending state.
- `docs/file-placement.md`: `components/ui/` kini menyebut `alert-dialog`.

### 2026-12-02 — Redesign halaman daftar pemilihan admin
- `features/pemilihan-ketua/admin-election-list.tsx`: redesign mengikuti standar halaman detail/pemilih/hasil — stat cards (total, sedang dibuka, menunggu, suara masuk), pencarian + filter status, kartu pemilihan dengan badge status/taipe, info jadwal, cakupan, aturan, quorum, count calon/suara/pemilih, link ke Kelola/Pemilih/Hasil, aksi status cepat, empty state, skeleton loading, dan tombol "Buat pemilihan".
- Aksi status dari list memakai `usePublishResults` untuk CLOSED→PUBLISHED agar notifikasi ikut terkirim, konsisten dengan halaman hasil.

### 2026-12-02 — Redesign halaman hasil admin
- `features/pemilihan-ketua/admin-election-results.tsx`: redesign mengikuti halaman detail/pemilih — breadcrumb + badge status/visibilitas, stat cards (total suara, pemilih, turnout, quorum), banner hasil (pemenang/sementara/seri/tanpa suara), kartu perolehan suara dengan bar, foto calon, badge pemenang, dan rekonsiliasi `Vote` vs `VoteReceipt`, panel aksi (publikasi + konfirmasi, export CSV, link halaman hasil), serta kartu aturan & status (aturan menang, quorum, visibilitas, waktu tutup).
- `server/data/pemilihan-ketua.ts`: flag `published` pada `getResults` diperbaiki — `AFTER_CLOSE` hanya dianggap terlihat setelah status `CLOSED`/`PUBLISHED`/`ARCHIVED`, `LIVE` hanya saat `OPEN`/final, dan `ADMIN_ONLY` tidak pernah terlihat oleh anggota. Sebelumnya hasil ber-visibilitas `AFTER_CLOSE` (default) sudah dianggap terlihat meski voting masih dibuka.
- `features/pemilihan-ketua/pemilihan-detail-page.tsx`: `showResults` memakai `results.published` dari server, bukan mengecek `resultVisibility` sendiri, agar konsisten dengan halaman hasil.
- `docs/file-placement.md` tidak berubah karena tidak ada file/komponen baru.

### 2026-12-02 — Edit calon + perbaikan cakupan pemilih
- `features/pemilihan-ketua/admin-election-detail.tsx`: tombol edit (ikon pensil) di setiap kartu calon membuka form yang sudah terisi (`startEdit`), lalu submit memakai `useUpdateCandidate`. Upload foto/proposal saat edit tidak menghapus file lama (`deleteOnRemove={false}`), hanya mengganti key bila admin memilih file baru. Judul form berubah menjadi "Edit calon" dan tombol menjadi "Simpan perubahan".
- `server/data/pemilihan-ketua.ts`: `getEligibleVoters` diganti dua fungsi yang lebih jelas — `getVoterPool(electionId)` (seluruh user yang bisa dipilih + `inSnapshot`/`hasVoted`, untuk CUSTOM pool tetap berisi member aktif) dan `getElectionVoters(electionId)` (isi snapshot kustom + `hasVoted`). `getEligibleCount` sekarang murni mengikuti `voterScope` (tidak lagi menebak dari jumlah snapshot), sehingga MEMBERS/PENGURUS tidak salah menampilkan hint kustom.
- `server/actions/pemilihan-ketua.ts`: `addElectionVoters` tidak lagi diam-diam mengubah scope ke CUSTOM. Scope hanya berubah lewat action baru `setElectionVoterScope` (Draft/Terjadwal saja). Pindah ke CUSTOM tidak menyalin member secara otomatis — daftar dimulai dari snapshot yang ada (biasanya kosong), lalu admin memilih lewat tab "Tambah pemilih". `addElectionVoters`/`removeElectionVoter` menolak jika scope bukan CUSTOM. `resetVoterVote` memakai slug untuk `revalidatePath`.
- `features/pemilihan-ketua/admin-election-voters.tsx`: redesign — stat cards (total, sudah, belum, turnout), kartu cakupan dengan penjelasan per scope + selector, tab kontekstual (daftar otomatis vs pemilih terpilih + tambah pemilih), pencarian, pilih semua hasil, badge sudah/belum memilih, aksi hapus/reset, dan empty state.
- `hooks/use-pemilihan-ketua.ts`: hook baru `useVoterPool`, `useElectionVoters`, `useSetElectionVoterScope`; invalidasi query diperluas agar daftar & badge ikut segar setelah tambah/hapus/reset.

### 2026-12-02 — Upload calon pakai drag & drop (bukan input key)
- Form tambah calon di `features/pemilihan-ketua/admin-election-detail.tsx` tidak lagi meminta admin mengetik `fileKey`. Foto ketua, foto wakil, dan proposal PDF kini diunggah lewat komponen drag & drop.
- Komponen baru `features/uploads/upload-candidate-asset.tsx` (`UploadCandidateImage`, `UploadCandidatePdf`): `react-dropzone` + `useUploadThing` endpoint `onOploadCandidate` (gambar, maks 2 MB) dan `onOploadCandidatePdf` (PDF, maks 8 MB), lengkap dengan progress, validasi tipe/ukuran, pratinjau, tombol ganti/hapus, dan toast.
- Key hasil upload tetap yang disimpan ke `imageKey`/`wakilImageKey`/`proposalFileKey`; tidak ada perubahan schema/server action.

### 2026-12-02 — Detail pemilihan pakai slug + redesign halaman admin
- Route admin diubah dari `/dashboard/pemilihan/[id]` menjadi `/dashboard/pemilihan/[slug]` (termasuk `hasil` dan `pemilih`). Semua link list, form create, dan redirect setelah create memakai `election.slug`.
- `features/pemilihan-ketua/admin-election-detail.tsx`: redesign total — stat cards (calon, suara masuk, pemilih, aturan), kartu informasi pemilihan, panel aksi status, grid kartu calon dengan foto/visi/misi/program/proposal, form tambah calon memakai `Field`/`FieldDescription`, dan timeline riwayat aktivitas. Data diambil via `useElectionBySlug(slug)`.
- `features/pemilihan-ketua/admin-election-results.tsx` dan `admin-election-voters.tsx`: ikut memakai `[slug]`, resolve `electionId` dari `useElectionBySlug`, lalu query hasil/pemilih dengan id tersebut.
- `server/data/pemilihan-ketua.ts`: `getElectionBySlug` kini menyertakan `_count.candidates` agar kartu statistik detail tidak perlu query tambahan.

### 2026-12-01 — Redesign form create pemilihan (shadcn + date picker + back button)
- `features/pemilihan-ketua/admin-election-form.tsx`: form dibangun ulang dengan komponen `Field`/`FieldLabel`/`FieldError` dari `components/ui/field`.
- Input tanggal buka/tutup diganti dari `Input type="datetime-local"` menjadi `DateTimePicker` (`components/dates/date-time-picker.tsx`), mengadaptasi contoh ReUI `@reui/c-calendar-27`: Popover + Calendar + input jam dalam satu panel.
- Ditambah tombol "Kembali" ke `/dashboard/pemilihan` di atas form dan "Batal" di footer.
- Form dipecah menjadi 3 section (Informasi pemilihan, Aturan & peserta, Jadwal voting) dengan `SectionHeading` dan `FieldDescription` di setiap field, mengikuti pola `components/field/news-form.tsx` dan `event-form.tsx`.
- Slug tidak lagi ditampilkan di form create; server men-generate dari judul memakai `createSlug()` (slugify) dan menambahkan suffix `-2`, `-3`, dst. bila slug sudah dipakai. `schemas/pemilihan-ketua.ts` tetap menerima slug opsional untuk kompatibilitas. `period` dan `quorumPercent` menerima string kosong (di-transform ke `undefined`) supaya submit tidak gagal saat field opsional dibiarkan kosong.
- Setiap field kini menampilkan `FieldError` saat validasi gagal (termasuk select, tanggal, dan quorum) sehingga penyebab submit gagal terlihat.
- Tidak ada perubahan pada `openAt`/`closeAt`; keduanya tetap `Date | null`.

> Fitur baru **`pemilihan-ketua`**: memilih **ketua PPI Bartin** di web app internal,
> **mengganti Google Form**. Saat ini hanya rencana; **belum ada kode yang ditulis**.
> Plan file ini dibuat **sebelum** menulis kode sesuai `AGENTS.md` §1.

---

## Overview

**Tujuan:** mengganti Google Form dengan sistem pemilihan ketua PPI Bartin berbasis app.
Member login, melihat daftar calon, memilih **satu** kali, suara **rahasia**, hasil
dihitung (real-count), admin mengelola pemilihan + calon + hasil + audit.

**Masalah yang diselesaikan vs Google Forms:**

- Tidak perlu link publik; pemilih = member login (tidak bisa orang luar / dobel email).
- Cegah **double voting** (satu `userId` satu suara, constraint DB + transaksi).
- Suara **anonim** (tidak ada kolom pemilih di tabel suara).
- **Jadwal** status `OPEN` + batas `closeAt` + tombol admin + enforcement server-side.
- **Hitung cepat** otomatis + turnout + rekonsiliasi + export **CSV** + audit log.
- **Kelola calon** di app (foto, visi-misi, program kerja, proposal PDF), bukan di form/dokumen luar.

### Keputusan desain (rekomendasi; konfirmasi bila beda)

| Topik | Pilihan | Alasan |
|---|---|---|
| Tipe | `KETUA` default; `PASANGAN` (ketua+wakil) didukung | user minta "memilih ketua"; siap kalau pasangan |
| Pemilih | member aktif + profil lengkap + `nomorSiswa` + `emailVerified` + `!banned`; scope `MEMBERS`; opsi `ElectionVoter` snapshot | konsisten `(protected)` + `checkNoSiswa` |
| Admin | `ADMIN` + `KPU` (KPU lewat `/home/kelola-pemilihan`; ADMIN bisa lewat dashboard maupun home) | dashboard tetap khusus ADMIN; KPU tidak bisa masuk `/dashboard` |
| Anonim | secret ballot; `Vote` tanpa `voterId`, pisah `VoteReceipt`; satu transaksi | standar pemilihan |
| Ubah suara | tidak; satu suara final (`resetVoterVote` ADMIN/KPU + audit untuk koreksi) | integritas + audit |
| Kemenangan | `PLURALITY` default; `ABSOLUTE_MAJORITY` opsional; seri → TIE tanpa pemenang otomatis; `quorum` opsional | sesuai AD/ART PPI Bartin (konfirmasi) |
| Hasil | setelah `CLOSED` lalu `PUBLISHED`; flag `resultVisibility`; admin selalu | jujur soal hasil |

### Pertanyaan klarifikasi (pakai default sampai dikonfirmasi)

1. Memilih **ketua saja** atau **pasangan ketua + wakil ketua**?
2. **Siapa** boleh memilih? semua member / hanya pengurus / daftar impor?
3. Suara **rahasia** total atau real-count transparan?
4. Aturan **kemenangan** + prosedur **seri** + **quorum**? (sesuai AD/ART)
5. Hasil **dipublikasikan** ke member atau hanya admin/panitia?
6. Perlu **notifikasi** web-push (`lib/push`, `features/notifications`) buka/tutup + hasil?

---

## Database Model (Prisma)

Postgres. Tambahkan model + enum + **back-relation di `User`**. Migration:
`pnpm prisma migrate dev --name add_pemilihan_ketua` lalu `pnpm prisma generate`.

```prisma
model Election {
  id                String         @id @default(uuid())
  slug              String         @unique
  title             String
  description       String?
  period            String?                 // masa jabatan, mis. "2026/2027"
  type              ElectionType   @default(KETUA)
  status            ElectionStatus @default(DRAFT)
  openAt            DateTime?
  closeAt           DateTime?
  closedAt          DateTime?
  resultPublishedAt DateTime?
  voterScope        String         @default("MEMBERS")      // MEMBERS | PENGURUS | CUSTOM
  winnerRule        String         @default("PLURALITY")    // PLURALITY | ABSOLUTE_MAJORITY
  quorumPercent     Int?
  resultVisibility  String         @default("AFTER_CLOSE")  // AFTER_CLOSE | ADMIN_ONLY | LIVE
  eligibleCount     Int?
  createdById       String
  createdBy         User           @relation(fields: [createdById], references: [id])
  candidates        Candidate[]
  votes             Vote[]
  receipts          VoteReceipt[]
  voters            ElectionVoter[]
  auditLogs         ElectionAuditLog[]
  createdAt         DateTime       @default(now())
  updatedAt         DateTime       @updatedAt
  @@map("election")
}

model Candidate {
  id              String   @id @default(uuid())
  electionId      String
  election        Election @relation(fields: [electionId], references: [id], onDelete: Cascade)
  number          Int                       // nomor urut
  name            String                    // nama ketua
  imageKey        String?                   // foto ketua (UploadThing fileKey)
  wakilName       String?                   // wakil ketua (jika PASANGAN)
  wakilImageKey   String?
  vision          String?
  mission         String?                   // rich text / markdown
  program         String?                   // program kerja
  bio             String?
  proposalFileKey String?                   // PDF proposal
  order           Int      @default(0)
  votes           Vote[]
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  @@unique([electionId, number])
  @@index([electionId])
  @@map("candidate")
}

// Suara ANONIM. SENGAJA tidak ada kolom voterId/userId.
model Vote {
  id          String   @id @default(uuid())
  electionId  String
  election    Election @relation(fields: [electionId], references: [id], onDelete: Cascade)
  candidateId String
  candidate   Candidate @relation(fields: [candidateId], references: [id], onDelete: Cascade)
  createdAt   DateTime @default(now())
  @@index([electionId])
  @@index([candidateId])
  @@map("vote")
}

// Bukti pemilih sudah memilih. TANPA kaitan ke kandidat.
model VoteReceipt {
  id         String   @id @default(uuid())
  electionId String
  election   Election @relation(fields: [electionId], references: [id], onDelete: Cascade)
  voterId    String
  voter      User     @relation(fields: [voterId], references: [id], onDelete: Cascade)
  createdAt  DateTime @default(now())
  @@unique([electionId, voterId])
  @@map("voteReceipt")
}

// Snapshot daftar pemilih (opsional; default turun dari member aktif).
model ElectionVoter {
  id         String   @id @default(uuid())
  electionId String
  election   Election @relation(fields: [electionId], references: [id], onDelete: Cascade)
  voterId    String
  voter      User     @relation(fields: [voterId], references: [id], onDelete: Cascade)
  createdAt  DateTime @default(now())
  @@unique([electionId, voterId])
  @@map("electionVoter")
}

// Audit log. JANGAN catat kombinasi voterId + candidateId untuk event vote.
model ElectionAuditLog {
  id         String   @id @default(uuid())
  electionId String
  election   Election @relation(fields: [electionId], references: [id], onDelete: Cascade)
  actorId    String?                       // admin; null untuk sistem
  action     String                        // OPEN, CLOSE, PUBLISH_RESULTS, ADD_CANDIDATE, ...
  meta       String?                        // JSON string (tanpa data pilihan pemilih)
  createdAt  DateTime @default(now())
  @@index([electionId])
  @@map("electionAuditLog")
}

enum ElectionType   { KETUA PASANGAN }
enum ElectionStatus { DRAFT SCHEDULED OPEN CLOSED PUBLISHED ARCHIVED }
```

**Back-relation di `User` (tambahkan):**
```prisma
electionsCreated Election[]      // untuk Election.createdBy
voteReceipts     VoteReceipt[]   // untuk VoteReceipt.voter
electionVoters   ElectionVoter[] // untuk ElectionVoter.voter
```
`Vote` tidak punya relasi ke `User`. Beri `@relation("name", ...)` bila ambigu.

**Anonimitas & integritas (jujur):** pemisahan `Vote` (tanpa pemilih) + `VoteReceipt`
(tanpa kandidat) mencegah linking di level aplikasi; insert keduanya dalam satu `$transaction`.
**Tidak** diklaim cryptographic verifiable voting. Operator DB secara teori bisa korelasi
timestamp/urutan insert (`createdAt` sama); skala PPI Bartin diterima. Hardening future:
random delay, blind token, hitung di luar DB utama. Tidak simpan IP/UA vote; audit log tidak
catat kombinasi pemilih+kandidat.

---

## Server Actions

`server/actions/pemilihan-ketua.ts`, `"use server"`, return **`TServerPrompt<T>`** (`@/types`).
Semua action `try/catch`, **auth di awal**, **Zod safeParse server-side**, **role/ownership check**,
**tidak expose data sensitif**. Pengelola pemilihan = `getCurrentUserRole()` bernilai `ADMIN` atau
`KPU`. Pemilih = `studentAccount()` + `(protected)` + eligibility. **Jangan `safeDb` di jalur auth/vote.**

### Pengelola pemilihan (`ADMIN` + `KPU`)

| Action | Path | Input | Output | Auth |
|---|---|---|---|---|
| `createElection` | `server/actions/pemilihan-ketua.ts` | `createElectionSchema` | `TServerPrompt<{ id; slug }>` | ADMIN/KPU |
| `updateElection` | `server/actions/pemilihan-ketua.ts` | `id` + `updateElectionSchema` | `TServerPrompt` | ADMIN/KPU |
| `setElectionStatus` | `server/actions/pemilihan-ketua.ts` | `id`, `to`, opsi | `TServerPrompt` | ADMIN/KPU + validasi transisi |
| `deleteElection` | `server/actions/pemilihan-ketua.ts` | `id` | `TServerPrompt` | ADMIN/KPU + hanya DRAFT/tanpa vote |
| `createCandidate` | `server/actions/pemilihan-ketua.ts` | `electionId` + `candidateSchema` | `TServerPrompt<Candidate>` | ADMIN/KPU |
| `updateCandidate` | `server/actions/pemilihan-ketua.ts` | `id` + `candidateSchema` | `TServerPrompt` | ADMIN/KPU |
| `deleteCandidate` | `server/actions/pemilihan-ketua.ts` | `id` | `TServerPrompt` | ADMIN/KPU + tolak bila OPEN/CLOSED/punya vote |
| `addElectionVoters` | `server/actions/pemilihan-ketua.ts` | `electionId`, `voterIds[]` | `TServerPrompt<{ added }>` | ADMIN/KPU |
| `removeElectionVoter` | `server/actions/pemilihan-ketua.ts` | `electionId`, `voterId` | `TServerPrompt` | ADMIN/KPU |
| `publishResults` | `server/actions/pemilihan-ketua.ts` | `id` | `TServerPrompt` | ADMIN/KPU + CLOSED + hitung selesai |
| `resetVoterVote` | `server/actions/pemilihan-ketua.ts` | `electionId`, `voterId` | `TServerPrompt` | ADMIN/KPU + audit (koreksi) |

### Pemilih (member)

| Action | Path | Input | Output | Auth |
|---|---|---|---|---|
| `castVote` | `server/actions/pemilihan-ketua.ts` | `castVoteSchema` (`electionId`, `candidateId`) | `TServerPrompt<{ receiptId }>` | member + eligible + OPEN + belum memilih + transaksi atomik + unique backstop + tidak log pilihan |
| `getMyVoteStatus` | `server/actions/pemilihan-ketua.ts` | `electionId` | `TServerPrompt<{ voted }>` | member (lihat SENDIRI saja) |

### `castVote` — transaksi inti

```ts
// auth: const session = await studentAccount();
// parsed = castVoteSchema.safeParse(input); if (!parsed.success) ...
await prisma.$transaction(async (tx) => {
  const election = await tx.election.findUnique({ where: { id } });
  // status==="OPEN" && now<=closeAt (openAt hanya catatan jadwal)
  // kandidat ada && kandidat.electionId===election.id
  // eligible (scope/snapshot + profile + !banned + emailVerified + nomorSiswa)
  // existing = await tx.voteReceipt.findUnique({ where: { electionId_voterId } }); if (existing) throw
  await tx.voteReceipt.create({ data: { electionId, voterId } });  // TANPA candidateId
  await tx.vote.create({ data: { electionId, candidateId } });     // TANPA voterId
});
// catch Prisma P2002 -> { success:false, error:"Anda sudah memilih" }; jangan catat pilihan ke log
```

### Server data (`server/data/pemilihan-ketua.ts`, `React.cache`, `safeDb` hanya non-kritis)

| Fungsi | Deskripsi |
|---|---|
| `getElections()` / `getElectionBySlug(slug)` | daftar/detail; **tidak** memuat voter info ke klien member |
| `getCandidates(electionId)` | calon terurut `number/order` |
| `getMyElectionState(electionId, userId)` | `{ eligible, voted, open, canVote }` user saat ini |
| `getResults(electionId)` | agregat `Vote.groupBy` + total + turnout; **hanya** panggil bila boleh dilihat |
| `getTurnout(electionId)` | `receipts / eligible`; tidak bocorkan pemilih |
| `getEligibleVoters(electionId)` | ADMIN only; voter id/name; **tidak** join kandidat |
| `getAuditLog(electionId)` | ADMIN only |

### Schemas (`schemas/pemilihan-ketua.ts`, tanpa barrel, Zod 4)

- `createElectionSchema`, `updateElectionSchema`, `candidateSchema`, `castVoteSchema`.
- `castVoteSchema` hanya `electionId` + `candidateId`; **tidak ada field pemilih**.
- Validasi lintas-field `openAt < closeAt` di **server**.

---

## Client Components

Feature **`features/pemilihan-ketua/`** (aturan repo: **tidak ada** `hooks/`/`types/`/`utils/`
di dalam feature).

```
features/pemilihan-ketua/
  pemilihan-page.tsx            # /home/pemilihan list + banner
  pemilihan-detail-page.tsx     # detail + daftar calon
  candidate-card.tsx            # kartu calon
  candidate-profile.tsx         # profil calon + unduh proposal
  vote-dialog.tsx               # AlertDialog konfirmasi (a11y focus trap)
  vote-status-badge.tsx         # status outline + teks
  voting-countdown.tsx          # countdown
  hasil-page.tsx                # real-count + turnout + pemenang + seri
  terima-kasih-page.tsx
  admin-election-list.tsx       # /dashboard/pemilihan
  admin-election-form.tsx       # TanStack Form + components/ui/field + Zod
  admin-candidate-form.tsx      # + UploadThing foto/PDF
  admin-candidate-list.tsx
  admin-voter-list.tsx          # siapa sudah memilih (tanpa pilihan)
  admin-results.tsx             # hitung + rekonsiliasi + export CSV
  admin-audit-log.tsx
```

**Root (wajib repo):**
- `hooks/use-pemilihan-ketua.ts` — TanStack Query (`useElections`, `useElection`, `useCandidates`,
  `useMyVoteStatus`, `useResults`, `useCastVote`, admin mutations; `useMutation` + invalidate + `sonner`).
- `types/pemilihan-ketua.ts` — `TElection`, `TCandidate`, `TElectionStatus`, `TElectionResult`, `TTurnout`.
- `utils/pemilihan-ketua.ts` — pure: `isVotingOpen`, `computeResults`, `tallyWinner`, `calcTurnout`,
  `formatSisaWaktu`. → test `__tests__/pemilihan-ketua.test.ts` (Vitest).

**Pola:** `@tanstack/react-form` + `components/ui/field`; Server Components fetching; TanStack Query
klien; `next/dynamic` komponen berat; **tidak barrel schemas**; icons Lucide existing; error `sonner`;
skeleton `components/skeletons/`; empty state `text-disabled` + satu CTA. `TServerPrompt` dari `@/types`.

**UploadThing** `app/api/uploadthing/core.ts`: tambah `onOploadCandidate` (image 2MB) +
`onOploadCandidatePdf` (PDF), keduanya memakai middleware **ADMIN/KPU check**; simpan **`fileKey`**,
bukan URL penuh.

**Admin nav:** item "Pemilihan Ketua" di `components/sidebar/app-sidebar.tsx` (ADMIN, ke
`/dashboard/pemilihan`); entry **Kelola Pemilihan** di tab Pengaturan profil
(`/home/kelola-pemilihan`) untuk ADMIN + KPU. Member `/home/pemilihan` di
`components/shared/navigation/nav-main-event.tsx` (kalau cocok). **Dashboard `/dashboard/*`
sudah gate `role!=="ADMIN"→redirect("/home")`; pengelolaan di home punya gate sendiri.**

---

## Routes

### Member — `(protected)`, `HomeLayoutComponent`

| URL | Akses | Layout |
|---|---|---|
| `/home/pemilihan` | member (protected) | `HomeLayoutComponent` |
| `/home/pemilihan/[slug]` | member (protected) | `HomeLayoutComponent` |
| `/home/pemilihan/[slug]/calon/[id]` | member (protected) | `HomeLayoutComponent` |
| `/home/pemilihan/[slug]/terima-kasih` | member (protected) | `HomeLayoutComponent` |
| `/home/pemilihan/[slug]/hasil` | member (protected); konten setelah `PUBLISHED`/flag | `HomeLayoutComponent` |

`(protected)/layout.tsx` redirect `/login`, `/register-profile`, `/complete-profile`. Route ini
memanggil session/`headers()` → **wajib dinamis; jangan `generateStaticParams`/`revalidate`**
(lihat `docs/file-placement.md`).

### Admin — `(protected)/dashboard`, `ADMIN`

| URL | Akses | Layout |
|---|---|---|
| `/dashboard/pemilihan` | ADMIN | Dashboard + `AppSidebar` |
| `/dashboard/pemilihan/create` | ADMIN | — |
| `/dashboard/pemilihan/[slug]` | ADMIN | — |
| `/dashboard/pemilihan/[slug]/hasil` | ADMIN | — |
| `/dashboard/pemilihan/[slug]/pemilih` | ADMIN | — |

### Admin/KPU — `(protected)/home/kelola-pemilihan`, `ADMIN` + `KPU`

| URL | Akses | Layout |
|---|---|---|
| `/home/kelola-pemilihan` | ADMIN, KPU | `HomeLayoutComponent` |
| `/home/kelola-pemilihan/create` | ADMIN, KPU | `HomeLayoutComponent` |
| `/home/kelola-pemilihan/[slug]` | ADMIN, KPU | `HomeLayoutComponent` |
| `/home/kelola-pemilihan/[slug]/edit` | ADMIN, KPU | `HomeLayoutComponent` |
| `/home/kelola-pemilihan/[slug]/hasil` | ADMIN, KPU | `HomeLayoutComponent` |
| `/home/kelola-pemilihan/[slug]/pemilih` | ADMIN, KPU | `HomeLayoutComponent` |

Gate ada di `app/(protected)/home/kelola-pemilihan/layout.tsx` (`getCurrentUserRole`; role lain
`redirect("/home")`). Komponen admin dipakai bersama oleh kedua area dan memilih base link lewat
`useElectionAdminBasePath()`.

---

## Security

Checklist wajib repo §8 + spesifik pemilihan:

- **Auth di server action**; jangan percaya client. Member `studentAccount()`; pengelola pemilihan
  `ADMIN`/`KPU` lewat `requireElectionManager()`.
- `(protected)` + profil lengkap + `nomorSiswa` + `emailVerified` + `!banned` (+ `banExpires`) pemilih.
- **Role/ownership** — hanya `ADMIN`/`KPU` kelola election/calon/hasil/pemilih; pemilih hanya status
  sendiri (`voted`); **`getMyVoteStatus` hanya self**; `getVoterPool`/`getElectionVoters`/
  `getVotedVoters`/`getAuditLog` menolak role lain; `getElections({ includeDrafts: true })` juga.
- **Validasi server** Zod + re-check status/eligible/candidate di `castVote`. `status==="OPEN"` dan
  `now<=closeAt`; `openAt` hanya catatan jadwal. Jam server UTC, tampilkan waktu lokal. Candidate `electionId` cocok.
- **Satu suara** `@@unique([electionId, voterId])` + `$transaction` + `P2002`; cegah race/double-submit;
  tidak edit/undo (kecuali `resetVoterVote` ADMIN/KPU + audit).
- **Anonimitas** `Vote` tanpa `voterId`; pisah `VoteReceipt`; tidak log kombinasi; tidak expose
  pemilih→pilihan; tidak simpan IP/UA; hasil hanya agregat. Lihat catatan §Database.
- **Hasil tidak dispoof** hitung server dari DB; `resultVisibility` + `resultPublishedAt`.
- **Audit** `ElectionAuditLog`; tidak catat kombinasi pemilih+kandidat.
- **Tidak expose data sensitif** return field spesifik; `email`/`nomorSiswa` tidak ke klien member.
- **Route gating** `/dashboard/pemilihan*` ADMIN; `/home/kelola-pemilihan*` ADMIN/KPU;
  `/home/pemilihan*` protected; proxy optimistic, pengecekan sebenarnya server. `proxy.ts` tidak taruh logika DB.
- **Env** tidak ada env baru; **dilarang `process.env.X`** di luar `lib/env/index.ts`; kalau perlu tambah
  Zod + `.env.example`. (`DATABASE_URL`, `BETTER_AUTH_*`, `UPLOADTHING_TOKEN` sudah ada.)
- **`safeDb`** hanya non-kritis; **tidak** auth/vote/hasil; `Vote`/`VoteReceipt` tidak dikembalikan mentah.

---

## Workflow

### Admin / Panitia (`/dashboard/pemilihan` atau `/home/kelola-pemilihan`, `ADMIN`/`KPU`)

```
DRAFT -> (calon + jadwal + syarat + review) -> SCHEDULED (notif) ->
OPEN (manual; openAt diisi waktu buka; memilih sampai closeAt) ->
CLOSED (manual; suara dikunci) ->
[hitung + rekonsiliasi #Vote==#VoteReceipt + turnout + quorum + seri + winnerRule + export CSV] ->
PUBLISHED (notif) -> ARCHIVED
```
- Transisi divalidasi **server**. `DRAFT` sembunyi dari member.
- Push notification dikirim ke semua subscriber web-push (kecuali admin yang melakukan aksi) saat `SCHEDULED`, `OPEN`, `CLOSED`, dan `PUBLISHED`. `SCHEDULED` menyertakan jadwal WIB; `CLOSED` mengarah ke detail.
- `OPEN` terjadi lewat tombol admin; `openAt` diisi `now` saat dibuka. Setelah `closeAt` lewat suara otomatis ditolak meski status masih `OPEN`; admin tetap perlu menutup untuk publikasi.
- Audit tiap aksi admin + buka/tutup + publish + reset.

### Member (pemilih)

```
login(member, profil lengkap) -> /home/pemilihan (+banner) ->
detail [slug] (jadwal WIB + countdown + syarat + calon) ->
profil calon -> PILIH 1 -> dialog KONFIRMASI -> castVote (server validasi + transaksi + anonim) ->
terima kasih (tidak tampil pilihan; "Sudah memilih"; tidak bisa lagi) ->
hasil (setelah PUBLISHED + flag; agregat + turnout; tidak tahu siapa memilih apa)
```

---

## Userflow

### Member

| # | Layar/aksi | Catatan |
|---|---|---|
| U0 | `/login` | harus login; `(protected)` redirect; profil lengkap |
| U1 | banner `/home` | tampil bila ada election SCHEDULED/OPEN/CLOSED/PUBLISHED; ringkasan pemenang saat hasil terlihat |
| U2 | `/home/pemilihan` | pencarian + filter status; kartu menampilkan pemenang bila hasil terlihat; empty state + 1 CTA; skeleton |
| U3 | `/home/pemilihan/[slug]` | status, jadwal, syarat, panel state, daftar calon lengkap + pilih |
| U4 | kartu calon | foto, nomor, visi, misi, program, bio, wakil, proposal; tombol "Pilih calon" |
| U5 | dialog konfirmasi | ringkasan calon + "tidak bisa diubah" + Batal/Konfirmasi; `aria` focus trap |
| U6 | submit | tombol disabled + `aria-busy`; `sonner`; **tidak** optimistic vote |
| U7 | `/.../terima-kasih` | "Suara Anda tercatat", rahasia, tidak tampil pilihan |
| U8 | `/.../hasil` | setelah `PUBLISHED`; tabel; total; turnout; pemenang; seri |
| E* | edge | belum login→login; profil→complete-profile; belum eligible→pesan; belum buka→countdown; sudah tutup→hasil; **sudah memilih→tolak**; **race 2 tab→unique+transaksi**; kandidat invalid→tolak; kosong→empty |

### Admin

`/dashboard/pemilihan` list + status + turnout + aksi; `create` form; `[slug]` kelola calon + upload +
jadwal + Buka/Tutup + pemilih + preview; `[slug]/hasil` hitung + rekonsiliasi + seri + CSV + publish +
audit; `[slug]/pemilih` siapa sudah memilih (**tanpa pilihan**) + export partisipasi.

---

## Design Tokens

- **CSS variables only**, tidak hardcode hex/rgb. `--primary`, `--muted`, `--foreground`, `--background`,
  `--border`, `--success`, `--warning`, `--danger`, `--info`, dll. (token di `app/globals.css`.)
- Status **outline** (tidak fill): `--success/--warning/--danger/--info`; **warna bukan satu-satunya
  indikator** (teks/icon). 
- **Spacing 8px grid.** Font **Inter (sans)** + **JetBrains Mono (data)**. Type scale guideline.
- **Button 4 variant**: `primary`, `outline`, `ghost`, `destructive`. Tidak ada colored fill / shadow static.
- **Cards** A (vertical/image-led) / B (horizontal/content-led). Kartu calon image-led.
- **Empty state** `text-disabled` centered + satu CTA. **Loading** skeleton. **Error** `sonner`.
- **Aksesibilitas:** keyboard; `<button>` bukan `<div onClick>`; `<nav/<main/<section`; label
  `htmlFor`/`aria-label`; `alt` deskriptif / `alt=""`; `aria-live` status; `aria-busy`; `role="status"`;
  focus mgmt dialog; `sr-only`; kontras; tidak mengandalkan warna.
- **Catatan repo:** `AGENTS.md` merujuk `design-guideline.md`, tapi file itu **tidak ada** saat ini;
  pakai token di `app/globals.css`, dan buat/update `design-guideline.md`. Update `docs/file-placement.md`.

---

## Performance (`docs/performance-plan.md`, Vercel React Best Practices)

- **Server Components** fetching; klien hanya interaktivitas (vote dialog, countdown, upload, admin filter).
- **`React.cache()`** dedup query; **TanStack React Query** klien (bukan fetch manual `useEffect`).
- **`next/dynamic`** komponen berat (Tiptap, UploadThing, date picker); `useMemo/useCallback`.
- **`safeDb(op, fallback, ctx)`** hanya non-kritis; `safeStaticParams`; **dilarang `generateStaticParams`
  di route session**; route dinamis. **Tidak barrel import schemas.**

---

## Testing Checklist

Repo tidak mewajibkan unit test semua; **server action punya manual checklist di plan file**.
**Vitest** untuk pure fn `__tests__/pemilihan-ketua.test.ts`; **tidak** test komponen UI kecuali diminta.

### Template wajib repo

- [ ] Happy path
- [ ] Unauthorized access -> redirect
- [ ] Input invalid -> error message muncul
- [ ] Empty state -> tampil dengan benar

### `castVote` + admin

- [ ] Happy: member eligible + OPEN + 1 calon -> `Vote`+`VoteReceipt` +1; **tidak ada `voterId` di `Vote`**.
- [ ] Unauthorized (tidak login) -> tolak/redirect; profil belum lengkap -> redirect; tidak ada vote.
- [ ] Belum eligible -> error jelas; tidak ada vote.
- [ ] Input invalid (`electionId`/`candidateId` kosong/salah) -> error + `fieldErrors`; tidak ada vote.
- [ ] Status bukan OPEN / sesudah `closeAt` -> tolak; tidak ada vote. OPEN meski `openAt` di masa depan -> boleh (status sumber kebenaran).
- [ ] **Double vote** (2x termasuk paralel) -> hanya 1; `P2002` -> "sudah memilih".
- [ ] Calon bukan punya election ini -> tolak.
- [ ] `castVote` tidak bocorkan pilihan; `getMyVoteStatus` hanya `voted` self.
- [ ] Role selain `ADMIN`/`KPU` -> tolak; `/dashboard/pemilihan*` redirect `/home`;
      `/home/kelola-pemilihan*` role lain redirect `/home`; `/home/pemilihan*` redirect `/login`.
- [ ] KPU bisa membuat pemilihan, menambah calon, mengatur pemilih, dan publikasi hasil; `PENGURUS`/`USER` ditolak.
- [ ] Hasil member hanya setelah `PUBLISHED`/flag; agregat benar; **total `Vote` == total `VoteReceipt`**.
- [ ] Turnout + quorum; seri -> TIE; winnerRule benar; tidak ada pemenang otomatis saat seri.
- [ ] Empty (tidak ada election / tidak ada calon) + skeleton + toast error.
- [ ] Audit log admin tercatat; vote event tidak kombinasi pemilih+kandidat; `resetVoterVote` ADMIN/KPU + audit.

### Pure utils (`__tests__/pemilihan-ketua.test.ts`)

- [ ] `isVotingOpen`, `computeResults`, `tallyWinner`, `calcTurnout` benar (+seri +kosong).
- [ ] `resolveElectionAdminBasePath` memilih `/home/kelola-pemilihan` untuk route home dan default dashboard.

---

## Verifikasi wajib (repo §12) — setelah kode ditulis

```bash
pnpm prisma migrate dev --name add_pemilihan_ketua
pnpm prisma generate
pnpm lint     # ESLint, tidak ada error
pnpm build    # atau npx next build; TypeScript + Next build sukses   (URUTAN WAJIB)
```
Jangan lanjut kalau error. Tambahan: `pnpm vitest run __tests__/pemilihan-ketua.test.ts`.
Verifikasi terakhir dijalankan **2026-12-07**: `pnpm lint`, `pnpm build`, dan Vitest lolos.

---

## Files yang dibuat / diupdate

**Baru:** `schemas/pemilihan-ketua.ts`, `server/actions/pemilihan-ketua.ts`,
`server/data/pemilihan-ketua.ts`, `types/pemilihan-ketua.ts`, `hooks/use-pemilihan-ketua.ts`,
`utils/pemilihan-ketua.ts`, `features/pemilihan-ketua/...`,
`app/(protected)/home/kelola-pemilihan/...` (pengelolaan ADMIN/KPU), routes §Routes,
`__tests__/pemilihan-ketua.test.ts`, migration `prisma/migrations/*_add_pemilihan_ketua/`,
migration `prisma/migrations/20261207000000_add_kpu_role/`.
**Diupdate:** `prisma/schema.prisma` (role `KPU`), `schemas/admin-dashboard.ts`,
`server/data/admin-dashboard.ts`, `features/dashboard/components/admin-users-table.tsx`,
`app/api/uploadthing/core.ts`,
`app/(protected)/dashboard/layout.tsx` (nav), `components/sidebar/app-sidebar.tsx`,
`features/account/profile/tab-pengaturan.tsx` (entry Kelola Pemilihan),
`components/shared/navigation/nav-main-event.tsx`, `docs/file-placement.md`,
`docs/archive/features/pemilihan-ketua-plan.md`, `design-guideline.md` (buat jika belum),
`.env.example`+`lib/env/index.ts` (kalau env baru).

---

## Commit convention (repo §13)

Conventional Commits; scope `pemilihan-ketua`; satu commit = satu concern; deskripsi singkat (ID boleh).
```
feat(pemilihan-ketua): tambah model Prisma election/candidate/vote
feat(pemilihan-ketua): tambah server action castVote + admin election
feat(pemilihan-ketua): halaman pemilihan & profil calon member
feat(pemilihan-ketua): dashboard admin + hasil + export CSV
docs(pemilihan-ketua): update plan + file-placement
```
Commit setelah `pnpm lint` + `pnpm build` hijau. **Commit ini hanya untuk plan file.**

---

## Non-goal fase 1 & future hardening

**Non-goal:** verifiable/blind-signature voting; multi-round otomatis; realtime websocket hasil; suara
fisik/hybrid; i18n; seri otomatis putaran kedua; `PENGURUS` sebagai pengelola pemilihan. **Future:** anonimitas lebih kuat
(random delay/blind token); `resultVisibility=LIVE`; notifikasi in-app (bell/inbox); impor `ElectionVoter` CSV;
auto-close; seri→putaran kedua; `allowAdminEntry`.

---

## Mapping Google Forms -> app ini

| Google Forms | Fitur ini |
|---|---|
| Link publik | Hanya member login + eligibility + profil lengkap |
| Double-submit / email beda | `@@unique([electionId, voterId])` + transaksi + satu suara |
| Tidak tahu siapa sudah memilih | `VoteReceipt` + admin pemilih (tanpa pilihan) + turnout |
| Jawaban dengan identitas | Suara **anonim** terpisah receipt |
| Hitung manual spreadsheet | Real-count + rekonsiliasi + **CSV** |
| Calon di deskripsi form | Kelola calon + foto + visi-misi + proposal |
| Jadwal manual | status OPEN + `closeAt` + cek server; `openAt` catatan waktu buka |
| Tidak ada audit | `ElectionAuditLog` |
