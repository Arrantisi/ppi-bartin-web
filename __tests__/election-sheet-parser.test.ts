import { describe, expect, it } from "vitest";

import {
  extractSpreadsheetId,
  matchSheetVotersToUsers,
  parseElectionVoterSheet,
} from "../utils/election-sheet-parser";

describe("extractSpreadsheetId", () => {
  it("extracts ID from full Google Sheets URL", () => {
    expect(
      extractSpreadsheetId(
        "https://docs.google.com/spreadsheets/d/1-p7AGA-c-U9WQ2W2ys1wkGD_hgi5j9-afXpAqwa5_uI/edit?usp=sharing",
      ),
    ).toBe("1-p7AGA-c-U9WQ2W2ys1wkGD_hgi5j9-afXpAqwa5_uI");
  });

  it("accepts raw spreadsheet ID and rejects invalid input", () => {
    expect(
      extractSpreadsheetId("1-p7AGA-c-U9WQ2W2ys1wkGD_hgi5j9-afXpAqwa5_uI"),
    ).toBe("1-p7AGA-c-U9WQ2W2ys1wkGD_hgi5j9-afXpAqwa5_uI");
    expect(extractSpreadsheetId("pendek")).toBeNull();
    expect(extractSpreadsheetId("https://example.com/not-a-sheet")).toBeNull();
  });
});

describe("parseElectionVoterSheet & matchSheetVotersToUsers", () => {
  it("parses Google Form columns and matches by nomorSiswa then name", () => {
    const matrix = [
      ["Timestamp", "Nama Lengkap", "Nomor Siswa", "Jurusan"],
      ["2026-12-18 10:00", "Ahmad Yasin", " 2023001 ", "Computer Engineering"],
      ["2026-12-18 10:05", "  budi   santoso ", "", "Economics"],
      ["2026-12-18 10:07", "Ahmad Yasin", "2023001", "Computer Engineering"], // duplikat
      ["2026-12-18 10:10", "Belum Punya Akun", "2023999", "Biology"],
      ["", "", "", ""], // baris kosong
    ];

    const parsed = parseElectionVoterSheet(matrix);
    expect(parsed.detectedColumns).toEqual({
      nomorSiswaCol: 2,
      nameCol: 1,
    });
    expect(parsed.rows).toHaveLength(4);

    const users = [
      { id: "u1", nomorSiswa: "2023001", name: "Ahmad Yasin Ar" },
      { id: "u2", nomorSiswa: "2023002", name: "Budi Santoso" },
    ];

    const matched = matchSheetVotersToUsers(parsed.rows, users);
    expect(matched.totalSheetRows).toBe(4);
    expect(matched.matchedUserIds).toEqual(["u1", "u2"]);
    expect(matched.matchedByNomorSiswa).toBe(1);
    expect(matched.matchedByName).toBe(1);
    expect(matched.duplicateCount).toBe(1);
    expect(matched.unmatchedRows).toEqual([
      { rowNumber: 5, nomorSiswa: "2023999", name: "Belum Punya Akun" },
    ]);
  });

  it("returns null columns when header does not contain nomor siswa or nama", () => {
    const parsed = parseElectionVoterSheet([
      ["Timestamp", "Email", "Angkatan"],
      ["2026-12-18", "a@b.com", "2024"],
    ]);
    expect(parsed.detectedColumns).toEqual({
      nomorSiswaCol: null,
      nameCol: null,
    });
    expect(parsed.rows).toHaveLength(0);
  });
});
