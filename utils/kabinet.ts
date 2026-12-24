import type { TKabinetDivision, TKabinetMember } from "@/types/kabinet";

export function getMemberInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return "PB";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function formatPortfolioFilename(name: string): string {
  const normalized = normalizePdfText(name)
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `Portofolio-${normalized || "Anggota"}-PPI-Bartin.pdf`;
}

export function isSafeHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

const PDF_CHAR_REPLACEMENTS: Record<string, string> = {
  ı: "i",
  İ: "I",
  ğ: "g",
  Ğ: "G",
  ş: "s",
  Ş: "S",
  "–": "-",
  "—": "-",
  "‘": "'",
  "’": "'",
  "“": '"',
  "”": '"',
  "…": "...",
};

/**
 * Normalisasi karakter non-WinAnsi (mis. huruf Turki ı/İ/ğ/ş dan en-dash)
 * agar teks PDF dengan font standar Helvetica tetap tajam, rapi, dan dapat diseleksi.
 */
export function normalizePdfText(text: string): string {
  return text.replace(
    /[ıİğĞşŞ–—‘’“”…]/g,
    (char) => PDF_CHAR_REPLACEMENTS[char] ?? char,
  );
}

/**
 * Normalisasi string untuk pencocokan pencarian yang tidak sensitif huruf besar/kecil
 * maupun diakritik (mis. İmam -> imam, TÖMER -> tomer, Yönetim -> yonetim).
 */
export function normalizeSearchText(text: string): string {
  return normalizePdfText(text)
    .normalize("NFKD")
    .replace(/\p{Mn}/gu, "")
    .toLowerCase()
    .trim();
}

/**
 * Hash deterministik untuk memilih variasi avatar ilustrasi berdasarkan slug anggota.
 */
export function getAvatarVariantIndex(
  slug: string,
  variantCount: number,
): number {
  if (variantCount <= 1) return 0;
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) % 2147483647;
  }
  return Math.abs(hash) % variantCount;
}

const LEADERSHIP_ROLES = new Set([
  "ketua",
  "wakil ketua",
  "sekretaris jenderal",
  "kepala departemen",
]);

export function isLeadershipRole(role: string): boolean {
  return LEADERSHIP_ROLES.has(role.trim().toLowerCase());
}

export type TKabinetSearchResult = {
  member: TKabinetMember;
  division: TKabinetDivision;
};

/**
 * Saring pengurus secara real-time berdasarkan nama, jabatan, jurusan,
 * jenjang studi, asal daerah, atau nama departemen.
 */
export function filterKabinetMembers(
  divisions: TKabinetDivision[],
  query: string,
): TKabinetSearchResult[] {
  const tokens = normalizeSearchText(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const results: TKabinetSearchResult[] = [];

  for (const division of divisions) {
    for (const member of division.members) {
      const haystack = normalizeSearchText(
        [
          member.name,
          member.role,
          member.major,
          member.studyLevel,
          member.origin ?? "",
          division.name,
          division.shortName,
          division.code,
        ].join(" "),
      );

      if (tokens.every((token) => haystack.includes(token))) {
        results.push({ member, division });
      }
    }
  }

  return results;
}
