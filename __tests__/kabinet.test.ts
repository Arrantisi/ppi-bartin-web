import { describe, expect, it } from "vitest";

import {
  getAllKabinet,
  getKabinetMemberBySlug,
  getKabinetSummary,
} from "../server/data/kabinet";
import {
  filterKabinetMembers,
  formatPortfolioFilename,
  getAvatarVariantIndex,
  getMemberInitials,
  isLeadershipRole,
  isSafeHttpsUrl,
  normalizePdfText,
  normalizeSearchText,
} from "../utils/kabinet";

describe("getMemberInitials", () => {
  it("mengambil inisial kata pertama dan terakhir", () => {
    expect(getMemberInitials("Ahmad Fauzan")).toBe("AF");
    expect(getMemberInitials("Nadia Putri Ramadhani")).toBe("NR");
  });

  it("menangani nama satu kata, spasi ekstra, dan string kosong", () => {
    expect(getMemberInitials("Rafi")).toBe("RA");
    expect(getMemberInitials("   Siti   Nurhaliza  ")).toBe("SN");
    expect(getMemberInitials("   ")).toBe("PB");
  });
});

describe("formatPortfolioFilename", () => {
  it("memformat nama anggota menjadi nama file PDF yang aman", () => {
    expect(formatPortfolioFilename("Ahmad Fauzan")).toBe(
      "Portofolio-Ahmad-Fauzan-PPI-Bartin.pdf",
    );
    expect(formatPortfolioFilename("Nadia Putri Ramadhani")).toBe(
      "Portofolio-Nadia-Putri-Ramadhani-PPI-Bartin.pdf",
    );
  });

  it("membersihkan diakritik, simbol, dan fallback saat kosong", () => {
    expect(formatPortfolioFilename("Ömer Çelik / Bartın")).toBe(
      "Portofolio-Omer-Celik-Bartin-PPI-Bartin.pdf",
    );
    expect(formatPortfolioFilename("   ")).toBe(
      "Portofolio-Anggota-PPI-Bartin.pdf",
    );
  });
});

describe("isSafeHttpsUrl", () => {
  it("menerima URL dengan skema https://", () => {
    expect(isSafeHttpsUrl("https://instagram.com/ppibartin")).toBe(true);
    expect(isSafeHttpsUrl("https://github.com/ppi-bartin")).toBe(true);
  });

  it("menolak skema tidak aman dan URL tidak valid", () => {
    expect(isSafeHttpsUrl("http://example.com")).toBe(false);
    expect(isSafeHttpsUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpsUrl("data:text/html,hi")).toBe(false);
    expect(isSafeHttpsUrl("bukan-url")).toBe(false);
    expect(isSafeHttpsUrl("")).toBe(false);
  });
});

describe("normalizePdfText & normalizeSearchText", () => {
  it("mengubah karakter non-WinAnsi ke karakter Latin aman untuk jsPDF", () => {
    expect(
      normalizePdfText(
        "Bartın Üniversitesi — İşletme & Bilgisayar Mühendisliği (2022 – Sekarang)",
      ),
    ).toBe(
      "Bartin Üniversitesi - Isletme & Bilgisayar Mühendisligi (2022 - Sekarang)",
    );
  });

  it("menormalisasi teks pencarian agar tidak sensitif kapital dan diakritik", () => {
    expect(normalizeSearchText("İmam · TÖMER · Yönetim")).toBe(
      "imam · tomer · yonetim",
    );
  });
});

describe("getAvatarVariantIndex & isLeadershipRole", () => {
  it("mengembalikan indeks variasi deterministik dalam rentang valid", () => {
    const first = getAvatarVariantIndex("ananda-pradian-arumdapta", 4);
    const second = getAvatarVariantIndex("ananda-pradian-arumdapta", 4);
    expect(first).toBe(second);
    expect(first).toBeGreaterThanOrEqual(0);
    expect(first).toBeLessThan(4);
    expect(getAvatarVariantIndex("fatimah", 1)).toBe(0);
  });

  it("membedakan peran pimpinan inti dan anggota", () => {
    expect(isLeadershipRole("Ketua")).toBe(true);
    expect(isLeadershipRole("Wakil Ketua")).toBe(true);
    expect(isLeadershipRole("Sekretaris Jenderal")).toBe(true);
    expect(isLeadershipRole("Kepala Departemen")).toBe(true);
    expect(isLeadershipRole("Sekretaris Departemen")).toBe(false);
    expect(isLeadershipRole("Anggota")).toBe(false);
  });
});

describe("filterKabinetMembers", () => {
  it("menyaring pengurus secara real-time lintas nama, jurusan, jenjang, dan asal", () => {
    const divisions = getAllKabinet();

    expect(filterKabinetMembers(divisions, "")).toHaveLength(0);

    const byName = filterKabinetMembers(divisions, "imam");
    expect(byName.some((r) => r.member.slug === "imam-muhammad-aulia-fatah")).toBe(
      true,
    );

    const byStudyAndMajor = filterKabinetMembers(divisions, "tomer psikologi");
    expect(byStudyAndMajor.some((r) => r.member.slug === "tazkiyya-qurratul-ain")).toBe(
      true,
    );

    const byOrigin = filterKabinetMembers(divisions, "timika");
    expect(byOrigin.map((r) => r.member.slug)).toEqual(
      expect.arrayContaining(["dinda-mahel-lhelga"]),
    );

    expect(filterKabinetMembers(divisions, "kata-tidak-ada-xyz")).toHaveLength(0);
  });
});

describe("server/data/kabinet", () => {
  it("memiliki 10 bagian (Presidium + 9 departemen), 44 pengurus dengan slug unik, gender valid, dan tautan sosial https", () => {
    const divisions = getAllKabinet();
    const summary = getKabinetSummary();

    expect(divisions).toHaveLength(10);
    expect(summary.cabinetName).toBe("Kabinet Suarasa");
    expect(summary.period).toBe("2026/2027");
    expect(summary.totalDivisions).toBe(10);
    expect(summary.totalMembers).toBe(44);
    expect(divisions[0]?.slug).toBe("presidium");
    expect(divisions[0]?.name).toBe("Presidium");

    const dke = divisions.find((item) => item.slug === "keuangan-ekonomi");
    expect(dke?.members).toHaveLength(4);
    expect(dke?.members[0]?.slug).toBe("dinda-mahel-lhelga");
    expect(dke?.members[0]?.role).toBe("Kepala Departemen");

    const bmb = divisions.find((item) => item.slug === "bmb");
    expect(bmb?.name).toBe("Departemen Budaya Minat Bakat");
    const jk = divisions.find((item) => item.slug === "jk");
    expect(jk?.name).toBe("Departemen Jaringan Kerjasama");

    const slugs = new Set<string>();
    let totalMembers = 0;

    for (const division of divisions) {
      expect(division.members.length).toBeGreaterThanOrEqual(2);
      for (const member of division.members) {
        expect(slugs.has(member.slug)).toBe(false);
        slugs.add(member.slug);
        totalMembers += 1;

        expect(["male", "female"]).toContain(member.gender);
        expect(member.studyLevel).toBeTruthy();
        expect(member.major).toBeTruthy();
        expect(member.education.length).toBeGreaterThanOrEqual(1);
        for (const social of member.socials) {
          expect(isSafeHttpsUrl(social.url)).toBe(true);
        }
      }
    }

    expect(summary.totalMembers).toBe(totalMembers);
  });

  it("mengembalikan detail anggota untuk slug valid dan null untuk slug tidak ada", () => {
    const valid = getKabinetMemberBySlug("ananda-pradian-arumdapta");
    expect(valid).not.toBeNull();
    expect(valid?.member.name).toBe("Ananda Pradian Arumdapta");
    expect(valid?.member.role).toBe("Ketua");
    expect(valid?.division.slug).toBe("presidium");
    expect(
      valid?.peers.every((peer) => peer.slug !== "ananda-pradian-arumdapta"),
    ).toBe(true);

    expect(getKabinetMemberBySlug("slug-tidak-ada")).toBeNull();
  });
});
