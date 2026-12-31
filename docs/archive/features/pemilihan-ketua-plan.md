# Pemilihan Ketua — Plan

status: done

## Changelog

### 2026-12-31 (revisi 90) — Toggle visibilitas anggota lewat DB

- `NEXT_PUBLIC_ELECTION_ENABLED` dihapus dari `lib/env/index.ts` dan `.env.example`. Penggantinya model singleton `ElectionSetting` (`election_setting`, id 1) dengan default `enabled: false` bila baris/tabel belum ada.
- Switch on/off ada di `/dashboard/settings` (khusus ADMIN) lewat `ElectionVisibilityCard` dan server action `setElectionEnabled`; KPU tidak bisa mengubahnya.
- Saat OFF: anggota tidak melihat banner/menu dan diarahkan dari `/home/pemilihan`; ADMIN/KPU tetap bisa mengakses `/home/kelola-pemilihan`, `/dashboard/pemilihan`, dan halaman pemilihan untuk pengecekan.
- Saat OFF: `castVote` dan `getMyVoteStatus` ditolak; semua `sendPushToAll` pemilihan (status berubah & publikasi hasil) dilewati.
- Detail: `docs/archive/features/pemilihan-visibilitas-anggota-plan.md`.

### 2026-12-31 (revisi 89) — Perbaikan sisa konflik PR #50

- `pemilihan-detail-page.tsx`, `ballot.tsx`, dan `result-summary.tsx` dikembalikan ke desain revisi 88. Penggabungan PR #50 meninggalkan tag JSX yang tidak cocok, sehingga build gagal.
- Fitur KPU dari PR #50 (menyalakan voting kembali, mengubah calon kapan saja, hasil anggota menunggu publikasi) tidak diubah.

### 2026-12-31 (revisi 88) — Kerahasiaan suara dan tombol mundur

- `getResults` hanya untuk yang login, dan mengembalikan `null` selama hasilnya belum boleh dilihat anggota. Sebelumnya jumlah suara ikut terkirim ke browser, bahkan tanpa login. ADMIN/KPU tetap menerima angkanya.
- `getElectionBySlug`, `getElectionById`, dan `getCandidates` tidak lagi mengirim pemilihan Draft ke selain ADMIN/KPU.
- `castVote` menyimpan `Vote.createdAt` yang sama untuk semua suara, supaya suara tidak bisa dicocokkan dengan waktu `VoteReceipt`. Skema tidak berubah. Suara lama masih menyimpan waktu aslinya.
- `resetVoterVote` beserta tombol, hook, dan skemanya dihapus: suara lamanya tidak bisa dihapus, jadi reset membuat satu orang dihitung dua kali.
- Banner hasil di beranda tidak lagi punya tombol "Daftar pemilihan", dan halaman detail pemilihan yang sudah selesai tidak lagi punya tautan "Pemilihan". Keduanya menuju daftar kosong.
- Peralihan halaman berhenti menunggu begitu pengguna pergi lewat tombol mundur (`watchDetour` di `paper-screen.ts`). Sebelumnya layarnya tertutup sampai 10 detik.

Uji manual:

- [x] Tanpa login atau sebagai anggota, `getResults` saat voting dibuka mengembalikan `null`
- [x] Setelah hasil terbit, anggota melihat hasilnya
- [x] Tombol mundur di tengah animasi masuk dan pulang
- [ ] ADMIN/KPU tetap melihat hasil sementara di halaman kelola

### 2026-12-28 (revisi 87) — "Pikir sendiri" memakai resep poster pilihan

- Diminta: cocok dengan desain halamannya. Potongan wajah (revisi 86) diganti susunan yang sama dengan poster SETUJU dan TIDAK: judul krem berbayang hitam, piringan hitam, patung sebagai `PaperCut`, sobekan kertas suara di sekelilingnya, dan `.lembar` krem untuk "SENDIRI." dan ajakannya.
- Kertas yang menutupi wajah menyingkir ke pinggir mengikuti guliran, seperti orang di aturan main; lalu matanya dilingkari seperti di sampul.
- `sliced-face.tsx` diganti `loose-papers.tsx`: tiap sobekan bisa digeser jari ke samping, lalu kembali. Hiasan saja. Gambarnya `pikir-patung.webp` dan `pikir-kertas-1..6.webp`.
- Dasar posternya ditutup gelombang krem, bukan garis lurus.

### 2026-12-28 (revisi 86) — Wajah yang disusun

- Poster "Pikir sendiri" dirancang ulang supaya serumpun dengan sampul: bidang merah kusut, judul putih, guntingan kertas bertepi krem, pita hitam di mata, dan label hitam miring. Kertas "kata orang" dan bidang hitamnya dihapus.
- Patungnya dipotong enam lembar (`pikir-potong-1..6.webp`, `scripts/pikir-pemilu.py`) yang bergeser menyatu mengikuti guliran; setelah itu matanya dilingkari dan "SENDIRI." naik.
- Baru: `sliced-face.tsx`. Tiap lembar bisa digeser jari atau tetikus ke samping, tetangganya ikut tertarik, lalu semuanya memantul kembali. Gulir tegak tetap milik halaman. Hiasan saja, jadi tidak ada isi yang bergantung padanya; dengan gerak minimal wajahnya langsung utuh.

### 2026-12-28 (revisi 85) — Sambungan ke "Pikir sendiri"

- Bacaan visi misi dan poster "Pikir sendiri" sama-sama hitam, jadi kini disambung pita kertas suara (`SeamOver` di `rules-poster.tsx`), sama seperti sambungan bagian lain. Gelombang krem dan sobekan di antaranya dihapus; keduanya tetap ada bila posternya tidak tampil (`joined` di `OptionsGuide`).
- Garis krem di bawah kata "Atau" pada layar HP hilang: bidang hitamnya masuk ke bawah poster sesudahnya.
- Garis rambut di dekat sudut kertas (`.lembar`) ditambal.

### 2026-12-27 (revisi 84) — Lepaskan kata orang

- Poster "Pikir sendiri" ditata ulang supaya sebahasa dengan sampul: latar hitam, satu lingkaran merah, patung David besar, dan judul Anton datar di belakang kepalanya. Sinar, huruf kertas, dan serpihan di pinggir dihapus.
- Wajahnya mula-mula tertutup kertas "Katanya", "Ikut teman", "Terserah", potongan koran, dan turus. Mengikuti guliran, kertasnya lepas satu per satu sampai matanya terlihat, lalu dilingkari merah seperti mata di sampul. Kata-katanya tidak menyebut pilihan mana pun.
- `scripts/pikir-pemilu.py` kini hanya membuat `pikir-patung` dan `pikir-kertas-1..5`; judulnya teks biasa. Gaya `.apung` dihapus.

### 2026-12-27 (revisi 83) — Judul yang meledak dari kepala

- Poster "Pikir sendiri": huruf P-I-K-I-R kini meledak keluar dari kepala patungnya dan melempar bagian atas kepalanya, dengan sinar merah hitam dari pusat ledakan. "Sendiri" datang bersama kertas hitam yang naik dari bawah, jadi krem di atas hitam dan terbaca jelas.
- Serpihannya enam, ukurannya beragam dan mengisi pinggir: dua tanda tanya, surat suara kosong, visi, misi, sidik jari. Di layar jangkung semuanya naik bersama (`--naik`).
- `scripts/pikir-pemilu.py` membuat `pikir-huruf-1..5` dan `pikir-judul` menggantikan `pikir-judul-1..2`; `pikir-serpih-7..8` dihapus.

### 2026-12-27 (revisi 82) — Kepala yang terbuka

- Poster "Pikir sendiri" dirombak menjadi kolase di latar merah: mengikuti guliran, kepala patungnya tersobek terbuka dan delapan serpihan kertas (visi, misi, tanda tanya, surat suara, sidik jari, turus) menyembur keluar, lalu "Sendiri" ditempel di depannya. Surat suaranya kosong, jadi tetap netral.
- Serpihannya terus melayang pelan (`.apung` di `globals.css`), mati bila gerak dikurangi.
- `scripts/pikir-pemilu.py` kini membuat `pikir-badan`, `pikir-tutup`, `pikir-rongga`, `pikir-serpih-1..8`, dan `pikir-judul-1..2`; `pikir-patung.webp` dihapus.

### 2026-12-27 (revisi 81) — Poster "Pikir sendiri"

- Poster baru `think-poster.tsx` di antara visi misi dan surat suara: patung David yang sedang menimbang, judul "Pikir sendiri.", dan "Baca, timbang, lalu putuskan." Tidak menyebut atau condong ke pilihan mana pun, dan hanya tampil untuk anggota yang masih bisa memilih.
- Titik merah di ujung judulnya jatuh mengikuti guliran dan membesar menjadi piringan di belakang kepala patungnya. Tanpa gerak, posternya langsung lengkap.
- Gambarnya `pikir-patung.webp`, dibuat `scripts/pikir-pemilu.py` dari foto Pexels 12371872 (bebas pakai dan ubah; foto aslinya tidak disimpan di repo).

### 2026-12-27 (revisi 80) — Sosok bermantel di sampul "sudah memilih"

- Orang di sampul "Suaramu sudah tercatat" diganti sosok bermantel panjang yang tertiup angin, berdiri di balok beton dan menatap mataharinya, mengikuti poster rujukan. Digambar oleh `scripts/sudah-memilih-pemilu.py`, bukan foto, jadi skripnya tidak lagi butuh foto model.
- Sosok dan baloknya satu lapisan (`sudah-memilih-orang.webp`), supaya kakinya selalu menapak, juga saat naik dari balik tebing di transisinya. Lapisannya tidak lagi condong mengikuti jari.

### 2026-12-27 (revisi 79) — Turus ditulis tangan

- Turus di lembar "Dihitung" digambar ulang sebagai lima sapuan spidol (`kalender-turus-1..5.webp`, dari `scripts/kalender-pemilu.py`), berjarak sama dan dicoret tepat di tengah. `sesudah-turus*.webp` dihapus.
- Goresannya tidak lagi mengikuti guliran: begitu lembar pertama jatuh, kelimanya ditulis berurutan (sekitar 1,6 detik). Lembarnya baru bisa disobek setelah selesai ditulis, dan ditulis ulang bila lembar pertama terpasang lagi.
- Peralihan ke lembar 3D tidak lagi mengubah bintik, warna, atau letak tulisannya: gambarnya dicetak sekali, letak kalendernya di piksel utuh, dan sobekan lembar pertama tetap terlihat.

### 2026-12-27 (revisi 78) — Lembar kalender jadi kertas 3D

- Gulungan CSS diganti kertas tiga dimensi di `features/pemilihan-ketua/paper-tear.ts` (WebGL tanpa pustaka tambahan): sudutnya menggulung melengkung, tulisannya ikut tertekuk dan tembus samar di punggungnya, bayangannya jatuh ke lembar di bawah.
- Lembarnya sobek dari kanan di garis perforasi dengan serat putih, menyisakan sobekan di penjilid. Lengkung dan sobekannya mengikuti guliran; setelah lepas, lembarnya jatuh sendiri. Digulir balik, lembarnya terpasang lagi.
- Isi lembar tetap teks biasa di DOM. Tanpa WebGL lembarnya turun utuh; dengan gerak dikurangi, ketiga lembar berjajar ke bawah.
- Kertasnya lebih hangat dengan perforasi (`scripts/kalender-pemilu.py`), dan penjilidnya memakai tekstur kertas kusut.

### 2026-12-27 (revisi 77) — Teks tombol terima kasih

- Tombol di halaman terima kasih berubah dari "Kembali ke pemilihan" menjadi "Apa selanjutnya?", karena halaman tujuannya kini menjelaskan yang terjadi setelah memilih. Tombol di halaman hasil dan saat suara belum tercatat tetap "Kembali ke pemilihan".

### 2026-12-27 (revisi 76) — Kalender sobek dari kertas

- Kalender "Selanjutnya" pindah ke `calendar-poster.tsx`. Penjilid merahnya tetap di tempat; lembarnya terangkat dari sudut kanan bawah, menggulung, robek dari penjilid, lalu jatuh. Sisa sobekannya tertinggal di bawah penjilid.
- Gulungannya CSS yang mengikuti guliran, tanpa JavaScript: jendela di garis lipatan dan punggung kertas yang dicerminkan (`.lipat` di `globals.css`). Setiap putaran dan geseran dibatalkan di elemen dalamnya, jadi waktu semua keyframe `lipat-*` harus tetap sama.
- Lingkaran spidol tergambar mengikuti goresannya, dan turus muncul satu batang demi satu batang.
- Kertasnya `kalender-kertas.webp`, dibuat `scripts/kalender-pemilu.py`.
- Posternya diam lebih lama (`hold` 190 menjadi 270) supaya robekannya tidak terburu-buru.
- Dengan gerak minimal atau tanpa dukungan browser, tiga lembarnya berurutan ke bawah.

### 2026-12-27 (revisi 75) — Poster tangga "Naik bersama"

- Poster baru di halaman "sudah memilih", di antara kalender dan "Baca lagi pilihannya": `StairsPoster` di `stairs-poster.tsx`. Sebelas potongan tangga beton tersusun dari bawah ke atas mengikuti guliran, dengan pesan "Satu suara, satu anak tangga."
- Judulnya mengecil ke titik hilang; bagian yang tertutup tangga tampil sebagai garis tepi.
- Tangga, judul, dan gambar kerjanya dihitung dan digambar `scripts/tangga-pemilu.py`; tidak ada foto baru.
- Kalender kini ditutup poster tangga, jadi rentang guliran lembarnya disesuaikan.
- "Baca lagi pilihannya" kini punya latar krem dan pinggir sobekan sendiri. Tujuannya menutupi kelebihan bawah poster tangga, yang terlihat di Safari saat bilah alamatnya mengecil.

### 2026-12-26 (revisi 74) — Judul SUARAMU dari kertas guntingan

- Kotak kertas S-U-A-R-A dan tulisan "mu" di sampul "sudah memilih" diganti satu kata selebar halaman. Tujuh hurufnya digunting dari kertas kusut, hitam untuk SUARA dan merah untuk MU, dengan serat putih di tepinya. Gambarnya dibuat `scripts/judul-sudah-memilih.py`.
- `reopen-link.tsx`: kertas dari halaman terima kasih berganti menjadi huruf guntingan yang sama besar di tengah terbangnya, lalu M dan U ditempel menyusul.

### 2026-12-26 (revisi 73) — Poster bertumpuk di bawah "Suaramu sudah tercatat"

- Bagian "Suaramu aman" dan garis waktu "Selanjutnya" diganti tiga poster setinggi layar yang bertumpuk: Rahasia (mata orang di sampul ditutup pita "tanpa nama"), Satu kali (angka satu terisi sidik jari), dan Selanjutnya (kalender yang lembarnya disobek: tanggal memilih, dihitung, hasil). "Ajak yang lain" memakai kerumunan halaman terima kasih dengan huruf A-J-A-K-!.
- `pinned-poster.tsx` berisi kerangkanya. Geraknya CSS yang terikat gulir (`.tumpuk`, `.gulir`, `.gulir-buka`, `.sobek` di `globals.css`), tanpa JavaScript per frame. Sampulnya ikut diam dan ditutup di HP; di desktop tidak, karena lebih tinggi dari layar.
- Dengan gerak minimal, atau browser tanpa `animation-timeline`, posternya berurutan biasa dan tiga lembar kalendernya tampil semua.
- Setelah voting ditutup dan hasilnya boleh dilihat, tombol "Lihat hasil" muncul di bawah kalender.
- Gambarnya dibuat `scripts/sesudah-memilih-pemilu.py` dari gambar yang sudah ada; tidak ada foto baru.

### 2026-12-26 (revisi 72) — Halaman untuk yang sudah memilih

- Anggota yang sudah memilih mendapat halaman sendiri di `/home/pemilihan` dan `/home/pemilihan/[slug]`: `VotedPage` di `voted-story.tsx`, sampulnya `voted-cover.tsx`. Isinya bersambung ke bawah: Suaramu aman, Selanjutnya, Baca lagi pilihannya, lalu Ajak yang lain (hanya selama voting dibuka). Tidak pernah menunjukkan pilihan siapa pun.
- Sampulnya kolase kertas sobek: matahari merah, jembatan air batu, tebing merah dan hitam, serta orang dari sampul pemilihan. Gambarnya dibuat `scripts/sudah-memilih-pemilu.py`; tidak ada foto baru.
- `reopen-link.tsx` ditulis ulang. Halaman terima kasih menjadi bahan sampulnya: kertas merahnya turun dan menjadi tebing merah, piringannya naik menjadi matahari, S-U-A-R-A menjadi kata pertama judul. Letak akhirnya diukur dari sampul yang asli. Orbit kertas dari revisi 71 dan `CoverVoted` dihapus.
- Kedua halaman menunggu status memilih sebelum menampilkan sampul, supaya sampulnya tidak berganti di depan mata.
- Bagian di bawah sampul (`#suara-aman`) disembunyikan selama peralihan, karena terlihat di balik bilah alamat Safari.

### 2026-12-26 (revisi 71) — Kertas SUARA pindah ke sampul pemilihan

- Pita SUARA dan potongan sampul dari revisi 70 diganti. Kertas S-U-A-R-A kini benda yang sama di kedua halaman: terlepas dari kerumunan, mengorbit orang di sampul yang naik di tengahnya, lalu menempel di dadanya dan tetap di sana.
- `CoverVoted` di `editorial-cover.tsx` menampilkan kertas S-U-A-R-A dan label "kamu sudah tercatat" untuk yang sudah memilih, menggantikan label hitam di sudut. Yang belum memilih tetap melihat `CoverSticker`.
- `reopen-link.tsx`: geraknya dihitung sekali lalu diputar sebagai transform 3D, jadi kertasnya bisa melintas di belakang dan di depan orangnya tanpa JavaScript per frame. Orbitnya berlanjut sampai sampul siap.

### 2026-12-26 (revisi 70) — Memilih satu hari, dan SUARA berbalik menjadi sampul

- Pemilihan berlangsung satu hari, 28 Januari 2027, jamnya belum ditetapkan. `electionDay()` di `utils/pemilihan-ketua.ts` mengenali jadwal satu hari menurut waktu Bartın; pukul 00.00 sampai 23.59 berarti jamnya belum diketahui.
- Untuk jadwal satu hari, sampul menulis "Memilih hanya 28 Jan", aturan main "Satu hari saja", dan daftar, surat suara, serta notifikasi ikut menyesuaikan. Selama jamnya belum diketahui tidak ada hitung mundur, dan tertulis "Jam menyusul".
- Panitia mengisi 28 Januari pukul 00:00 sampai 23:59 di formulir admin (ada petunjuknya), lalu mengganti jamnya bila sudah pasti. Voting tetap dibuka lewat tombol status.
- `reopen-link.tsx` ditulis ulang: lima kertas S-U-A-R-A berbaris, memanjang menjadi pita setinggi layar, lalu berbalik satu per satu. Di baliknya sampul pemilihan yang asli, terpotong lima, yang menyatu sebelum sobekan kertasnya ditempelkan.
- Safari di iPhone memotong lapisan `fixed` di atas bilah alamatnya, jadi judul di bawah sampul disembunyikan lewat `data-tirai="balik"` sampai peralihannya selesai.

### 2026-12-25 (revisi 69) — Halaman pemilihan ringan di HP

- Penyebab animasi tidak terlihat di HP: dua filter SVG (`#lembar` dan `#guntingan`) dihitung ulang saat digulir dan membekukan layar tepat ketika gerak masuk diputar. Keduanya dihapus.
- `.lembar` kini memakai gambar jadi `lembar-tepi.webp` (tepi sobek, lembar hitam, dan pudaran ke dalam, `border-image`) dan `lembar-isi.webp` (kerut kertas), keduanya dibuat `scripts/lembar-kertas.py`.
- `paper-cut.tsx`: efek guntingan kertas pada foto calon dan kotak kosong dilukis satu kali di Web Worker (`paper-cut.worker.ts`), jadi tetap berlaku untuk foto yang diunggah panitia. Bila gagal, gambarnya tampil hitam putih tanpa tepi kertas.
- `motion-stage.tsx`: gambar dimuat dua layar lebih awal, dan gerak masuk menunggu gambarnya siap, paling lama 2,5 detik.
- Worker meminta gambar dengan `Accept` WebP/AVIF/PNG. Tanpa itu pengoptimal gambar di produksi mengirim JPEG dan latar foto calon menjadi hitam; mode dev tidak memperlihatkannya.
- Diukur dengan grafis tanpa GPU: beku terlama saat menggulir 883 ms sebelum perubahan, dan 200 ms sesudahnya di build produksi.

### 2026-12-25 (revisi 68) — Visi dan misi asli calon

- Database lokal diisi visi dan misi asli calon. Teks contoh perkenalan dan program kerja dikosongkan, jadi bagiannya tidak tampil sampai ada tulisan calon.
- `.daftar-misi`: kalimat pembuka sebelum daftar kini tampil tebal dengan label hitam untuk kata pertamanya, dan judul tiap butir memakai huruf judul.
- Kalimat panitia di halaman pemilihan tidak lagi menyebut program kerja.
- Data ini tidak ada di kode: panitia harus mengisinya lewat halaman admin di server.

### 2026-12-25 (revisi 67) — Gambar tidak lagi hilang di server lokal

- `next.config.ts`: `images.unoptimized` menyala hanya saat `next dev`. Pengoptimal gambar bawaannya bisa macet permanen untuk gambar yang permintaannya terputus, sehingga foto calon, kotak kosong, dan orang di aturan main tampak hilang.
- Build produksi tidak berubah: gambar tetap dioptimalkan.

### 2026-12-25 (revisi 66) — Huruf S-U-A-R-A berbalik menjadi sobekan sampul

- `reopen-link.tsx`: huruf tidak lagi memudar di atas sobekan. Tiap kertas terbang sambil berbalik, dan di baliknya sudah sobekan sampul yang asli. Empat sobekan lain terselip di belakangnya dan menyebar saat hurufnya mendarat.
- Sobekannya digunting langsung dari gambar sampul yang sudah termuat, tanpa berkas baru. Posisi akhirnya sama persis, jadi gambar sampul menggantikannya tanpa terlihat.
- `LANDING` diganti `PIECES`: kotak tiap sobekan di `sampul-kertas-1` sampai `3`. Ukur ulang bila gambarnya dibuat ulang.

### 2026-12-25 (revisi 65) — Terima kasih ke pemilihan tanpa layar penutup

- `reopen-link.tsx` dibuat ulang. Lembar poster, hitam, dan krem yang tersobek bertumpuk dihapus karena terlalu cepat dan berkedip.
- Sekarang merahnya tetap: kerumunan turun, judul naik, dan huruf S-U-A-R-A berbaris di tengah. Orang dan judul sampul lalu naik, dan tiap huruf mendarat tepat di salah satu sobekan kertas sampul. Di desktop merahnya menyempit menjadi selebar sampul.
- Letak mendarat huruf (`LANDING`) mengikuti gambar `sampul-kertas-1` sampai `3`; ubah bersama bila gambarnya dibuat ulang.

### 2026-12-25 (revisi 64) — Jalan pulang: ke pemilihan dan ke portal

- Bilah menu bawah tidak tampil lagi di `/home/pemilihan` dan turunannya (`nav-main-event.tsx`). Gantinya satu tombol "Kembali ke portal PPI" di tepi atas sampul (`portal-exit.tsx`), jadi ada di semua halaman yang memakai `EditorialCover`. Menu atas di desktop tetap ada.
- Pemilihan ke portal: lembar kertas turun dari atas, hitam "Sampai", krem "Jumpa", lalu selembar berwarna latar portal dengan logo PPI. Isi portal naik satu per satu; di desktop logonya terbang ke kepala halaman.
- Terima kasih ke pemilihan (`reopen-link.tsx`): huruf S-U-A-R-A bergelombang, lalu salinan posternya tersobek ke atas bersama lembar hitam dan krem sampai sampulnya terbuka.
- Bagian yang sama dipindah dari `portal-link.tsx` ke `paper-screen.ts` (lembar kertas) dan `curtain-link.tsx` (tautan berperalihan). Semuanya tautan biasa bila `prefers-reduced-motion`.
- Sampul dan poster terima kasih kini memenuhi layar HP sampai ke dasar.

### 2026-12-25 (revisi 63) — Suara dicap, layarnya sobek, lalu terima kasih

- Peralihan di `vote-curtain.tsx`: surat suara turun ke celah, hitam kotak suara memenuhi layar, cap "Sudah memilih" menempel di tengah, lalu layar itu sobek mendatar dan kedua belahannya membuka halaman terima kasih. Capnya ikut terbelah. Halamannya dipasang selama capnya terlihat, jadi jeda memuat tidak terasa. Tanpa animasi bila `prefers-reduced-motion`.
- Halaman terima kasih kini disusun seperti sampul: satu gambar sampai ke dasar, pesannya krem di atas bagian yang gelap, bukan lagi di lembar terpisah. Foto orangnya dipotong lebih panjang (780 x 1080).
- Capnya tertempel sebagai sobekan kertas (`terima-kasih-kartu.webp`). Tombolnya krem, dan `data-dasar` dihapus karena tirainya tidak lagi surut ke tombol.

### 2026-12-25 (revisi 62) — Terima kasih: cap "Sudah memilih" dan serpihan kertas

- Kerumunan dan huruf S-U-A-R-A diperbesar, jadi gambarnya lebih menonjol daripada teksnya.
- Cap tinta sidik jari "Sudah memilih, PPI Bartin" (`terima-kasih-cap.webp`, dibuat `scripts/terima-kasih-pemilu.py`) turun terakhir ke lembar pesan. Di layar lebar capnya di samping kolom. Gerak masuknya `cap` di `motion-stage.tsx`.
- Serpihan surat suara (`.serpih`) turun pelan di belakang judul. Dengan `prefers-reduced-motion` serpihannya tidak ditampilkan.
- Lebar poster di HP mengikuti tinggi layar, jadi tombol "Kembali ke pemilihan" tidak lagi terpotong bilah menu.

### 2026-12-25 (revisi 61) — Halaman terima kasih sebahasa dengan halaman pemilihan

- `thank-you-poster.tsx` dibuat ulang: kartu hitam, panel cahaya, dan siluet diganti poster merah selebar layar. Isinya judul raksasa berbayang, lima guntingan foto yang wajahnya ditempeli sobekan huruf S-U-A-R-A, lalu pesannya di lembar kertas krem dan tombol hitam di dasar.
- `scripts/terima-kasih-pemilu.py` sekarang membuat `terima-kasih-orang-1` sampai `5` dan `terima-kasih-huruf-1` sampai `5` dari foto Pexels yang sama. Gambar panggung, pantulan, dan debu dihapus, begitu juga gaya `.riak` dan gerak `nyala`.
- `vote-curtain.tsx`: layar hitam kini surut ke bawah menjadi tombol hitam (`data-dasar`). Judul naik selagi hitamnya surut, lalu orang-orangnya muncul dari balik kertas dan hurufnya ditempel satu per satu.
- Di desktop lebar posternya mengikuti tinggi layar, supaya tombolnya tetap terlihat tanpa menggulir.

### 2026-12-25 (revisi 60) — Konfirmasi suara jadi surat suara tercoblos

- Komponen baru `vote-confirm-dialog.tsx` menggantikan `ConfirmStatusDialog` di surat suara: lembar kertas sobek berisi poster "Yakin?", gambar pilihan yang tercoblos paku, nama pilihan, lalu tombol kirim. Susunan dan geraknya sama untuk calon dan kotak kosong.
- "Kembali" jadi tautan bergaris bawah dan tetap menerima fokus awal, supaya Enter tidak langsung mengirim suara.
- `confirm-status-dialog.tsx` kembali sama dengan `dev-preview`; sekarang hanya dipakai pengurus.

### 2026-12-25 (revisi 59) — Animasi masuk lebih pelan dan bergambar

- `portal-link.tsx`: tiap lembar naik lebih pelan dan saling menyambung. Lembar "Satu" membawa surat suara tercoblos, lembar "Suara" membawa potongan mata yang juga ada di sampul. Isinya membesar pelan supaya tidak pernah diam.
- Lamanya sekitar 4,5 detik. Ketukan di layar mempercepatnya empat kali.

### 2026-12-25 (revisi 58) — Animasi masuk dibuat ulang

- `portal-link.tsx`: tiga lembar kertas sobek naik bertumpuk, krem "Satu", hitam "Suara", lalu merah berisi judul. Lembar merah mendarat tepat di letak sampul, halamannya berganti di baliknya, lalu orang, sobekan kertas, dan keterangannya menyusul.
- Semua geraknya kini `transform` dan `opacity`; `clip-path` yang digambar ulang tiap frame dibuang. Gambar dan huruf sampul diambil sejak tombol disentuh.
- Lamanya sekitar 1,9 detik (sebelumnya 2,7). Dengan `prefers-reduced-motion`, halamannya langsung terbuka.

### 2026-12-25 (revisi 57) — Digabung dengan `dev-preview`

- Desain merah halaman anggota dipasang di atas fitur terbaru: flag `NEXT_PUBLIC_ELECTION_ENABLED`, QR dinamis, dan pilihan lebih dari satu pemilihan tetap berjalan.
- `pemilihan-home-banner.tsx`: tampilannya tetap versi portal; tombolnya memakai `PortalLink`, jadi "Masuk pemilihan" membuka halaman dengan animasi. `PortalLink` kini bisa dipakai lewat prop `render` milik `Button`.
- `ballot.tsx`, `ballot-paper.tsx`: bila scan QR wajib, surat suara terkunci dan menampilkan bingkai pindai (`LockedBallot`) dengan tombol "Scan QR". Bila server menolak QR, pilihan tetap tersimpan dan pemilih diminta scan ulang.
- `election-qr-scanner.tsx`: tampilan dialog mengikuti tema halaman; cara memindainya tidak berubah.
- `pemilihan-page.tsx`: daftar pemilihan (bila lebih dari satu) memakai sampul dan daftar bergaris.
- `globals.css`: token `--landing-*` dipetakan ke palet halaman di dalam `.editorial`, dan gaya navigasi dibatasi ke elemen `nav`.
- Halaman panitia tidak diubah.

**Testing Checklist:**
- [x] Tombol beranda: animasi sampai sampul, ketuk ganda tetap satu animasi.
- [x] QR dari kunci lain ditolak server; QR benar membuka surat suara dan suara tercatat (kamera tiruan, database salinan).
- [x] Tanpa QR wajib, surat suara langsung terbuka. Anggota di luar daftar pemilih mendapat keterangan.
- [ ] Scan dengan kamera HP sungguhan.

### 2026-12-25 (revisi 56) — Animasi masuk ke halaman pemilihan

- Tombol di banner beranda memakai `PortalLink`: merah sampul melebar dari tombol sampai memenuhi layar, judulnya naik di tengah, lalu keduanya pindah ke tempatnya di sampul. Setelah itu orangnya muncul dan sobekan kertasnya menempel.
- Halamannya berganti di balik layar merah, jadi jeda memuat tidak terlihat. Kalau sampulnya belum siap setelah 10 detik, layarnya tetap terbuka.
- Pengguna yang memilih gerak minimal, atau membuka tautannya di tab baru, langsung masuk tanpa animasi.
- Untuk tombol masuk lain nanti, pakai `PortalLink` dengan `href` dan `word` (kata pertama judul sampul tujuan).

### 2026-12-24 (revisi 55) — Sampul pas satu layar HP

- `EditorialCover` punya `full`: di HP tingginya sisa layar di atas navigasi bawah (`100svh`), jadi bagian berikutnya tidak mengintip. Kolasenya ikut membesar di layar tinggi supaya sampai ke dasar. Desktop tidak berubah.
- Di HP pendek (3:5 ke atas) keterangan sudut dirapatkan: kalimat kecilnya disembunyikan dan tanggalnya mengecil. Jam batas memilih tetap ada di "Aturan main".
- Anggota yang tidak bisa memilih mendapat pita "Mulai baca" ke aturan main, hanya di HP. `JumpToBallot` menjadi `CoverJump`.

### 2026-12-24 (revisi 54) — Peralihan setelah memilih menjadi satu gerakan

- Kotak suara dan surat suara tiruan, panel S-U-A-R-A, sentakan, dan putaran kertas dari revisi 53 dihapus. Sekarang surat suara di halaman itu sendiri yang turun lurus ke celahnya, sambil halaman digeser supaya celahnya terlihat.
- Hitam muka kotak suara melebar memenuhi layar, halaman berganti di baliknya, lalu hitam yang sama mengecil tepat menjadi kartu terima kasih. Totalnya sekitar 5 detik.
- `data-panel` tidak dipakai lagi; `vote-curtain.tsx` mencari bagian kotak lewat `data-kotak`. Panel di halaman terima kasih menyala perlahan tanpa berkedip.
- Setelah terkirim, muka kotak menulis "Suaramu terkirim". `glideTo` pindah ke `glide.ts` karena dipakai dua berkas.

### 2026-12-24 (revisi 53) — Peralihan dari surat suara ke terima kasih

- Setelah suara terkirim, `vote-curtain.tsx` memutar peralihan sekitar 5,5 detik: surat suara masuk ke kotak, lima panel S-U-A-R-A menutup layar, lalu tiap panel mengecil ke panelnya di halaman terima kasih. Surat suaranya selalu kosong, jadi pilihan tidak terlihat.
- Tirainya dipasang di layout pemilihan supaya tetap hidup saat halaman berganti. Halaman terima kasih menandai letak panel dengan `data-panel`, dan `MotionStage` menunda gerak masuk sampai tirai terbuka. Bila halamannya tidak siap dalam 6 detik, tirai tetap terbuka. Dengan gerak minimal, halamannya langsung berganti.
- Halaman terima kasih kini segaya dengan sampul pemilihan: judul huruf sampul, latar merah berbintik, sobekan surat suara, dan pita krem untuk tautannya. Panel kembali ke merah palet (`--red-main`, `--red-deep`) dengan bintik cetak. Tanda "[ Tercatat ]" diganti surat suara yang tercoblos di tengah, bukan di salah satu kotak.
- Toast sukses dihapus karena peralihan dan halamannya sudah mengabarkan. `terima-kasih-latar.webp` dihapus karena tidak dipakai lagi.

### 2026-12-24 (revisi 52) — Selalu pindah ke terima kasih setelah memilih

- Setelah suara terkirim, anggota kadang dikembalikan ke halaman pemilihan. Penyebabnya `useCastVote` memuat ulang status dan hasil (server action) bersamaan dengan `router.push`, dan antrean router Next.js 16.2.2 lalu memakai alamat lama. Suaranya sendiri selalu tersimpan.
- Sekarang datanya hanya ditandai basi, dan halaman terima kasih yang memuat ulang. Selama memuat, layarnya gelap, bukan lagi kerangka krem.

### 2026-12-24 (revisi 51) — Terima kasih makin dekat ke referensi

- Kursi asli di empat foto diganti kursi kayu yang sama, siluetnya dibesarkan, dan gambarnya dipotong lebih rapat.
- Merah panel dibuat murni seperti referensi, khusus adegan ini. Judul putih, tanpa krem.
- Tombol balok diganti tautan teks: di kanan atas pada layar lebar, di bawah adegan pada HP, supaya adegannya tidak tertutup.

### 2026-12-24 (revisi 50) — Terima kasih memakai siluet foto

- Lima siluet kini dari foto Pexels (nomor 34599441, 7431649, 6704547, 37182764, 6615595; lisensinya membolehkan dipakai dan diubah), dijadikan hitam penuh. Fotonya tidak disimpan di repo. Pemilih berdiri dan kotak suara dari revisi 49 dihapus.
- Susunannya mengikuti referensi: judul tiga baris, tanda "[ Tercatat ]", dan pesan di dalam satu panel yang menyala. Panel lain membawa bayangan tulisan yang sama.
- Merah panelnya lebih menyala daripada `--red-main`, karena digambar sebagai cahaya. Gerak `jatuh` dihapus karena tidak dipakai lagi.

### 2026-12-24 (revisi 49) — Terima kasih menjadi adegan sinematik

- Gambarnya diulang: panel cahaya polos, siluet berwajah dan berpakaian, lantai basah. Hasil `scripts/terima-kasih-pemilu.py`: `terima-kasih-panggung.webp`, `terima-kasih-pantulan.webp`, `terima-kasih-latar.webp`.
- Teks tinggal judul, tanda "Suara tercatat", satu kalimat, dan satu tombol. Jadwal hasil dan catatan kerahasiaan tidak lagi diulang di halaman ini.
- Di HP terlihat tiga panel tengah, di layar lebar kelimanya. Pantulannya beriak terus (`.riak`), kecuali saat gerak dikurangi.

### 2026-12-24 (revisi 48) — Panggung lima panel di halaman terima kasih

- Poster terima kasih kini berlatar hitam dengan lima panel merah bertulis S-U-A-R-A dan siluet pemilih, digambar oleh `scripts/terima-kasih-pemilu.py` (`terima-kasih-panggung.webp`). Siluetnya digambar dari sendi, bukan foto orang.
- Panel menyala satu per satu, yang tengah paling akhir, lalu surat suara jatuh ke kotak. Gerak baru di `MotionStage`: `nyala`.
- Kalimat utama: "Satu suaramu sangat berdampak pada keberlangsungan PPI."
- `pilihan-tanda.webp` dari revisi 47 dihapus karena tidak dipakai lagi.

### 2026-12-24 (revisi 47) — Terima kasih menjadi satu poster

- Halaman setelah memilih kini satu bagian (`thank-you-poster.tsx`): judul, lembar bertanda sidik jari yang jatuh ke celah kotak suara, lalu status hasil dan satu tombol di muka kotak. Artikel "Suaramu aman" diringkas menjadi satu kalimat.
- Lembarnya hanya bertanda "Sudah memilih" dan tidak pernah menampilkan pilihan.
- `MotionStage` punya `atOnce` untuk halaman yang langsung terlihat seluruhnya. Tutup kotak suara dan huruf yang naik dipakai bersama (`BoxLidBack`, `BoxLidFront`, `RisingLetters`).
- Keadaan memuat, gagal, dan belum memilih tetap memakai tata letak lama.

### 2026-12-24 (revisi 46) — "Pilih satu" menjadi surat suara di kotak suara, tautan bergulir mulus

- Tautan antarbagian (`Baca dulu`, `Pilih sekarang`, `Baca visi misi dulu`, `Kenali pilihanmu`) bergulir mulus 0,75 sampai 1,5 detik lewat `glideTo` di `motion-stage.tsx`. Gulirnya berhenti begitu pengguna menyentuh layar, memutar roda, atau menekan tombol, supaya ketukan tidak hilang. Dengan gerak minimal, tautan langsung melompat.
- Surat suara (`ballot-paper.tsx`) kini satu lembar besar di latar merah yang ujungnya masuk ke celah kotak suara. Status dan tombol kirim ada di muka kotak. Lembarnya turun sedikit setelah ada pilihan.
- Kedua pilihan memakai poster kecil yang sama dengan bagian pengenalan. `SplitPanels` dan `.cat-jalan` dihapus karena tidak dipakai lagi.
- Baris status selalu ada dan tingginya tetap, jadi tombol kirim tidak bergeser saat memilih.

### 2026-12-24 (revisi 45) — Halaman merespons sentuhan, geraknya lebih halus

- `motion-stage.tsx` mengatur semua gerak masuk (`data-gerak`, `data-tunda`) lewat Web Animations dan IntersectionObserver, menggantikan `.geser-*` yang menempel pada gulir. Geraknya kini berjalan juga di browser tanpa `animation-timeline`.
- Poster pilihan dirakit saat terlihat: huruf naik satu per satu, kertas suara menyebar dari balik gambar, lalu gambar dan lembar nama naik. Waktu dan jaraknya sama untuk kedua pilihan.
- Sampul dan poster punya lapisan yang condong ke arah kursor atau jari (`data-poster`, `.dalam`).
- Di surat suara, paku mencoblos pilihan yang diketuk dan terangkat bila dibatalkan. Ini hanya tanda pilihan; suara tetap terkirim lewat konfirmasi.
- Carousel: garis kemajuan mengikuti jari, slide yang mengintip bisa diketuk.
- `pilihan-kolase-*.webp` dipecah menjadi `pilihan-piringan.webp` dan empat `pilihan-kertas-*.webp`; `pilihan-paku.webp` baru. Gerak minimal tetap mematikan semuanya.

### 2026-12-24 (revisi 44) — "Kenali pilihanmu" menjadi dua poster

- Tiap pilihan sekarang satu poster: kata "Setuju" atau "Tidak" ditulis raksasa di belakang gambar, dikelilingi kertas suara, dengan lembar nama dan tombol "Baca dulu" selebar lembar di dasarnya.
- Kedua poster memakai ukuran kata, ukuran nama, lebar gambar, dan jumlah hiasan yang sama; kolasenya hanya dicerminkan. Bila calonnya lebih dari satu, kata raksasanya menjadi nomor urut.
- `pilihan-kolase-1.webp` dan `pilihan-kolase-2.webp` (dari `scripts/pilihan-pemilu.py`) menggantikan `pilihan-latar.webp`.

### 2026-12-24 (revisi 43) — Halaman terasa seperti carousel yang bersambung

- "Cara memilih" menjadi carousel yang digeser ke samping (`step-carousel.tsx`), memakai scroll snap bawaan browser. Satu gambar panjang `langkah-pita.webp` menyeberangi ketiga slide; pembuatnya `scripts/langkah-pemilu.py`. Slide berikutnya selalu mengintip, dan ada tombol panah untuk mouse dan keyboard.
- Pilihan calon sengaja tidak dibuat carousel: pilihan yang tersembunyi di slide kedua akan lebih jarang dilihat, padahal keduanya harus setara.
- Pita kertas juga menyambung "Kenali pilihanmu" ke "Baca dulu, baru pilih".
- Judul bagian dan gambar pilihan masuk dari samping mengikuti gulir, dan isi sampul tertinggal di belakang halaman berikutnya. Semuanya CSS, mati saat pengguna memilih gerak minimal, dan tanpa dukungan browser halamannya tampil diam.

### 2026-12-24 (revisi 42) — Tata letak teks aturan main dirapikan

- Semua teks di bawah sungai kertas memakai satu garis kiri; susunan selang-seling dari revisi 41 dihapus.
- "Cara memilih" pindah ke pita krem bergelombang dengan angka merah besar, supaya bidang merahnya tidak menerus.
- Aturan pencatatan, pemenang, dan hasil menjadi daftar bergaris: judul di kiri dan penjelasan di kanan, bertumpuk di HP.

### 2026-12-24 (revisi 41) — Isi aturan main ditambah

- `rules-poster.tsx`: bagian baru "Siapa boleh memilih", "Cara memilih" (tiga langkah), "Yang dicatat sistem", dan "Kapan hasilnya keluar". Penjelasan pemenang memuat keadaan seri.
- Isinya mengikuti aturan yang dijalankan server: syarat dari `castVote`, cakupan dari `voterScope`, waktu hasil dari `resultVisibility`, dan seri dari `tallyWinner`. Kalimat untuk anggota ada di `memberVoterScopeNote` dan `memberResultVisibilityNote`.
- Belum ditulis karena belum diputuskan: akibat bila kotak kosong menang, bila suara seri, dan bila kuorum tidak tercapai.

### 2026-12-24 (revisi 40) — Bilah daftar isi dihapus

- Bilah Aturan, Pilihan, Visi misi, dan Memilih dari revisi 39 dihapus atas permintaan, beserta `section-nav.tsx` dan `hooks/use-active-section.ts`. Tautan lain dari revisi 39 tetap: "Kenali pilihanmu", "Baca dulu", dan "Baca visi misi dulu".

### 2026-12-24 (revisi 39) — Lebih mudah dipakai, desain tetap

- Daftar isi menempel di atas (`section-nav.tsx`): Aturan, Pilihan, Visi misi, dan Memilih. Bagian yang sedang dibaca ditandai lewat `hooks/use-active-section.ts`; "Memilih" hanya muncul bila anggota masih bisa memilih.
- Lompatan antarbagian sengaja langsung, tanpa gulir halus: halamannya panjang, dan ketukan saat halaman masih bergulir bisa terlewat.
- "Kenali pilihanmu" di sampul menjadi tautan. Tiap pilihan punya tautan "Baca dulu" ke lembarnya, dan surat suara punya tautan kembali ke visi misi.
- Surat suara menampilkan nama pilihan dan "Belum terkirim" di atas tombol kirim, serta batas waktunya. Tombol batal di dialog menjadi "Kembali".

### 2026-12-24 (revisi 38) — Bacaan pemilih yang netral

- "Profil calon" menjadi "Baca dulu, baru pilih", disampaikan dari sisi panitia. Setiap pilihan, termasuk kotak kosong, mendapat lembar kertas dengan kepala, huruf, dan warna yang sama; nama calon tidak lagi menjadi judul bagian.
- Lembar kotak kosong hanya memuat hal yang sudah pasti: artinya dan bahwa suaranya dihitung sama. Akibat bila kotak kosong menang belum ditulis karena aturannya belum ditentukan.
- `pilihan-mata.webp` dipotong dari `sampul-kertas-3.webp` oleh `scripts/pilihan-pemilu.py`; jalankan ulang bila sampulnya berubah.

### 2026-12-24 (revisi 37) — Tampilan visi, misi, dan program kerja

- Profil calon dibaca berurutan: perkenalan, visi di atas lembar kertas pada bidang hitam, misi bernomor besar, lalu program kerja sebagai potongan kertas pada bidang merah. Kertasnya memakai filter `lembar` (`options-guide.tsx`) dan kelas `.lembar`, `.daftar-misi`, `.daftar-program`; `.daftar-poster` dihapus.
- Kalimat tebal di awal butir daftar otomatis menjadi judul butir. Butir tanpa kalimat tebal tetap tampil biasa.
- Database lokal diisi teks contoh, semuanya diawali "Teks contoh". Teks ini tidak ada di kode dan harus diganti dengan tulisan calon sebelum dipakai.

### 2026-12-24 (revisi 36) — Kertas lebih halus, latar lebih tegas

- Kerut di foto tinggal garis lipat tipis (`soften` di `scripts/kertas-kusut.py`); kerut di tepi kertas dan latar merah juga dikurangi. Kontras foto dinaikkan lewat tabel di `PaperCutFilter`.
- Kotak-kotak bintik di belakang tiap pilihan diganti satu piringan hitam yang luruh menjadi titik cetak, dengan sabit krem di sisi luar. Kedua pilihan memakai gambar yang sama, dicerminkan. Sabitnya jangan dipindah ke sisi nama: huruf putih jadi sulit dibaca.

### 2026-12-24 (revisi 35) — Kertas kusut

- `scripts/kertas-kusut.py` membuat tiga tekstur: `kertas-kusut.webp` (tepi guntingan dan latar merah), `kertas-foto.webp` (permukaan foto, hampir rata di daerah wajah), dan `kertas-gunting.png` (arah geser tepi guntingan). Matikan server dev sebelum menjalankannya.
- `PaperCutFilter` memakai ketiganya: tepi digunting patah-patah dan seluruh permukaan berkerut. Kardus kotak kosong memakai filter yang sama.
- Daerah wajah yang rata mengikuti foto setengah badan sekarang. Bila komposisi foto calon berubah, sesuaikan elips di `for_photo`.
- Gelombang di "Kenali pilihanmu" menjadi lapisan kertas bertumpuk (`.lapis-atas`, `.lapis-bawah`).

### 2026-12-24 (revisi 34) — Efek guntingan kertas

- Foto calon dan kardus kotak kosong memakai filter SVG `PaperCutFilter` (`options-guide.tsx`): tepi kertas krem yang digunting tangan, serat halus, lembar hitam, dan bayangan. Berlaku untuk foto tanpa latar mana pun; wajahnya tidak diubah, hanya dijadikan hitam putih. Kelas `.bayang-cetak` dihapus.
- Ketebalan tepi dalam piksel, jadi di HP tampak lebih tebal dibanding ukuran fotonya. Jangan ditebalkan lagi: keterangan calon akan tertimpa.

### 2026-12-24 (revisi 33) — Dua bidang besar di Kenali pilihanmu

- Siluet kotak-kotak foto (revisi 32) diganti: tiap pilihan mendapat satu bidang merah selebar halaman (`OptionPanel` di `options-guide.tsx`) dengan gambar besar seperti guntingan majalah, nama bertumpuk, dan kotak-kotak bintik cetak di belakangnya. Bidang kedua dicerminkan, dipisah pita hitam "Atau".
- Ukuran bidang, latar, dan besar huruf nama sama untuk calon dan kotak kosong supaya netral. Foto calon diambil dari unggahan admin, jadi berlaku untuk calon siapa pun.
- `scripts/pilihan-pemilu.py` kini membuat `pilihan-latar.webp` dan `pilihan-kotak.webp`. Matikan server dev sebelum membuat ulang gambar atau menjalankan build: permintaan gambar yang sedang berjalan bisa macet dan gambarnya hilang dari halaman (pernah terjadi pada orang di sampul).

### 2026-12-24 (revisi 32) — Siluet berisi kotak-kotak foto

- Orang di "Kenali pilihanmu" menjadi siluet kepala berisi kotak-kotak: potongan wajah besar tetap di posisi aslinya (mata merah, pipi dan telinga berbintik) supaya siluetnya terbaca, sisanya foto kecil. Semua dari foto asli yang dikirim pemilik proyek.
- Kardus kotak kosong dibagi kotak-kotak dengan nada yang sama. Lembarnya kini krem dan label namanya merah; ukuran keduanya tetap sama supaya netral.
- Kolase dipilih lewat nama calon (`COLLAGES` di `options-guide.tsx`). Calon lain otomatis memakai foto unggahannya, hitam putih. Untuk membuat kolase baru, jalankan `scripts/pilihan-pemilu.py`.

### 2026-12-24 (revisi 31) — Kenali pilihanmu sebagai dua poster berhadapan

- `options-guide.tsx` (dipisah dari `ballot.tsx`): semua pilihan tampil sebagai poster merah sobek di panggung hitam bergelombang, dengan "ATAU" di tengah bila pilihannya dua. Ukuran lembar, warna, dan besar huruf nama sengaja sama untuk calon dan kotak kosong supaya netral.
- Kotak kosong digambar sebagai kardus terbuka yang kosong. Gambar `public/pemilihan/pilihan-*.webp` dibuat dengan `scripts/pilihan-pemilu.py`. Foto calon tetap foto tanpa latar yang diunggah admin, ditampilkan hitam putih.
- Profil calon memakai Anton. Bila semua isinya kosong, tampil satu kalimat "Visi dan misi belum diisi."
- Kolase siluet (`head-collage.tsx`, `scripts/kolase-calon.py`, `kolase-faros.webp`), gaya `.bintik`, dan font Gloock dihapus karena tidak dipakai lagi.

### 2026-12-24 (revisi 30) — Wajah tertutup, sungai kertas

- Kertas di kepala tokoh aturan main sekarang turun menutup wajahnya, supaya ia tidak disangka calon.
- Kerumunan di pita berkelok dan pita penyambung (`PaperSeam`) diganti tumpukan kertas suara, tanpa orang.

### 2026-12-24 (revisi 29) — Aturan main dengan tokoh utama

- Orang di aturan main diganti foto model kedua yang dikirim pemilik proyek (bukan calon). Rambutnya mekar jadi surat suara (`aturan-mekar.webp`, lapisan terpisah yang bergeser pelan saat digulir, `.mekar`), dengan bayangan cetak merah di belakangnya. Kerumunan memakai orang yang sama, sebagian wajahnya tertutup kertas.
- Tata letak: kalimat pembuka di bawah judul, tanggal dan kuorum menjadi angka raksasa (`TFact.big`), "Satu orang, satu suara" menjadi semboyan bergaris spidol.
- Latar merah diberi bintik cetak (`.raster-merah`). Nama `.bintik` sudah dipakai kolase calon.

### 2026-12-24 (revisi 28) — Aturan main bergelombang, satu halaman bersambung

- Aturan main menjadi poster merah bergelombang (`rules-poster.tsx`, menggantikan `RulesPage`): pemilih berkepala kertas suara di samping jadwal, arus kerumunan yang membungkus hak pemilih, dan paku pencoblos di samping penentuan hasil. Gambar `public/pemilihan/aturan-*.webp` dibuat dengan `scripts/aturan-pemilu.py` dari foto sampul; wajahnya tidak pernah terlihat dan kedua kotak surat suara tetap kosong.
- `EditorialSpread` menjadi satu kolom di semua layar. Tiap bagian menyambung lewat gambar yang melewati batasnya: tombol sampul ke judul aturan, paku ke "Kenali pilihanmu", pita kerumunan (`CrowdSeam`) ke surat suara. Latarnya krem dari aturan sampai akhir.
- Judul semua bagian sehuruf dengan sampul (`SectionTitle`, Anton) dan teksnya Instrument Sans. Gloock tetap untuk nama dan profil calon.
- Kerumunan bergeser pelan mengikuti gulir (`.arus`), kecuali bila pengguna meminta gerak dikurangi atau browsernya belum mendukung.

### 2026-12-24 (revisi 27) — Sampul berlapis

- Kolase sampul dipecah menjadi lapisan `public/pemilihan/sampul-*.webp` (menggantikan `sampul-pemilu.webp`): latar bintik, orang, dan tiga lapis kertas. Kertas menempel satu per satu saat halaman dibuka (`.tempel`), kecuali bila pengguna meminta gerak dikurangi.
- Rambut menimpa sedikit huruf judul. Jangan dinaikkan lagi: kaki huruf L tertutup dan "PEMILIHAN" sulit dibaca.
- Status pemilih menjadi label hitam miring (`CoverSticker`), tanggal batas memilih menjadi angka besar.
- Latar sengaja tanpa sinar memancar karena mirip bendera matahari terbit.

### 2026-12-24 (revisi 26) — Sampul kolase merah

- Sampul aspal diganti sampul merah bergaya majalah: kata pertama judul selebar halaman (Anton, `font-sampul`), baris kecil di bawahnya, orang dengan wajah tertutup sobekan kertas, dan keterangan di sudut (`CoverNote`). Berlaku juga di halaman hasil, terima kasih, dan pesan gagal muat.
- Orang di sampul adalah foto yang dikirim pemilik proyek (bertanda "Cici AI"), bukan calon. Gambar `public/pemilihan/sampul-pemilu.webp` dibuat dengan `scripts/sampul-pemilu.py`. Kotak surat suara di gambar sengaja kosong keduanya supaya netral, dan tidak memuat tahun.
- Halaman aturan main menjadi hitam supaya tidak menyatu dengan sampul. `RoadPaint` dan `Teaser` dihapus.
- Anton berlisensi OFL; berkas dan lisensinya di `public/fonts/`.

### 2026-12-24 (revisi 25) — Halaman pemilu yang netral

- Poster satu calon (`VisionSpread`) diganti `OptionsGuide`, "Kenali pilihanmu": semua pilihan, termasuk kotak kosong, tampil dengan ukuran gambar, huruf, dan susunan yang sama. Kotak kosong memakai siluet yang sama tanpa foto (`EmptyHead`).
- Profil calon menjadi baris bacaan: Tentang, Visi, Misi, Program kerja. Teks hitam di krem, tanpa pita merah.
- Surat suara: kedua pilihan berlatar merah (`SplitPanels`) dan keterangannya setara, "setuju" dan "tidak setuju".
- Urutan di HP: sampul, aturan main, pilihan, surat suara. Sebelumnya aturan ada di paling akhir.

### 2026-12-24 (revisi 24) — Profil calon: huruf Gloock dan nama raksasa

- Bagian profil calon memakai huruf sendiri: Gloock untuk nama dan judul (`font-nama`), Instrument Sans untuk teks (`font-profil`). Keduanya OFL, berkas dan lisensinya di `public/fonts/`. Dipilih setelah dibandingkan berdampingan dengan Playfair Display dan Anton. Bagian lain halaman tetap memakai huruf judul lama dan Adventor.
- `VisionSpread`: nama lengkap menjadi judul, dengan kata kedua (nama panggilan) selebar halaman dan kolase siluet menimpa kakinya. Judul "Siapa {nama}" dihapus. Perkenalan di sebelah kolase; di HP turun ke pita merah.
- Visi, Misi, dan Program kerja berada di pita merah selebar halaman, 1 sampai 3 kolom menurut lebar wadah.

### 2026-12-23 (revisi 23) — Kolase dari beberapa foto, teks di sebelahnya

Menggantikan susunan revisi 22 setelah dibandingkan langsung dengan poster acuan.

- `scripts/kolase-calon.py` (baru) menyusun `public/pemilihan/kolase-faros.webp` dari dua foto asli berlatar dan satu potongan tanpa latar: foto hitam putih, merah, dan bintik cetak di dalam siluet kepala. Titik potongnya khusus untuk foto-foto itu.
- `HeadCollage` memakai kolase jadi bila nama calon terdaftar di `READY`; calon lain tetap dibuatkan di browser dari satu foto (`TileCollage`). Mengganti foto calon di admin tidak mengubah kolase jadi; jalankan ulang skripnya.
- `VisionSpread`: satu halaman krem. Kolase di kiri, lalu "Siapa {nama}", perkenalan, Visi, Misi, dan Program kerja di kanan. Bersebelahan mulai lebar wadah 30rem (container query), bertumpuk di bawah itu. Blok merah Visi dan `PlanList` dihapus.

### 2026-12-23 (revisi 22) — Profil calon dan visi misi dirancang ulang

- `head-collage.tsx`: dari 18 potongan acak menjadi 9 kotak. Tujuh di antaranya menyambung menjadi satu wajah besar (hitam putih dan merah berbintik), dua sisanya selipan foto di bahu. Nada `abu` dan `terang` diganti `jelas`.
- `VisionSpread` (`ballot.tsx`): perkenalan di atas dan visi sebagai kutipan besar di blok merah, di sebelah kolase. Misi dan program kerja selebar halaman di bawahnya.
- `PlanList` dan `.daftar-poster` (`globals.css`): tiap butir daftar bernomor besar dengan garis tebal. Berlaku untuk daftar bernomor maupun daftar titik dari editor admin; paragraf biasa tetap tampil sebagai paragraf.
- Bagian yang kosong tetap punya bloknya, bertuliskan "Belum diisi.". Program kerja kosong tidak ditampilkan.

### 2026-12-23 (revisi 21) — Halaman pemilih diringkas

Gaya tetap sama; isinya dipangkas supaya alurnya jelas: info, kenali calon, pilih, aturan.

- Dari delapan bagian menjadi empat: sampul, profil dan visi misi (`VisionSpread`), surat suara, dan aturan main. `PeriodPage`, `HowToPage`, `ArticlePage`, `OpponentPage`, `ClosingSpread`, `CropTile`, dan `coverHeadline` dihapus karena isinya berulang.
- Sampul hanya memuat status pemilih, batas waktu, dan satu tombol "Pilih sekarang" selebar sampul.
- `RulesPage` (`election-ui.tsx`): aturan dan jadwal lengkap dengan tanggal, satu baris per hal. Di layar lebar di sebelah sampul, di HP paling akhir.
- Surat suara: tiap pilihan punya satu kalimat penjelas dan tombol berbentuk radio ("Pilih" / "Dipilih"). Di layar lebar judul dan tombol kirim di kiri, pilihan di kanan, sehingga muat satu layar.
- Baris "Pilihanmu rahasia" di aturan diganti "Nama terpisah dari pilihan" (lihat catatan kerahasiaan di revisi 19).

### 2026-12-23 (revisi 20) — Kolase siluet untuk visi misi

- `head-collage.tsx` (baru): siluet kepala calon yang dibagi kotak-kotak. Sebagian kotak memperlihatkan wajahnya dalam bintik cetak abu-abu dan merah (`.bintik` di `globals.css`), sisanya potongan lain dari foto yang sama. Dibuat di browser dari `imageKey`, jadi tidak perlu berkas tambahan. Titik potongnya mengandaikan foto setengah badan tanpa latar, sekitar 842 × 1380 px, dengan kepala di tengah atas.
- `VisionSpread` di `ballot.tsx`: kolase di kiri, lalu "Siapa {nama}" (`bio`), Visi, Misi, dan Program kerja di kanan. Di HP bertumpuk. Tanpa `bio`, tampil satu kalimat fakta pencalonan; visi dan misi kosong ditandai "belum diisi".
- Latar bagian ini memakai Cream Paper dari palet awal (`--cream #fafbdf`).
- `OpponentPage` tidak lagi memuat visi, supaya tidak berulang.

### 2026-12-23 (revisi 19) — Sampul, huruf, kepadatan, dan navigasi mengikuti STREET VIBE

- **Huruf judul** digambar ulang di `scripts/huruf-pemilihan.py` setelah dibandingkan berdampingan dengan referensi: garis tipis lebih tipis, lengan E/F/L/T melebar di ujung, angka mengikuti "2026". Lebar huruf di `GLYPH` (`poster.tsx`) ikut diperbarui. Ini huruf gambar sendiri, bukan Britannic Bold.
- **Merah** mengikuti referensi atas pilihan pemilik produk: `--red-main #bf2130`, `--red-deep #8f1420` (sebelumnya `#b80604` / `#900c09`).
- **Sampul**: angka tahun lebih besar dan lebih miring di atas aspal yang lebih terang; `CoverInfo` (`voting-deadline.tsx`) menata status pemilih, tajuk, jadwal, dan kotak "Pilih sekarang". Tetap tanpa foto calon.
- **Halaman baru** di `election-ui.tsx`: `PeriodPage` (tahun bertumpuk dengan calon di depannya) dan `HowToPage` (foto dekat di atas merah). Keduanya tampil sesudah surat suara.
- **Surat suara**: kata miring besar di kaki gambar (`SplitPanels` `script`) dan keterangan dalam kotak merah.
- **Navigasi** di dalam `.editorial` menjadi sebaris kapital tanpa ikon; di HP selebar layar dan menempel di dasar.
- Kalimat kerahasiaan diganti menjadi "Namamu disimpan terpisah dari pilihanmu", karena `voteReceipt` dan `vote` dibuat dalam satu transaksi dengan `createdAt` berdekatan sehingga masih bisa dicocokkan oleh pemegang akses database.

### 2026-12-23 (revisi 18) — Lebih dekat ke majalah STREET VIBE

Menyempurnakan revisi 17; yang berbeda di bawah ini menggantikannya.

- Teks isi dan judul bundar memakai TeX Gyre Adventor (versi bebas Avant Garde, GUST Font License, `public/fonts/adventor-LICENSE.txt`), menggantikan Outfit.
- Sampul: judul merah berundak di atas aspal, tahun periode dicat miring di jalan. Tekstur `public/pemilihan/aspal.webp` dan topeng cat aus `cat-aus.webp` dibuat oleh `scripts/aspal-pemilihan.py`. Tetap tanpa foto orang.
- Foto calon tampil berwarna, tidak lagi hitam putih. Unggahan terbaik: PNG/WebP tanpa latar, setengah badan.
- `OpponentPage` (`ballot.tsx`): papan catur teks dan foto dengan pita merah di baliknya, seperti "LAYERING".
- Kotak kosong digambarkan sebagai petak parkir kosong (`EmptyLot`).
- `ArticlePage`: dua kata bergaris tepi di sudut berseberangan, foto kecil, lalu daftar berangka.
- Pilihan lain memudar saat satu pilihan aktif; tombolnya hitam bercentang dan bertuliskan "Dipilih".

### 2026-12-23 (revisi 17) — Gaya majalah jalanan

Menggantikan gaya konstruktivis revisi 13 sampai 16.

- Warna: latar kertas menjadi putih (`--paper`), merah dan hitam tetap.
- Huruf judul tebal-tipis digambar sendiri: `python3 scripts/huruf-pemilihan.py public/fonts/pemilihan-judul` (perlu fontTools). Tabel lebar yang dicetak skrip disalin ke `GLYPH` (`poster.tsx`). Teks lain memakai Outfit (OFL). Helvetica dan Antonio dihapus.
- `RunningHead`: garis siku kecil di kepala halaman. `WideHeading`: judul dua warna selebar kolom.
- `EditorialCover`: hanya teks. Tahun mulai periode bertumpuk raksasa, info pemilih di sampingnya, tombol "Pilih sekarang" di dasar.
- `PersonFeature`: nama hitam putih di halaman merah, orangnya berdiri di depannya.
- `BallotOption`: gambar tiga bilah (`SplitPanels`), selalu dua kolom. Bilah kotak kosong tidak berisi. Pilihan aktif berubah hitam dan bertuliskan "Dipilih".
- `ArticlePage`: halaman merah seperti daftar isi, judulnya bergaris tepi dan berdiri di kiri.
- Hasil: persentase besar dengan batang mendatar yang sebanding dengan suara.

### 2026-12-23 (revisi 16) — Sampul teks dan huruf judul sendiri

- Sampul semua halaman hanya teks (`EditorialCover`): papan nama, judul selebar halaman, lembar status, dan tanggal penting (`DeadlineFigure`). `PortraitCover` dihapus; foto calon mulai di halaman calon.
- Huruf judul digambar sendiri lewat `scripts/huruf-pemilihan.py` (perlu Python dan fontTools), hasilnya `pemilihan-judul.woff2` dan `pemilihan-label.woff2`. Isinya kapital, angka, dan tanda baca; huruf beraksen jatuh ke `antonio-ramping.woff2`. Bila digambar ulang, salin tabel lebar yang dicetak skrip ke `GLYPH` (`poster.tsx`).
  - `python3 scripts/huruf-pemilihan.py pemilihan-judul "PPI Judul" .985 .107 .05`
  - `python3 scripts/huruf-pemilihan.py pemilihan-label "PPI Label" 1.13 .105 .10`
- `PersonFeature`: orangnya setinggi halaman di kiri, nama empat baris selebar kolom kanan. Kotak keterangan di atas foto dan kotak kutipan di artikel dihapus.
- `BigCountdown` diganti `BigFigure`: angka utuh dengan keterangan di bawahnya.
- Profil dan surat suara memakai container query (`@lg`), jadi sudah dua kolom di layar selebar 565px.

### 2026-12-23 (revisi 15) — Halaman ganda majalah

- Desktop: halaman kertas di atas meja hitam (`md:bg-ink!` di layout pemilihan). HP: tiap halaman memenuhi lebar layar tanpa celah.
- `EditorialSpread`: sampul dan `ArticlePage` ("Aturan main") jadi satu halaman ganda, lalu profil dan surat suara di bawahnya. Di HP artikelnya paling akhir.
- `PersonFeature`: tiap baris nama dibentang selebar halaman, orangnya berdiri di depan baris terakhir.
- `SlicedBand` ("Pilih satu") dan `BigCountdown` (sisa waktu): huruf raksasa dipotong selembar teks kecil.
- `BallotOption`: pita nama menyatu dengan lantai "Pilih"; saat dipilih keduanya hitam.
- Hasil: kolom angka seperti "Tiempo/Dinero", batangnya sebanding dengan suara.
- `PaperSheet` membungkus halaman tunggal (hasil, terima kasih, pesan galat).

### 2026-12-23 (revisi 14) — Pita nama dan artikel aturan

- Surat suara: tiap pilihan berupa pita tegak bernama dan berbintang, lalu orangnya di kertas kosong. Kotak kosong memakai susunan yang sama tanpa isi. Kolom berpuncak lengkung dihapus.
- Nomor calon hanya tampil bila calonnya lebih dari satu orang.
- `RulesArticle` menggantikan deretan kotak aturan: judul hitam, huruf awal besar, satu kutipan merah.
- `EditorialSpread` di desktop: artikel di bawah sampul, sampul tidak lagi menempel saat digulir.

### 2026-12-23 (revisi 13) — Susunan mengikuti halaman majalah

- Sampul saat calonnya hanya satu orang (`PortraitCover`, `soleCandidate`): logo selebar halaman, potret, kolom info, lalu judul besar. Selain itu `EditorialCover`: pita merah dengan judul selebar halaman.
- Halaman calon (`PersonFeature`): nama raksasa di bidang merah, foto berdiri di depan dan hanya menyentuh tepi huruf. Ini menggantikan pita tegak revisi 12.
- Surat suara: dua kolom berpuncak lengkung berukuran sama. Yang dipilih berubah hitam dan bertuliskan "Dipilih".
- Hasil: batang tegak dengan tinggi sebanding persentase suara. Aturan: kotak merah kecil berjajar.
- Huruf: `antonio-ramping.woff2` kini Antonio Medium (70%, dirapatkan), dan `antonio-label.woff2` (88%) untuk label, tombol, dan keterangan. Helvetica hanya untuk teks panjang.

### 2026-12-23 (revisi 12) — Satu calon, kotak kosong, dan ruang kosong

- Pilihan "Kotak kosong" adalah baris `Candidate` biasa bernama `Kotak Kosong`, dikenali `isBlankOption`. Tidak ada perubahan skema. Ia tidak punya halaman profil, dan bila unggul, hasil menulis "Kotak kosong unggul", bukan "Terpilih".
- Halaman calon (`PersonFeature`): pita merah tegak berisi nama, foto di kertas kosong. Foto tidak pernah menimpa nama.
- Surat suara: semua pilihan memakai kotak berukuran sama. Profil selalu tampil di atasnya, tidak lagi dibuka lewat nomor.
- Dihapus: gambar kotak suara dan papan nomor, angka raksasa, kode batang, kotak aturan, Playfair Display, dan Garamond.
- Huruf judul: `antonio-ramping.woff2`, yaitu Antonio Light (OFL, Google Fonts) yang dirampingkan 68% dengan garis tegak sedikit ditebalkan, menggantikan `helvetica-poster.woff2`. Lisensi: `public/fonts/antonio-OFL.txt`. Lebar hurufnya dicatat di `GLYPH` (`poster.tsx`).

### 2026-12-23 (revisi 11) — Foto asli

- `kotak-suara.webp` dan `papan-nomor.webp` kini foto asli dari Pexels (5935742 dan 8217432), latar dipotong dan dibuat hitam putih. Tulisan dan bendera di kotak diganti bintang. Lisensi Pexels: bebas dipakai dan diedit, tanpa wajib atribusi.
- `PersonSpread`: foto calon lebih besar dan menimpa nama. Hasil terbaik: foto setengah badan rasio 3:4, PNG/WebP tanpa latar. Transparansi dibaca dari pojok foto saat dimuat. Foto dengan latar dan papan nomor tampil di samping nama, tidak menimpanya, supaya nama tetap terbaca utuh.
- `candidateAssetUrl` menerima path lokal (`/...`) untuk data uji. Potret contoh ada di `public/pemilihan/contoh/`, hanya di komputer pengembang dan tidak ikut git.

### 2026-12-23 (revisi 10) — Gambar hitam putih dan halaman padat

- `public/pemilihan/`: `kotak-suara.webp` (sampul) dan `papan-nomor.webp` (calon tanpa foto). Keduanya dirender sendiri, bukan foto stok.
- Sampul: logo kotak `Masthead`, judul tanpa pengulangan "PPI Bartin", gambar menimpa huruf, kolom info kecil, periode, dan `Barcode`. `VotingDeadline` kini isi kolom info itu, bukan panel terpisah.
- `ballot.tsx`: tiap calon berisi gambar, nama, cuplikan visi, dan batang nomor. Profil memakai `PersonSpread` (dipakai juga untuk pemenang), lalu misi dan program berdampingan. Visi di atas 110 karakter pindah ke bawah halaman merah.
- Calon yang punya foto memakai fotonya, hitam putih; sisanya memakai papan nomor.
- `helvetica-poster.woff2` diganti: Helvetica Regular dirampingkan 37,5% dengan garis tegak ditebalkan, sehingga `ı ş ğ İ` kini tersedia di judul. `VerticalBand` dan `BallotArt` dihapus.

### 2026-12-23 (revisi 9) — Komposisi mengikuti referensi majalah

- `poster.tsx` (baru): elemen grafis bersama. `PosterTitle`/`FitLine` membuat judul SVG yang selalu selebar kolom (teks asli tetap ada untuk screen reader), `VerticalBand` pita teks tegak, `CutNumber` angka raksasa yang dipotong keterangan, `StarHeading`, `RunningHead`, `BarDotBar`, dan ilustrasi `BallotArt`.
- `ballot.tsx`: daftar buka-tutup diganti kolom nomor berdampingan (tiga per baris bila calon lebih dari empat). Kolom terpilih menjadi hitam berujung panah; profil calon tampil penuh di bawahnya. Tetap radio asli dalam `fieldset`, bisa dibatalkan dengan ketukan kedua, dan `castVote` tidak berubah.
- `voting-deadline.tsx`: sisa waktu sebagai angka raksasa. `result-summary.tsx`: tinggi kolom calon mengikuti persentase suara.
- Navigasi menjadi balok hitam di halaman pemilihan saja.
- `helvetica-poster.woff2` adalah Helvetica Compressed yang dirampingkan menjadi 58% lebar aslinya, menggantikan `helvetica-compressed.woff2`.
- Pita `CutNumber` sengaja tidak di tengah angka, supaya 6 dan 8 tidak terbaca 0.

### 2026-12-23 (revisi 8) — Gaya majalah konstruktivis

- Hanya `/home/pemilihan/**`. Halaman lain, dashboard admin, dan logika voting tidak berubah.
- Tema `.editorial` di `globals.css`: `paper` #fafbdf (latar), `red-main` #b80604 (nomor, angka penting, aksen), `red-deep` #900c09 (garis, label kecil), putih (teks di atas foto), `ink` #000000 (teks, overlay foto). Hanya lima warna ini, dan tidak ada mode gelap. Token app dipetakan ulang di dalamnya supaya navigasi, tombol, dan dialog ikut.
- Font (`editorial-theme.ts`): Helvetica Compressed untuk judul dan nomor, Helvetica untuk label dan tombol, Playfair Display untuk visi, Garamond untuk teks bacaan.
- Pengecualian yang disengaja dari design system: warna isian pada tombol dan font selain Inter.
- `editorial-cover.tsx` (baru): sampul merah berjudul besar dan tata letak dua kolom di desktop.
- `ballot.tsx`: kolom nomor merah; kartu terpilih menjadi merah dengan nomor hitam. Bila calon punya foto, foto tampil hitam putih dengan nomor putih di atasnya.
- Garamond tidak punya `ı ş ğ` dan Helvetica Compressed tidak punya `ş ğ İ`; huruf itu memakai font cadangan.
- Lisensi: Playfair Display berlisensi OFL. Helvetica dan Garamond adalah font komersial; pastikan lisensinya sebelum file font di-commit ke repo publik atau di-deploy.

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
| Ubah suara | tidak; satu suara final, tanpa reset | integritas + audit |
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
  // TANPA voterId, dan waktunya sama untuk semua suara
  await tx.vote.create({ data: { electionId, candidateId, createdAt: new Date(0) } });
});
// catch Prisma P2002 -> { success:false, error:"Anda sudah memilih" }; jangan catat pilihan ke log
```

### Server data (`server/data/pemilihan-ketua.ts`, `React.cache`, `safeDb` hanya non-kritis)

| Fungsi | Deskripsi |
|---|---|
| `getElections()` / `getElectionBySlug(slug)` | daftar/detail; **tidak** memuat voter info ke klien member |
| `getCandidates(electionId)` | calon terurut `number/order` |
| `getMyElectionState(electionId, userId)` | `{ eligible, voted, open, canVote }` user saat ini |
| `getResults(electionId)` | agregat `Vote.groupBy` + total + turnout; `null` bila belum boleh dilihat (kecuali ADMIN/KPU) |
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
  tidak edit/undo.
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
- [ ] Audit log admin tercatat; vote event tidak kombinasi pemilih+kandidat.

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
