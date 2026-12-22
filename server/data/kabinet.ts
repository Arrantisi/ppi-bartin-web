import type {
  TKabinetDivision,
  TKabinetMemberDetail,
  TKabinetSummary,
} from "@/types/kabinet";

export const ACTIVE_CABINET_NAME = "Kabinet Sinergi Bartın";
export const ACTIVE_CABINET_PERIOD = "2025/2026";

const KABINET_DIVISIONS: TKabinetDivision[] = [
  {
    id: "div-bph",
    slug: "bph",
    code: "01",
    name: "Badan Pengurus Harian",
    shortName: "BPH",
    description:
      "Mengoordinasikan arah gerak organisasi, kebijakan strategis, administrasi kesekretariatan, dan tata kelola keuangan utama PPI Bartın.",
    order: 1,
    members: [
      {
        slug: "ahmad-fauzan",
        name: "Ahmad Fauzan",
        role: "Ketua Umum",
        divisionSlug: "bph",
        major: "Bilgisayar Mühendisliği",
        batch: "Angkatan 2022",
        bio: "Memimpin arah strategis Kabinet Sinergi Bartın dengan fokus pada kolaborasi lintas departemen, transparansi organisasi, dan penguatan rumah bersama pelajar Indonesia di Bartın.",
        education: [
          { level: "SD", institution: "SDN 01 Menteng, Jakarta", period: "2009 – 2015" },
          { level: "SMP", institution: "SMPN 115 Jakarta", period: "2015 – 2018" },
          { level: "SMA", institution: "SMAN 8 Jakarta", period: "2018 – 2021", detail: "Jurusan MIPA" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2022 – Sekarang", detail: "S1 Bilgisayar Mühendisliği" },
        ],
        contributions: [
          "Inisiasi digitalisasi portal anggota dan transparansi keuangan PPI Bartın.",
          "Menjalin komunikasi rutin dengan KBRI Ankara dan PPI Turki wilayah Laut Hitam.",
          "Mengawal forum musyawarah anggota serta evaluasi program kerja triwulanan.",
        ],
        experiences: [
          {
            title: "Ketua Umum",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Memimpin 7 departemen aktif dan mengoordinasikan agenda tahunan komunitas.",
          },
          {
            title: "Kepala Divisi Kaderisasi",
            organization: "PPI Bartın",
            period: "2024 – 2025",
            description: "Merancang program penyambutan dan pendampingan mahasiswa baru Indonesia di Bartın.",
          },
        ],
        skills: ["Kepemimpinan", "Manajemen Organisasi", "Public Speaking", "Perencanaan Strategis"],
        socials: [
          { platform: "instagram", label: "@ahmadfauzan", url: "https://instagram.com/ppibartin" },
          { platform: "linkedin", label: "Ahmad Fauzan", url: "https://linkedin.com" },
        ],
      },
      {
        slug: "nadia-putri-ramadhani",
        name: "Nadia Putri Ramadhani",
        role: "Wakil Ketua Umum",
        divisionSlug: "bph",
        major: "Uluslararası İlişkiler",
        batch: "Angkatan 2022",
        bio: "Mendampingi koordinasi internal antar departemen serta memastikan setiap program kerja berjalan selaras dengan kebutuhan anggota PPI Bartın.",
        education: [
          { level: "SD", institution: "SD Islam Al-Azhar 13 Rawamangun", period: "2009 – 2015" },
          { level: "SMP", institution: "SMP Islam Al-Azhar 12", period: "2015 – 2018" },
          { level: "SMA", institution: "MAN 4 Jakarta", period: "2018 – 2021", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2022 – Sekarang", detail: "S1 Uluslararası İlişkiler" },
        ],
        contributions: [
          "Menyusun kalender terpadu program kerja lintas 7 departemen.",
          "Mengawal program pendampingan adaptasi mahasiswa baru setiap awal semester.",
        ],
        experiences: [
          {
            title: "Wakil Ketua Umum",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Koordinasi operasional harian dan supervisi evaluasi departemen.",
          },
          {
            title: "Staf Hubungan Masyarakat",
            organization: "PPI Bartın",
            period: "2023 – 2024",
            description: "Mengelola relasi kelembagaan dengan kampus dan komunitas pelajar regional.",
          },
        ],
        skills: ["Koordinasi Tim", "Diplomasi", "Manajemen Acara", "Negosiasi"],
        socials: [
          { platform: "instagram", label: "@nadiaputri", url: "https://instagram.com/ppibartin" },
          { platform: "linkedin", label: "Nadia Putri", url: "https://linkedin.com" },
        ],
      },
      {
        slug: "rafi-pratama",
        name: "Rafi Pratama",
        role: "Sekretaris Umum",
        divisionSlug: "bph",
        major: "İşletme",
        batch: "Angkatan 2023",
        bio: "Bertanggung jawab atas tertib administrasi, persuratan resmi, notulensi rapat, dan pengarsipan dokumen kelembagaan PPI Bartın.",
        education: [
          { level: "SD", institution: "SDN 03 Bandung", period: "2010 – 2016" },
          { level: "SMP", institution: "SMPN 5 Bandung", period: "2016 – 2019" },
          { level: "SMA", institution: "SMAN 3 Bandung", period: "2019 – 2022", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2023 – Sekarang", detail: "S1 İşletme" },
        ],
        contributions: [
          "Menstandarkan template surat resmi, proposal kegiatan, dan laporan pertanggungjawaban.",
          "Merapikan arsip digital dokumen kepengurusan periode 2025/2026.",
        ],
        experiences: [
          {
            title: "Sekretaris Umum",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Pengelolaan dokumentasi, surat menyurat, dan basis data anggota aktif.",
          },
        ],
        skills: ["Administrasi", "Dokumentasi", "Copywriting Resmi", "Google Workspace"],
        socials: [
          { platform: "instagram", label: "@rafipratama", url: "https://instagram.com/ppibartin" },
        ],
      },
      {
        slug: "siti-nurhaliza",
        name: "Siti Nurhaliza",
        role: "Bendahara Umum",
        divisionSlug: "bph",
        major: "İktisat",
        batch: "Angkatan 2023",
        bio: "Mengelola arus kas, anggaran kegiatan, serta memastikan keterbukaan laporan keuangan organisasi bagi seluruh anggota PPI Bartın.",
        education: [
          { level: "SD", institution: "SD Muhammadiyah 4 Surabaya", period: "2010 – 2016" },
          { level: "SMP", institution: "SMPN 1 Surabaya", period: "2016 – 2019" },
          { level: "SMA", institution: "SMAN 5 Surabaya", period: "2019 – 2022", detail: "Jurusan MIPA" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2023 – Sekarang", detail: "S1 İktisat" },
        ],
        contributions: [
          "Menjaga konsistensi pencatatan buku besar IDR & TRY secara transparan di portal.",
          "Menyusun alokasi anggaran program kerja untuk seluruh departemen.",
        ],
        experiences: [
          {
            title: "Bendahara Umum",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Perencanaan anggaran, audit internal kas, dan pelaporan keuangan bulanan.",
          },
        ],
        skills: ["Akuntansi Dasar", "Google Sheets", "Perencanaan Anggaran", "Audit Internal"],
        socials: [
          { platform: "linkedin", label: "Siti Nurhaliza", url: "https://linkedin.com" },
        ],
      },
    ],
  },
  {
    id: "div-pendidikan",
    slug: "pendidikan",
    code: "02",
    name: "Pendidikan & Keilmuan",
    shortName: "Pendidikan",
    description:
      "Mendorong budaya akademik melalui kelas bahasa Turki, diskusi ilmiah, bimbingan ujian, dan berbagi informasi beasiswa.",
    order: 2,
    members: [
      {
        slug: "farhan-hakim",
        name: "Farhan Hakim",
        role: "Kepala Departemen",
        divisionSlug: "pendidikan",
        major: "Elektrik-Elektronik Mühendisliği",
        batch: "Angkatan 2022",
        bio: "Berfokus pada penguatan prestasi akademik pelajar Indonesia di Bartın melalui mentoring belajar, kelas TÖMER, dan forum diskusi riset.",
        education: [
          { level: "SD", institution: "SDN 02 Yogyakarta", period: "2009 – 2015" },
          { level: "SMP", institution: "SMPN 5 Yogyakarta", period: "2015 – 2018" },
          { level: "SMA", institution: "SMAN 3 Yogyakarta", period: "2018 – 2021", detail: "Jurusan MIPA" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2022 – Sekarang", detail: "S1 Elektrik-Elektronik Mühendisliği" },
        ],
        contributions: [
          "Menyelenggarakan kelas pendampingan bahasa Turki dan persiapan ujian tengah semester.",
          "Menginisiasi bank catatan kuliah lintas fakultas untuk mahasiswa baru.",
        ],
        experiences: [
          {
            title: "Kepala Departemen Pendidikan",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Merancang kurikulum kegiatan akademik, kajian ilmiah, dan info beasiswa.",
          },
        ],
        skills: ["Mentoring Akademik", "Riset", "Bahasa Turki", "Presentasi Ilmiah"],
        socials: [
          { platform: "linkedin", label: "Farhan Hakim", url: "https://linkedin.com" },
        ],
      },
      {
        slug: "aisyah-zahra",
        name: "Aisyah Zahra",
        role: "Staf Keilmuan",
        divisionSlug: "pendidikan",
        major: "Psikoloji",
        batch: "Angkatan 2023",
        bio: "Mengelola diskusi tematik, bedah buku, serta konten edukasi akademik bagi anggota PPI Bartın.",
        education: [
          { level: "SD", institution: "SDIT Nurul Fikri Depok", period: "2010 – 2016" },
          { level: "SMP", institution: "SMPIT Nurul Fikri Depok", period: "2016 – 2019" },
          { level: "SMA", institution: "SMAIT Nurul Fikri Depok", period: "2019 – 2022", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2023 – Sekarang", detail: "S1 Psikoloji" },
        ],
        contributions: [
          "Moderator rutin forum diskusi bulanan dan sesi berbagi pengalaman studi.",
        ],
        experiences: [
          {
            title: "Staf Keilmuan",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Kurasi topik diskusi akademik dan pengelolaan arsip materi belajar.",
          },
        ],
        skills: ["Penulisan Ilmiah", "Moderasi Diskusi", "Riset Literatur"],
        socials: [
          { platform: "instagram", label: "@aisyahzahra", url: "https://instagram.com/ppibartin" },
        ],
      },
      {
        slug: "bagas-satria",
        name: "Bagas Satria",
        role: "Staf Beasiswa & Karir",
        divisionSlug: "pendidikan",
        major: "Makine Mühendisliği",
        batch: "Angkatan 2024",
        bio: "Menghimpun informasi beasiswa, magang, serta peluang pengembangan karir bagi mahasiswa Indonesia di Turki.",
        education: [
          { level: "SD", institution: "SDN 01 Semarang", period: "2011 – 2017" },
          { level: "SMP", institution: "SMPN 2 Semarang", period: "2017 – 2020" },
          { level: "SMA", institution: "SMAN 1 Semarang", period: "2020 – 2023", detail: "Jurusan MIPA" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2024 – Sekarang", detail: "S1 Makine Mühendisliği" },
        ],
        contributions: [
          "Menyusun buletin informasi beasiswa dan webinar persiapan magang.",
        ],
        experiences: [
          {
            title: "Staf Beasiswa & Karir",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Riset peluang beasiswa internasional dan pendampingan CV anggota.",
          },
        ],
        skills: ["Riset Beasiswa", "Review CV", "Analisis Data"],
        socials: [
          { platform: "linkedin", label: "Bagas Satria", url: "https://linkedin.com" },
        ],
      },
    ],
  },
  {
    id: "div-humas",
    slug: "humas",
    code: "03",
    name: "Hubungan Masyarakat",
    shortName: "Humas",
    description:
      "Menjadi jembatan komunikasi antara PPI Bartın dengan pihak kampus, masyarakat lokal, PPI wilayah lain, dan KBRI.",
    order: 3,
    members: [
      {
        slug: "dimas-aryo",
        name: "Dimas Aryo",
        role: "Kepala Departemen",
        divisionSlug: "humas",
        major: "Siyaset Bilimi ve Kamu Yönetimi",
        batch: "Angkatan 2022",
        bio: "Membangun kemitraan strategis dan representasi positif pelajar Indonesia di lingkungan Universitas Bartın maupun kota Bartın.",
        education: [
          { level: "SD", institution: "SDN 04 Malang", period: "2009 – 2015" },
          { level: "SMP", institution: "SMPN 1 Malang", period: "2015 – 2018" },
          { level: "SMA", institution: "SMAN 1 Malang", period: "2018 – 2021", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2022 – Sekarang", detail: "S1 Siyaset Bilimi" },
        ],
        contributions: [
          "Mengkoordinasikan partisipasi PPI Bartın dalam festival budaya internasional kampus.",
          "Menjalin kolaborasi antar-PPI se-wilayah Karadeniz.",
        ],
        experiences: [
          {
            title: "Kepala Departemen Humas",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Hubungan eksternal, diplomasi budaya, dan koordinasi tamu kehormatan.",
          },
        ],
        skills: ["Public Relations", "Diplomasi Budaya", "Komunikasi Lintas Bahasa"],
        socials: [
          { platform: "instagram", label: "@dimasaryo", url: "https://instagram.com/ppibartin" },
        ],
      },
      {
        slug: "hana-salsabila",
        name: "Hana Salsabila",
        role: "Staf Relasi Eksternal",
        divisionSlug: "humas",
        major: "İngilizce Mütercim ve Tercümanlık",
        batch: "Angkatan 2023",
        bio: "Mengelola komunikasi resmi dua bahasa (Indonesia–Turki–Inggris) dengan mitra eksternal dan komunitas pelajar internasional.",
        education: [
          { level: "SD", institution: "SDN 02 Bogor", period: "2010 – 2016" },
          { level: "SMP", institution: "SMPN 1 Bogor", period: "2016 – 2019" },
          { level: "SMA", institution: "SMAN 1 Bogor", period: "2019 – 2022", detail: "Jurusan Bahasa" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2023 – Sekarang", detail: "S1 Translation & Interpreting" },
        ],
        contributions: [
          "Penerjemah dan penghubung delegasi PPI Bartın dalam agenda kampus.",
        ],
        experiences: [
          {
            title: "Staf Relasi Eksternal",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Korespondensi eksternal dan pendampingan tamu internasional.",
          },
        ],
        skills: ["Penerjemahan", "Komunikasi Publik", "Protokoler"],
        socials: [
          { platform: "linkedin", label: "Hana Salsabila", url: "https://linkedin.com" },
        ],
      },
      {
        slug: "ilham-ramadhan",
        name: "Ilham Ramadhan",
        role: "Staf Kemitraan",
        divisionSlug: "humas",
        major: "Yönetim Bilişim Sistemleri",
        batch: "Angkatan 2024",
        bio: "Mengembangkan jaringan kemitraan dan sponsor untuk mendukung pelaksanaan acara besar PPI Bartın.",
        education: [
          { level: "SD", institution: "SDN 05 Medan", period: "2011 – 2017" },
          { level: "SMP", institution: "SMPN 1 Medan", period: "2017 – 2020" },
          { level: "SMA", institution: "SMAN 1 Medan", period: "2020 – 2023", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2024 – Sekarang", detail: "S1 Yönetim Bilişim Sistemleri" },
        ],
        contributions: [
          "Menyusun paket kemitraan kegiatan hari besar dan pameran budaya Indonesia.",
        ],
        experiences: [
          {
            title: "Staf Kemitraan",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Penggalangan kolaborasi media partner dan dukungan acara.",
          },
        ],
        skills: ["Sponsorship", "Networking", "Presentasi Proposal"],
        socials: [
          { platform: "instagram", label: "@ilhamramadhan", url: "https://instagram.com/ppibartin" },
        ],
      },
    ],
  },
  {
    id: "div-medinfo",
    slug: "medinfo",
    code: "04",
    name: "Media & Informasi",
    shortName: "Medinfo",
    description:
      "Mengelola identitas visual, publikasi berita, dokumentasi kegiatan, media sosial, dan pengembangan portal digital PPI Bartın.",
    order: 4,
    members: [
      {
        slug: "yasin-arrantisi",
        name: "Yasin Arrantisi",
        role: "Kepala Departemen",
        divisionSlug: "medinfo",
        major: "Bilgisayar Mühendisliği",
        batch: "Angkatan 2022",
        bio: "Merancang arsitektur digital, desain editorial, serta sistem publikasi informasi agar setiap kabar PPI Bartın tersampaikan cepat dan rapi.",
        education: [
          { level: "SD", institution: "SDIT Al-Hikmah", period: "2009 – 2015" },
          { level: "SMP", institution: "SMPIT Al-Hikmah", period: "2015 – 2018" },
          { level: "SMA", institution: "SMA Negeri Unggulan", period: "2018 – 2021", detail: "Jurusan MIPA" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2022 – Sekarang", detail: "S1 Bilgisayar Mühendisliği" },
        ],
        contributions: [
          "Pengembangan Portal Digital PPI Bartın (berita, acara, keuangan, dan pemilihan ketua).",
          "Menjaga konsistensi panduan visual dan sistem desain publikasi organisasi.",
        ],
        experiences: [
          {
            title: "Kepala Departemen Medinfo",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Memimpin tim desain, dokumentasi, dan pengembangan platform web.",
          },
        ],
        skills: ["Next.js", "TypeScript", "UI/UX Design", "Design System"],
        socials: [
          { platform: "github", label: "GitHub", url: "https://github.com" },
          { platform: "instagram", label: "@ppibartin", url: "https://instagram.com/ppibartin" },
        ],
      },
      {
        slug: "zahra-amelia",
        name: "Zahra Amelia",
        role: "Staf Desain & Konten",
        divisionSlug: "medinfo",
        major: "Görsel İletişim Tasarımı",
        batch: "Angkatan 2023",
        bio: "Menggarap desain grafis, poster acara, dan konten visual editorial untuk kanal Instagram dan website PPI Bartın.",
        education: [
          { level: "SD", institution: "SDN 01 Bekasi", period: "2010 – 2016" },
          { level: "SMP", institution: "SMPN 1 Bekasi", period: "2016 – 2019" },
          { level: "SMA", institution: "SMAN 1 Bekasi", period: "2019 – 2022", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2023 – Sekarang", detail: "S1 Görsel İletişim Tasarımı" },
        ],
        contributions: [
          "Merancang identitas visual untuk berbagai acara dan pengumuman resmi PPI Bartın.",
        ],
        experiences: [
          {
            title: "Staf Desain & Konten",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Produksi aset grafis, ilustrasi publikasi, dan tata letak konten sosial media.",
          },
        ],
        skills: ["Figma", "Desain Grafis", "Ilustrasi", "Brand Identity"],
        socials: [
          { platform: "instagram", label: "@zahraamelia", url: "https://instagram.com/ppibartin" },
        ],
      },
      {
        slug: "kevin-maulana",
        name: "Kevin Maulana",
        role: "Staf Dokumentasi & Video",
        divisionSlug: "medinfo",
        major: "Yeni Medya ve İletişim",
        batch: "Angkatan 2024",
        bio: "Mendokumentasikan momen penting kegiatan PPI Bartın melalui fotografi, videografi, dan aftermovie.",
        education: [
          { level: "SD", institution: "SDN 07 Tangerang", period: "2011 – 2017" },
          { level: "SMP", institution: "SMPN 1 Tangerang", period: "2017 – 2020" },
          { level: "SMA", institution: "SMAN 1 Tangerang", period: "2020 – 2023", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2024 – Sekarang", detail: "S1 Yeni Medya ve İletişim" },
        ],
        contributions: [
          "Liputan foto dan video untuk acara penyambutan mahasiswa baru serta peringatan hari kemerdekaan.",
        ],
        experiences: [
          {
            title: "Staf Dokumentasi & Video",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Fotografi kegiatan, penyuntingan video rekap, dan arsip visual organisasi.",
          },
        ],
        skills: ["Fotografi", "Video Editing", "Storytelling", "Color Grading"],
        socials: [
          { platform: "instagram", label: "@kevinmaulana", url: "https://instagram.com/ppibartin" },
        ],
      },
    ],
  },
  {
    id: "div-dke",
    slug: "dke",
    code: "05",
    name: "Dana & Keuangan",
    shortName: "DKE",
    description:
      "Mengelola usaha dana mandiri, iuran kas anggota, serta mendukung transparansi pencatatan keuangan kegiatan organisasi.",
    order: 5,
    members: [
      {
        slug: "rizky-hidayat",
        name: "Rizky Hidayat",
        role: "Kepala Departemen",
        divisionSlug: "dke",
        major: "İktisat",
        batch: "Angkatan 2022",
        bio: "Menggerakkan kemandirian finansial PPI Bartın melalui program kewirausahaan mahasiswa dan tata kelola kas yang akuntabel.",
        education: [
          { level: "SD", institution: "SDN 02 Makassar", period: "2009 – 2015" },
          { level: "SMP", institution: "SMPN 6 Makassar", period: "2015 – 2018" },
          { level: "SMA", institution: "SMAN 1 Makassar", period: "2018 – 2021", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2022 – Sekarang", detail: "S1 İktisat" },
        ],
        contributions: [
          "Mengelola program bazar kuliner Nusantara dan merchandise resmi PPI Bartın.",
          "Berkolaborasi dengan Bendahara Umum menyinkronkan laporan buku besar terbuka.",
        ],
        experiences: [
          {
            title: "Kepala Departemen DKE",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Perencanaan sumber dana kreatif dan pengawasan realisasi dana kegiatan.",
          },
        ],
        skills: ["Kewirausahaan", "Manajemen Keuangan", "Pengelolaan Kas"],
        socials: [
          { platform: "linkedin", label: "Rizky Hidayat", url: "https://linkedin.com" },
        ],
      },
      {
        slug: "putri-ayu-lestari",
        name: "Putri Ayu Lestari",
        role: "Staf Usaha Dana",
        divisionSlug: "dke",
        major: "İşletme",
        batch: "Angkatan 2023",
        bio: "Mengelola operasional usaha dana, pre-order merchandise, dan koordinasi bazar komunitas.",
        education: [
          { level: "SD", institution: "SDN 01 Solo", period: "2010 – 2016" },
          { level: "SMP", institution: "SMPN 1 Surakarta", period: "2016 – 2019" },
          { level: "SMA", institution: "SMAN 1 Surakarta", period: "2019 – 2022", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2023 – Sekarang", detail: "S1 İşletme" },
        ],
        contributions: [
          "Mengkoordinasikan penjualan atribut kabinet dan bazar festival budaya.",
        ],
        experiences: [
          {
            title: "Staf Usaha Dana",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Operasional usaha dana dan rekapitulasi pemasukan program kreatif.",
          },
        ],
        skills: ["Operasional Bisnis", "Pembukuan", "Pemasaran"],
        socials: [
          { platform: "instagram", label: "@putriayulestari", url: "https://instagram.com/ppibartin" },
        ],
      },
      {
        slug: "fajar-nugroho",
        name: "Fajar Nugroho",
        role: "Staf Pencatatan Kas",
        divisionSlug: "dke",
        major: "Maliye",
        batch: "Angkatan 2024",
        bio: "Membantu pencatatan iuran wajib kas dan verifikasi bukti transaksi untuk buku besar digital PPI Bartın.",
        education: [
          { level: "SD", institution: "SDN 03 Palembang", period: "2011 – 2017" },
          { level: "SMP", institution: "SMPN 1 Palembang", period: "2017 – 2020" },
          { level: "SMA", institution: "SMAN 1 Palembang", period: "2020 – 2023", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2024 – Sekarang", detail: "S1 Maliye" },
        ],
        contributions: [
          "Pembaruan rutin status kas anggota dan arsip kuitansi digital.",
        ],
        experiences: [
          {
            title: "Staf Pencatatan Kas",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Verifikasi nota transaksi dan input data keuangan harian.",
          },
        ],
        skills: ["Spreadsheet", "Rekonsiliasi Kas", "Ketelitian Data"],
        socials: [
          { platform: "linkedin", label: "Fajar Nugroho", url: "https://linkedin.com" },
        ],
      },
    ],
  },
  {
    id: "div-minat-bakat",
    slug: "minat-bakat",
    code: "06",
    name: "Minat & Bakat",
    shortName: "Minat Bakat",
    description:
      "Mewadahi ekspresi seni, budaya Nusantara, olahraga rutin, dan turnamen persahabatan untuk mempererat kebersamaan anggota.",
    order: 6,
    members: [
      {
        slug: "bayu-setiawan",
        name: "Bayu Setiawan",
        role: "Kepala Departemen",
        divisionSlug: "minat-bakat",
        major: "Beden Eğitimi ve Spor",
        batch: "Angkatan 2022",
        bio: "Menggerakkan kegiatan olahraga rutin dan penampilan seni budaya Indonesia agar anggota tetap sehat, aktif, dan solid.",
        education: [
          { level: "SD", institution: "SDN 01 Denpasar", period: "2009 – 2015" },
          { level: "SMP", institution: "SMPN 1 Denpasar", period: "2015 – 2018" },
          { level: "SMA", institution: "SMAN 1 Denpasar", period: "2018 – 2021", detail: "Jurusan MIPA" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2022 – Sekarang", detail: "S1 Beden Eğitimi ve Spor" },
        ],
        contributions: [
          "Menyelenggarakan latihan futsal & bulu tangkis mingguan anggota PPI Bartın.",
          "Koordinator kontingen olahraga pada pekan olahraga PPI wilayah.",
        ],
        experiences: [
          {
            title: "Kepala Departemen Minat & Bakat",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Perencanaan agenda olahraga, pentas seni, dan klub hobi anggota.",
          },
        ],
        skills: ["Manajemen Turnamen", "Kepelatihan Olahraga", "Event Organizing"],
        socials: [
          { platform: "instagram", label: "@bayusetiawan", url: "https://instagram.com/ppibartin" },
        ],
      },
      {
        slug: "tari-anggraini",
        name: "Tari Anggraini",
        role: "Staf Seni & Budaya",
        divisionSlug: "minat-bakat",
        major: "Türk Dili ve Edebiyatı",
        batch: "Angkatan 2023",
        bio: "Mengkoordinasikan tim tari tradisional, musik akustik, dan pementasan budaya Indonesia di Bartın.",
        education: [
          { level: "SD", institution: "SDN 02 Padang", period: "2010 – 2016" },
          { level: "SMP", institution: "SMPN 1 Padang", period: "2016 – 2019" },
          { level: "SMA", institution: "SMAN 1 Padang", period: "2019 – 2022", detail: "Jurusan Bahasa" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2023 – Sekarang", detail: "S1 Türk Dili ve Edebiyatı" },
        ],
        contributions: [
          "Pelatih tim tari tradisional untuk acara International Day Bartın Üniversitesi.",
        ],
        experiences: [
          {
            title: "Staf Seni & Budaya",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Koreografi pementasan budaya dan pengelolaan properti seni PPI.",
          },
        ],
        skills: ["Seni Tari", "Koreografi", "Produksi Panggung"],
        socials: [
          { platform: "instagram", label: "@tarianggraini", url: "https://instagram.com/ppibartin" },
        ],
      },
      {
        slug: "dika-wijaya",
        name: "Dika Wijaya",
        role: "Staf Olahraga",
        divisionSlug: "minat-bakat",
        major: "Spor Yöneticiliği",
        batch: "Angkatan 2024",
        bio: "Mengatur jadwal latihan olahraga, logistik lapangan, dan turnamen persahabatan antar pelajar.",
        education: [
          { level: "SD", institution: "SDN 04 Lampung", period: "2011 – 2017" },
          { level: "SMP", institution: "SMPN 2 Bandar Lampung", period: "2017 – 2020" },
          { level: "SMA", institution: "SMAN 2 Bandar Lampung", period: "2020 – 2023", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2024 – Sekarang", detail: "S1 Spor Yöneticiliği" },
        ],
        contributions: [
          "Koordinator agenda futsal rutin dan fun match bersama komunitas lokal.",
        ],
        experiences: [
          {
            title: "Staf Olahraga",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Pengelolaan jadwal latihan dan koordinasi perlengkapan olahraga.",
          },
        ],
        skills: ["Koordinasi Lapangan", "Logistik Acara", "Kerja Tim"],
        socials: [
          { platform: "instagram", label: "@dikawijaya", url: "https://instagram.com/ppibartin" },
        ],
      },
    ],
  },
  {
    id: "div-kaderisasi",
    slug: "kaderisasi",
    code: "07",
    name: "Kaderisasi & PSDM",
    shortName: "Kaderisasi",
    description:
      "Menyambut mahasiswa baru, merawat kekeluargaan internal, serta menyiapkan regenerasi kepemimpinan PPI Bartın yang berkelanjutan.",
    order: 7,
    members: [
      {
        slug: "salman-al-farisi",
        name: "Salman Al-Farisi",
        role: "Kepala Departemen",
        divisionSlug: "kaderisasi",
        major: "İslami İlimler",
        batch: "Angkatan 2022",
        bio: "Berfokus pada pengembangan sumber daya anggota, pendampingan mahasiswa baru, dan penguatan nilai kekeluargaan di perantauan.",
        education: [
          { level: "SD", institution: "SDIT Al-Irsyad Purwokerto", period: "2009 – 2015" },
          { level: "SMP", institution: "MTsN 1 Banyumas", period: "2015 – 2018" },
          { level: "SMA", institution: "MAN 2 Banyumas", period: "2018 – 2021", detail: "Jurusan Keagamaan" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2022 – Sekarang", detail: "S1 İslami İlimler" },
        ],
        contributions: [
          "Merancang program Welcoming Maba dan panduan hidup awal di Bartın.",
          "Mengadakan malam keakraban dan forum kaderisasi calon pengurus.",
        ],
        experiences: [
          {
            title: "Kepala Departemen Kaderisasi & PSDM",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Pembinaan internal, pendampingan anggota baru, dan regenerasi kepengurusan.",
          },
        ],
        skills: ["Pengembangan SDM", "Fasilitator", "Pendampingan Komunitas"],
        socials: [
          { platform: "instagram", label: "@salmanalfarisi", url: "https://instagram.com/ppibartin" },
        ],
      },
      {
        slug: "laila-mardiyah",
        name: "Laila Mardiyah",
        role: "Staf Pendampingan Maba",
        divisionSlug: "kaderisasi",
        major: "Sosyoloji",
        batch: "Angkatan 2023",
        bio: "Mendampingi adaptasi awal mahasiswa baru mulai dari pengurusan ikamet, tempat tinggal, hingga pengenalan lingkungan kampus.",
        education: [
          { level: "SD", institution: "SDN 01 Serang", period: "2010 – 2016" },
          { level: "SMP", institution: "SMPN 1 Serang", period: "2016 – 2019" },
          { level: "SMA", institution: "SMAN 1 Serang", period: "2019 – 2022", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2023 – Sekarang", detail: "S1 Sosyoloji" },
        ],
        contributions: [
          "Menyusun checklist kedatangan mahasiswa baru dan program kakak asuh.",
        ],
        experiences: [
          {
            title: "Staf Pendampingan Maba",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Koordinator relawan penjemputan dan orientasi pelajar baru.",
          },
        ],
        skills: ["Pendampingan", "Empati Sosial", "Koordinasi Relawan"],
        socials: [
          { platform: "instagram", label: "@lailamardiyah", url: "https://instagram.com/ppibartin" },
        ],
      },
      {
        slug: "reihan-akbar",
        name: "Reihan Akbar",
        role: "Staf Pengembangan Anggota",
        divisionSlug: "kaderisasi",
        major: "Tarih",
        batch: "Angkatan 2024",
        bio: "Mengelola kegiatan pelatihan soft-skill, kepemimpinan, dan silaturahmi lintas angkatan.",
        education: [
          { level: "SD", institution: "SDN 02 Pekanbaru", period: "2011 – 2017" },
          { level: "SMP", institution: "SMPN 4 Pekanbaru", period: "2017 – 2020" },
          { level: "SMA", institution: "SMAN 8 Pekanbaru", period: "2020 – 2023", detail: "Jurusan IPS" },
          { level: "Universitas", institution: "Bartın Üniversitesi, Türkiye", period: "2024 – Sekarang", detail: "S1 Tarih" },
        ],
        contributions: [
          "Menyelenggarakan lokakarya manajemen waktu dan kepemimpinan organisasi.",
        ],
        experiences: [
          {
            title: "Staf Pengembangan Anggota",
            organization: "PPI Bartın",
            period: "2025 – 2026",
            description: "Perancangan pelatihan internal dan evaluasi keaktifan anggota.",
          },
        ],
        skills: ["Training", "Komunikasi Interpersonal", "Fasilitasi Forum"],
        socials: [
          { platform: "linkedin", label: "Reihan Akbar", url: "https://linkedin.com" },
        ],
      },
    ],
  },
];

export function getAllKabinet(): TKabinetDivision[] {
  return KABINET_DIVISIONS;
}

export function getKabinetMemberBySlug(
  slug: string,
): TKabinetMemberDetail | null {
  for (const division of KABINET_DIVISIONS) {
    const member = division.members.find((item) => item.slug === slug);
    if (member) {
      return {
        member,
        division,
        peers: division.members.filter((item) => item.slug !== slug),
        period: ACTIVE_CABINET_PERIOD,
      };
    }
  }
  return null;
}

export function getKabinetSummary(): TKabinetSummary {
  const totalMembers = KABINET_DIVISIONS.reduce(
    (sum, division) => sum + division.members.length,
    0,
  );
  return {
    cabinetName: ACTIVE_CABINET_NAME,
    period: ACTIVE_CABINET_PERIOD,
    totalDivisions: KABINET_DIVISIONS.length,
    totalMembers,
  };
}
