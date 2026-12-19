export type TSheetVoterRow = {
  /** Nomor baris 1-based pada Google Sheet (untuk laporan unmatched). */
  rowNumber: number;
  nomorSiswa?: string;
  name?: string;
};

export type TParsedVoterSheet = {
  rows: TSheetVoterRow[];
  detectedColumns: {
    nomorSiswaCol: number | null;
    nameCol: number | null;
  };
};

export type TVoterCandidateUser = {
  id: string;
  nomorSiswa: string | null;
  name: string | null;
};

export type TSheetUnmatchedRow = {
  rowNumber: number;
  nomorSiswa?: string;
  name?: string;
};

export type TSheetMatchResult = {
  totalSheetRows: number;
  matchedUserIds: string[];
  matchedByNomorSiswa: number;
  matchedByName: number;
  duplicateCount: number;
  unmatchedRows: TSheetUnmatchedRow[];
};

const NOMOR_SISWA_HEADERS = [
  "nomor siswa",
  "no siswa",
  "no. siswa",
  "id siswa",
  "nomor induk",
  "no induk",
  "nim",
  "student id",
  "student number",
  "ogrenci no",
  "öğrenci no",
  "ogrenci numarasi",
  "öğrenci numarası",
];

const NAME_HEADERS = [
  "nama lengkap",
  "nama siswa",
  "nama",
  "full name",
  "name",
  "ad soyad",
  "isim",
];

/**
 * Ekstrak Spreadsheet ID dari URL Google Sheets atau kembalikan langsung
 * bila input sudah berupa ID mentah.
 */
export function extractSpreadsheetId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch?.[1]) return urlMatch[1];

  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) return trimmed;

  return null;
}

export function normalizeStudentNumber(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value).trim().replace(/\s+/g, "").toLowerCase();
}

export function normalizePersonName(value: unknown): string {
  if (value === null || value === undefined) return "";
  return String(value).trim().replace(/\s+/g, " ").toLowerCase();
}

function normalizeHeader(value: unknown): string {
  return normalizePersonName(value).replace(/[_-]+/g, " ");
}

function matchesAnyHeader(header: string, candidates: string[]): boolean {
  if (!header) return false;
  return candidates.some(
    (c) => header === c || header.includes(c),
  );
}

/**
 * Parse matriks nilai dari Google Sheet hasil Google Form pemilih.
 * Mendeteksi kolom Nomor Siswa dan/atau Nama dari baris header pertama yang tidak kosong.
 */
export function parseElectionVoterSheet(
  matrix: unknown[][],
): TParsedVoterSheet {
  let headerRowIndex = -1;
  for (let i = 0; i < matrix.length; i++) {
    const row = matrix[i];
    if (row && row.some((cell) => String(cell ?? "").trim() !== "")) {
      headerRowIndex = i;
      break;
    }
  }

  if (headerRowIndex === -1) {
    return {
      rows: [],
      detectedColumns: { nomorSiswaCol: null, nameCol: null },
    };
  }

  const headerRow = matrix[headerRowIndex] ?? [];
  let nomorSiswaCol: number | null = null;
  let nameCol: number | null = null;

  for (let c = 0; c < headerRow.length; c++) {
    const h = normalizeHeader(headerRow[c]);
    if (nomorSiswaCol === null && matchesAnyHeader(h, NOMOR_SISWA_HEADERS)) {
      nomorSiswaCol = c;
      continue;
    }
    if (nameCol === null && matchesAnyHeader(h, NAME_HEADERS)) {
      nameCol = c;
    }
  }

  if (nomorSiswaCol === null && nameCol === null) {
    return {
      rows: [],
      detectedColumns: { nomorSiswaCol: null, nameCol: null },
    };
  }

  const rows: TSheetVoterRow[] = [];
  for (let r = headerRowIndex + 1; r < matrix.length; r++) {
    const rawRow = matrix[r] ?? [];
    const nomorSiswa =
      nomorSiswaCol !== null
        ? String(rawRow[nomorSiswaCol] ?? "").trim() || undefined
        : undefined;
    const name =
      nameCol !== null
        ? String(rawRow[nameCol] ?? "").trim() || undefined
        : undefined;

    if (!nomorSiswa && !name) continue;

    rows.push({
      rowNumber: r + 1,
      nomorSiswa,
      name,
    });
  }

  return {
    rows,
    detectedColumns: { nomorSiswaCol, nameCol },
  };
}

/**
 * Cocokkan baris dari Google Sheet ke daftar akun User yang eligible.
 * Prioritas 1: Nomor Siswa; Prioritas 2: Nama (case-insensitive, trimmed).
 */
export function matchSheetVotersToUsers(
  sheetRows: TSheetVoterRow[],
  users: TVoterCandidateUser[],
): TSheetMatchResult {
  const byNomorSiswa = new Map<string, string>();
  const byName = new Map<string, string>();

  for (const user of users) {
    const normNo = normalizeStudentNumber(user.nomorSiswa);
    if (normNo && !byNomorSiswa.has(normNo)) {
      byNomorSiswa.set(normNo, user.id);
    }
    const normName = normalizePersonName(user.name);
    if (normName && !byName.has(normName)) {
      byName.set(normName, user.id);
    }
  }

  const matchedSet = new Set<string>();
  const unmatchedRows: TSheetUnmatchedRow[] = [];
  let matchedByNomorSiswa = 0;
  let matchedByName = 0;
  let duplicateCount = 0;

  for (const row of sheetRows) {
    const normNo = normalizeStudentNumber(row.nomorSiswa);
    const normName = normalizePersonName(row.name);

    let matchedId: string | undefined;
    let matchedVia: "nomorSiswa" | "name" | null = null;

    if (normNo && byNomorSiswa.has(normNo)) {
      matchedId = byNomorSiswa.get(normNo);
      matchedVia = "nomorSiswa";
    } else if (normName && byName.has(normName)) {
      matchedId = byName.get(normName);
      matchedVia = "name";
    }

    if (!matchedId) {
      unmatchedRows.push({
        rowNumber: row.rowNumber,
        nomorSiswa: row.nomorSiswa,
        name: row.name,
      });
      continue;
    }

    if (matchedSet.has(matchedId)) {
      duplicateCount += 1;
      continue;
    }

    matchedSet.add(matchedId);
    if (matchedVia === "nomorSiswa") matchedByNomorSiswa += 1;
    else if (matchedVia === "name") matchedByName += 1;
  }

  return {
    totalSheetRows: sheetRows.length,
    matchedUserIds: Array.from(matchedSet),
    matchedByNomorSiswa,
    matchedByName,
    duplicateCount,
    unmatchedRows,
  };
}
