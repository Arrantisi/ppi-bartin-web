import type {
  TKabinetDivision,
  TKabinetGender,
  TKabinetMember,
  TKabinetMemberDetail,
  TKabinetSummary,
} from "@/types/kabinet";

export const ACTIVE_CABINET_NAME = "Kabinet Suarasa";
export const ACTIVE_CABINET_PERIOD = "2026/2027";

type RawMemberSeed = {
  slug: string;
  name: string;
  role: string;
  gender: TKabinetGender;
  origin: string;
  studyLevel: "S1" | "TÖMER";
  major: string;
  avatarUrl?: string;
};

function buildMember(
  divisionSlug: string,
  divisionName: string,
  divisionMission: string,
  seed: RawMemberSeed,
): TKabinetMember {
  const studyPhrase =
    seed.studyLevel === "TÖMER"
      ? `TÖMER menuju jurusan ${seed.major}`
      : `S1 ${seed.major}`;

  return {
    slug: seed.slug,
    name: seed.name,
    role: seed.role,
    gender: seed.gender,
    divisionSlug,
    avatarUrl: seed.avatarUrl,
    studyLevel: seed.studyLevel,
    major: seed.major,
    origin: seed.origin,
    bio: `${seed.role} di ${divisionName} ${ACTIVE_CABINET_NAME} PPI Bartın (${ACTIVE_CABINET_PERIOD}). Asal ${seed.origin}, mahasiswa ${studyPhrase} di Bartın Üniversitesi.`,
    education: [
      {
        level: seed.studyLevel,
        institution: "Bartın Üniversitesi, Türkiye",
        period: "Aktif",
        detail:
          seed.studyLevel === "TÖMER"
            ? `Persiapan Bahasa Turki · ${seed.major}`
            : `S1 ${seed.major}`,
      },
    ],
    contributions: [],
    experiences: [
      {
        title: seed.role,
        organization: `PPI Bartın — ${divisionName}`,
        period: "2026 – 2027",
        description: divisionMission,
      },
    ],
    skills: [],
    socials: [],
  };
}

type RawDivisionSeed = {
  id: string;
  slug: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  mission: string;
  order: number;
  members: RawMemberSeed[];
};

const RAW_DIVISIONS: RawDivisionSeed[] = [
  {
    id: "div-presidium",
    slug: "presidium",
    code: "01",
    name: "Presidium",
    shortName: "Presidium",
    description:
      "Mengoordinasikan arah gerak organisasi, kebijakan strategis, dan sinergi seluruh departemen di lingkungan PPI Bartın.",
    mission:
      "Memimpin koordinasi strategis, pengambilan kebijakan organisasi, dan harmonisasi kerja lintas departemen PPI Bartın.",
    order: 1,
    members: [
      {
        slug: "ananda-pradian-arumdapta",
        name: "Ananda Pradian Arumdapta",
        role: "Ketua",
        gender: "male",
        origin: "Tangerang",
        studyLevel: "S1",
        major: "Manajemen Sistem Informasi",
      },
      {
        slug: "tegar-prasetya-sukmana",
        name: "Tegar Prasetya Sukmana",
        role: "Wakil Ketua",
        gender: "male",
        origin: "Tasikmalaya, Jawa Barat",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "yessa-ardiana-putri",
        name: "Yessa Ardiana Putri",
        role: "Sekretaris Jenderal",
        gender: "female",
        origin: "Serang, Banten",
        studyLevel: "S1",
        major: "Manajemen Sistem Informasi",
      },
    ],
  },
  {
    id: "div-sekretaris",
    slug: "sekretaris",
    code: "02",
    name: "Departemen Sekretaris",
    shortName: "Sekretaris",
    description:
      "Mengelola administrasi kesekretariatan, persuratan resmi, notulensi rapat, dan pengarsipan dokumen kelembagaan PPI Bartın.",
    mission:
      "Menjaga tertib administrasi, persuratan resmi, dokumentasi rapat, dan arsip kelembagaan PPI Bartın.",
    order: 2,
    members: [
      {
        slug: "nasya-auliya-assafri",
        name: "Nasya Auliya Assafri",
        role: "Kepala Departemen",
        gender: "female",
        origin: "Bandung",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "fatimah",
        name: "Fatimah",
        role: "Anggota",
        gender: "female",
        origin: "Banyumas",
        studyLevel: "S1",
        major: "Psikologi",
      },
    ],
  },
  {
    id: "div-keuangan-ekonomi",
    slug: "keuangan-ekonomi",
    code: "03",
    name: "Departemen Keuangan Ekonomi",
    shortName: "Keuangan",
    description:
      "Mengelola kas organisasi, pencatatan buku besar transparan, anggaran kegiatan, serta inisiatif penggalangan dana PPI Bartın.",
    mission:
      "Mengawal transparansi pencatatan kas, pengelolaan anggaran program kerja, dan penguatan kemandirian finansial PPI Bartın.",
    order: 3,
    members: [
      {
        slug: "dinda-mahel-lhelga",
        name: "Dinda Mahel Lhelga",
        role: "Kepala Departemen",
        gender: "female",
        origin: "Timika",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "clara-devi-prasetya-putri",
        name: "Clara Devi Prasetya Putri",
        role: "Sekretaris Departemen",
        gender: "female",
        origin: "Blitar",
        studyLevel: "S1",
        major: "Sistem Informasi Manajemen",
      },
      {
        slug: "erika-azh-zahrah",
        name: "Erika Azh Zahrah",
        role: "Anggota",
        gender: "female",
        origin: "Kendal",
        studyLevel: "S1",
        major: "PGSD",
      },
      {
        slug: "danish-alfa-madina",
        name: "Danish Alfa Madina",
        role: "Anggota",
        gender: "male",
        origin: "Jepara",
        studyLevel: "TÖMER",
        major: "Bioteknologi",
      },
    ],
  },
  {
    id: "div-akademik-pelajar",
    slug: "akademik-pelajar",
    code: "04",
    name: "Departemen Akademik Pelajar",
    shortName: "Akademik",
    description:
      "Mendorong iklim akademik melalui pendampingan studi, kelas bahasa, diskusi keilmuan, dan informasi beasiswa pelajar di Bartın.",
    mission:
      "Mendukung prestasi akademik, diskusi ilmiah, serta pendampingan perkuliahan dan TÖMER bagi pelajar Indonesia di Bartın.",
    order: 4,
    members: [
      {
        slug: "andi-pratama-cakra-wardana",
        name: "Andi Pratama Cakra Wardana",
        role: "Kepala Departemen",
        gender: "male",
        origin: "Sidrap, Sulawesi Selatan",
        studyLevel: "S1",
        major: "Ekonomi",
      },
      {
        slug: "muhammad-alghifari-mufti",
        name: "Muhammad Alghifari Mufti",
        role: "Sekretaris Departemen",
        gender: "male",
        origin: "Batam",
        studyLevel: "S1",
        major: "Teknik Komputer",
      },
      {
        slug: "rayka-sheeraz-thaqif",
        name: "Rayka Sheeraz Thaqif",
        role: "Anggota",
        gender: "male",
        origin: "Bogor",
        studyLevel: "S1",
        major: "Sistem Informasi Manajemen",
      },
      {
        slug: "shafya-najiyyah",
        name: "Shafya Najiyyah",
        role: "Anggota",
        gender: "female",
        origin: "Pangkep",
        studyLevel: "S1",
        major: "Landscape Arsitektur",
      },
    ],
  },
  {
    id: "div-agama",
    slug: "agama",
    code: "05",
    name: "Departemen Agama",
    shortName: "Agama",
    description:
      "Menghidupkan kegiatan kerohanian, kajian rutin, peringatan hari besar keagamaan, dan penguatan nilai kebersamaan di perantauan.",
    mission:
      "Menyelenggarakan kajian rutin, kegiatan kerohanian, dan peringatan hari besar keagamaan bagi pelajar Indonesia di Bartın.",
    order: 5,
    members: [
      {
        slug: "nabila-islami",
        name: "Nabila Islami",
        role: "Kepala Departemen",
        gender: "female",
        origin: "Bandung, Jawa Barat",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "andika-pratama-siregar",
        name: "Andika Pratama Siregar",
        role: "Sekretaris Departemen",
        gender: "male",
        origin: "Manggala",
        studyLevel: "S1",
        major: "Teknologi Komputer dan Sistem Informasi",
      },
      {
        slug: "muhammad-rizky-prayoga",
        name: "Muhammad Rizky Prayoga",
        role: "Anggota",
        gender: "male",
        origin: "Duri",
        studyLevel: "TÖMER",
        major: "Administrasi Bisnis",
      },
      {
        slug: "andi-zulkifli",
        name: "Andi Zulkifli",
        role: "Anggota",
        gender: "male",
        origin: "Atapange",
        studyLevel: "S1",
        major: "Sistem Informasi Manajemen",
      },
    ],
  },
  {
    id: "div-advokasi",
    slug: "advokasi",
    code: "06",
    name: "Departemen Advokasi",
    shortName: "Advokasi",
    description:
      "Menampung aspirasi, mendampingi kesejahteraan anggota, serta membantu informasi administrasi izin tinggal dan kebutuhan pelajar.",
    mission:
      "Menjadi garda pendampingan kesejahteraan, layanan aspirasi, dan informasi administrasi pelajar Indonesia di Bartın.",
    order: 6,
    members: [
      {
        slug: "viola-balqis-rahima",
        name: "Viola Balqis Rahima",
        role: "Kepala Departemen",
        gender: "female",
        origin: "Subang",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "hafizh-irsyad-dwiputra",
        name: "Hafizh Irsyad Dwiputra",
        role: "Sekretaris Departemen",
        gender: "male",
        origin: "Gresik",
        studyLevel: "S1",
        major: "Bisnis",
      },
      {
        slug: "bisma-rizky-aulia-kuncara",
        name: "Bisma Rizky Aulia Kuncara",
        role: "Anggota",
        gender: "male",
        origin: "Urei Faisei",
        studyLevel: "S1",
        major: "Ilmu Politik dan Administrasi Publik",
      },
      {
        slug: "ilham-dwi-wibowo",
        name: "Ilham Dwi Wibowo",
        role: "Anggota",
        gender: "male",
        origin: "Bandar Lampung",
        studyLevel: "S1",
        major: "Studi Islam",
      },
    ],
  },
  {
    id: "div-psdm",
    slug: "psdm",
    code: "07",
    name: "Departemen PSDM",
    shortName: "PSDM",
    description:
      "Mengembangkan potensi sumber daya mahasiswa melalui kaderisasi, pelatihan organisasi, dan penyambutan anggota baru PPI Bartın.",
    mission:
      "Merancang kaderisasi, penguatan kapasitas pengurus, serta program keakraban dan pendampingan anggota baru PPI Bartın.",
    order: 7,
    members: [
      {
        slug: "feni-annisa-nanda",
        name: "Feni Annisa Nanda",
        role: "Kepala Departemen",
        gender: "female",
        origin: "Bogor",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "naily-aulia-najah",
        name: "Naily Aulia Najah",
        role: "Sekretaris Departemen",
        gender: "female",
        origin: "Ciamis",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "ahesofa-marwah-sumardi",
        name: "Ahesofa Marwah Sumardi",
        role: "Anggota",
        gender: "female",
        origin: "Banyumas",
        studyLevel: "TÖMER",
        major: "Perdagangan Internasional dan Logistik",
      },
      {
        slug: "muhammad-firmansyah",
        name: "Muhammad Firmansyah",
        role: "Anggota",
        gender: "male",
        origin: "Siwa",
        studyLevel: "S1",
        major: "Studi Islam",
      },
    ],
  },
  {
    id: "div-media-kreatif",
    slug: "media-kreatif",
    code: "08",
    name: "Departemen Media Kreatif",
    shortName: "Media Kreatif",
    description:
      "Mengelola identitas visual, desain publikasi, dokumentasi kegiatan, media sosial, serta kanal informasi digital PPI Bartın.",
    mission:
      "Menghadirkan publikasi visual, dokumentasi kegiatan, dan pengelolaan kanal digital resmi PPI Bartın.",
    order: 8,
    members: [
      {
        slug: "daffa-nayottama",
        name: "Daffa Nayottama",
        role: "Kepala Departemen",
        gender: "male",
        origin: "Samarinda",
        studyLevel: "S1",
        major: "Perdagangan Internasional dan Logistik",
      },
      {
        slug: "sabila-helianti-candika-putri",
        name: "Sabila Helianti Candika Putri",
        role: "Sekretaris Departemen",
        gender: "female",
        origin: "Kebumen",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "naufal-hidayat",
        name: "Naufal Hidayat",
        role: "Anggota",
        gender: "male",
        origin: "Bekasi",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "imam-muhammad-aulia-fatah",
        name: "İmam Muhammad Aulia Fatah",
        role: "Anggota",
        gender: "male",
        origin: "Palembang",
        studyLevel: "S1",
        major: "Perdagangan Internasional dan Logistik",
      },
      {
        slug: "ray-syamdra-saputra",
        name: "Ray Syamdra Saputra",
        role: "Anggota",
        gender: "male",
        origin: "Pinrang",
        studyLevel: "S1",
        major: "Teknik Komputer",
      },
      {
        slug: "nadia-syatila-hirawan",
        name: "Nadia Syatila Hirawan",
        role: "Anggota",
        gender: "female",
        origin: "Batam",
        studyLevel: "S1",
        major: "Teknik Elektro",
      },
      {
        slug: "muhammad-rafi-mursyid-lukman",
        name: "Muhammad Rafi Mursyid Lukman",
        role: "Anggota",
        gender: "male",
        origin: "Tasikmalaya",
        studyLevel: "S1",
        major: "Teknologi Komputer dan Sistem Informasi",
      },
    ],
  },
  {
    id: "div-bmb",
    slug: "bmb",
    code: "09",
    name: "Departemen Budaya Minat Bakat",
    shortName: "BMB",
    description:
      "Mewadahi bakat, minat, seni, budaya, dan olahraga pelajar Indonesia di Bartın melalui agenda kreatif serta turnamen kebersamaan.",
    mission:
      "Menggerakkan kegiatan seni, budaya, olahraga, serta pengembangan bakat dan minat anggota PPI Bartın.",
    order: 9,
    members: [
      {
        slug: "rhea-hartana-sudartha",
        name: "Rhea Hartana Sudartha",
        role: "Kepala Departemen",
        gender: "female",
        origin: "Depok, Jawa Barat",
        studyLevel: "S1",
        major: "Yönetim Bilişim Sistemleri",
      },
      {
        slug: "syarifah-salwasalsabila",
        name: "Syarifah Salwasalsabila",
        role: "Sekretaris Departemen",
        gender: "female",
        origin: "Yogyakarta",
        studyLevel: "TÖMER",
        major: "Perdagangan Internasional dan Logistik",
      },
      {
        slug: "dimas-pratama",
        name: "Dimas Pratama",
        role: "Anggota",
        gender: "male",
        origin: "Tarakan",
        studyLevel: "TÖMER",
        major: "Teknologi Komputer dan Sistem Informasi",
      },
      {
        slug: "nur-astrid-salsabila-rachma-kusanti",
        name: "Nur Astrid Salsabila Rachma Kusanti",
        role: "Anggota",
        gender: "female",
        origin: "Trenggalek",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "biner-aquila",
        name: "Biner Aquila",
        role: "Anggota",
        gender: "male",
        origin: "Takengon",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "andhika-surya-maulana",
        name: "Andhika Surya Maulana",
        role: "Anggota",
        gender: "male",
        origin: "Purwakarta",
        studyLevel: "S1",
        major: "Teknologi Komputer dan Sistem Informasi",
      },
      {
        slug: "muhammad-affiq",
        name: "Muhammad Affiq",
        role: "Anggota",
        gender: "male",
        origin: "Tembilahan",
        studyLevel: "S1",
        major: "Bisnis",
      },
    ],
  },
  {
    id: "div-jk",
    slug: "jk",
    code: "10",
    name: "Departemen Jaringan Kerjasama",
    shortName: "JK",
    description:
      "Membangun jejaring kerja sama dan komunikasi eksternal dengan PPI wilayah, kampus, lembaga, serta komunitas pelajar internasional.",
    mission:
      "Menjalin relasi eksternal, kolaborasi kelembagaan, dan komunikasi lintas komunitas PPI Bartın.",
    order: 10,
    members: [
      {
        slug: "rifqi-rizqullah",
        name: "Rifqi Rizqullah",
        role: "Kepala Departemen",
        gender: "male",
        origin: "Pekanbaru",
        studyLevel: "S1",
        major: "Elektrik dan Elektronik",
      },
      {
        slug: "nur-rahmah-aulia-syarifah",
        name: "Nur Rahmah Aulia Syarifah",
        role: "Sekretaris Departemen",
        gender: "female",
        origin: "Bandung",
        studyLevel: "S1",
        major: "Psikologi",
      },
      {
        slug: "tazkiyya-qurratul-ain",
        name: "Tazkiyya Qurratul Ain",
        role: "Anggota",
        gender: "female",
        origin: "Medan",
        studyLevel: "TÖMER",
        major: "Psikologi",
      },
      {
        slug: "muhammad-dihya-rafi-akhtar",
        name: "Muhammad Dihya Rafi Akhtar",
        role: "Anggota",
        gender: "male",
        origin: "Surabaya",
        studyLevel: "S1",
        major: "Perdagangan Internasional dan Logistik",
      },
      {
        slug: "muhammad-farros-zaidan-albanna",
        name: "Muhammad Farros Zaidan Albanna",
        role: "Anggota",
        gender: "male",
        origin: "Bojonegoro",
        studyLevel: "TÖMER",
        major: "Bisnis",
      },
    ],
  },
];

const KABINET_DIVISIONS: TKabinetDivision[] = RAW_DIVISIONS.map((division) => ({
  id: division.id,
  slug: division.slug,
  code: division.code,
  name: division.name,
  shortName: division.shortName,
  description: division.description,
  order: division.order,
  members: division.members.map((member) =>
    buildMember(division.slug, division.name, division.mission, member),
  ),
}));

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
