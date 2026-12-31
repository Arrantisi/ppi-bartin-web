import { describe, expect, it } from "vitest";

import {
  calcTurnout,
  candidateAssetUrl,
  candidateSectionTitle,
  computeResults,
  electionDay,
  electionStageIndex,
  formatElectionDate,
  getScheduleReadiness,
  statusTransitionCopy,
  formatMemberElectionDateTime,
  formatSisaWaktu,
  formatVotePercent,
  isVotingOpen,
  resolveElectionAdminBasePath,
  tallyWinner,
} from "../utils/pemilihan-ketua";

describe("isVotingOpen", () => {
  it("true hanya saat status OPEN dan dalam rentang waktu", () => {
    const now = new Date("2026-12-01T10:00:00Z");
    expect(
      isVotingOpen(
        {
          status: "OPEN",
          openAt: "2026-12-01T09:00:00Z",
          closeAt: "2026-12-01T11:00:00Z",
        },
        now,
      ),
    ).toBe(true);
  });

  it("false bila status bukan OPEN", () => {
    const now = new Date("2026-12-01T10:00:00Z");
    expect(
      isVotingOpen(
        { status: "CLOSED", openAt: null, closeAt: null },
        now,
      ),
    ).toBe(false);
  });

  it("true saat OPEN meski openAt masih di masa depan", () => {
    const now = new Date("2026-12-01T08:00:00Z");
    expect(
      isVotingOpen(
        {
          status: "OPEN",
          openAt: "2026-12-01T09:00:00Z",
          closeAt: "2026-12-01T11:00:00Z",
        },
        now,
      ),
    ).toBe(true);
  });

  it("false bila setelah closeAt", () => {
    const now = new Date("2026-12-01T12:00:00Z");
    expect(
      isVotingOpen(
        {
          status: "OPEN",
          openAt: "2026-12-01T09:00:00Z",
          closeAt: "2026-12-01T11:00:00Z",
        },
        now,
      ),
    ).toBe(false);
  });
});

describe("calcTurnout", () => {
  it("hitung rasio", () => {
    expect(calcTurnout(3, 10)).toBe(0.3);
  });
  it("0 bila eligible 0", () => {
    expect(calcTurnout(5, 0)).toBe(0);
  });
  it("clamp 0..1", () => {
    expect(calcTurnout(12, 10)).toBe(1);
    expect(calcTurnout(-1, 10)).toBe(0);
  });
});

describe("tallyWinner", () => {
  it("plurality pilih paling banyak", () => {
    const t = [
      { candidateId: "a", number: 1, name: "A", imageKey: null, votes: 5, percent: 0.5 },
      { candidateId: "b", number: 2, name: "B", imageKey: null, votes: 3, percent: 0.3 },
    ];
    expect(tallyWinner(t, "PLURALITY")).toEqual({ winnerId: "a", isTie: false });
  });

  it("seri -> tie", () => {
    const t = [
      { candidateId: "a", number: 1, name: "A", imageKey: null, votes: 4, percent: 0.5 },
      { candidateId: "b", number: 2, name: "B", imageKey: null, votes: 4, percent: 0.5 },
    ];
    expect(tallyWinner(t, "PLURALITY")).toEqual({ winnerId: null, isTie: true });
  });

  it("absolute majority butuh >50%", () => {
    const t = [
      { candidateId: "a", number: 1, name: "A", imageKey: null, votes: 4, percent: 0.4 },
      { candidateId: "b", number: 2, name: "B", imageKey: null, votes: 3, percent: 0.3 },
      { candidateId: "c", number: 3, name: "C", imageKey: null, votes: 3, percent: 0.3 },
    ];
    expect(tallyWinner(t, "ABSOLUTE_MAJORITY")).toEqual({ winnerId: null, isTie: false });
  });

  it("absolute majority menang", () => {
    const t = [
      { candidateId: "a", number: 1, name: "A", imageKey: null, votes: 6, percent: 0.6 },
      { candidateId: "b", number: 2, name: "B", imageKey: null, votes: 4, percent: 0.4 },
    ];
    expect(tallyWinner(t, "ABSOLUTE_MAJORITY")).toEqual({ winnerId: "a", isTie: false });
  });
});

describe("computeResults", () => {
  it("agregat benar", () => {
    const r = computeResults({
      electionId: "e1",
      slug: "pemilihan-2026",
      title: "Pemilihan 2026",
      status: "PUBLISHED",
      winnerRule: "PLURALITY",
      quorumPercent: 50,
      eligibleCount: 10,
      published: true,
      candidates: [
        { candidateId: "a", number: 1, name: "A", imageKey: null },
        { candidateId: "b", number: 2, name: "B", imageKey: null },
      ],
      votesByCandidate: { a: 6, b: 4 },
    });
    expect(r.totalVotes).toBe(10);
    expect(r.turnout).toBe(1);
    expect(r.quorumMet).toBe(true);
    expect(r.winnerId).toBe("a");
    expect(r.isTie).toBe(false);
    expect(r.tallies[0].percent).toBe(0.6);
  });

  it("kosong -> tidak ada pemenang", () => {
    const r = computeResults({
      electionId: "e2",
      slug: "x",
      title: "x",
      status: "CLOSED",
      winnerRule: "PLURALITY",
      quorumPercent: null,
      eligibleCount: 5,
      published: false,
      candidates: [{ candidateId: "a", number: 1, name: "A", imageKey: null }],
      votesByCandidate: {},
    });
    expect(r.totalVotes).toBe(0);
    expect(r.winnerId).toBeNull();
  });
});

describe("formatMemberElectionDateTime", () => {
  it("format tanggal + jam dengan koma", () => {
    const date = new Date(2026, 11, 5, 14, 30);
    expect(formatMemberElectionDateTime(date)).toBe("5 Des 2026, 14:30");
  });

  it("menerima string tanggal", () => {
    const date = new Date(2026, 0, 9, 8, 5);
    expect(formatMemberElectionDateTime(date.toISOString())).toBe(
      "9 Jan 2026, 08:05",
    );
  });

  it("null bila kosong", () => {
    expect(formatMemberElectionDateTime(null)).toBeNull();
    expect(formatMemberElectionDateTime(undefined)).toBeNull();
    expect(formatMemberElectionDateTime("")).toBeNull();
  });
});

describe("formatVotePercent", () => {
  it("format satu desimal", () => {
    expect(formatVotePercent(0.456)).toBe("45.6%");
    expect(formatVotePercent(0)).toBe("0.0%");
    expect(formatVotePercent(1)).toBe("100.0%");
  });
});

describe("candidateAssetUrl", () => {
  it("kunci UploadThing menjadi URL publik", () => {
    expect(candidateAssetUrl("abc123.png")).toBe("https://utfs.io/f/abc123.png");
  });

  it("URL absolut dikembalikan apa adanya", () => {
    expect(candidateAssetUrl("https://example.com/foto.png")).toBe(
      "https://example.com/foto.png",
    );
  });
});

describe("formatSisaWaktu", () => {
  it("format hari/jam", () => {
    const now = new Date("2026-12-01T00:00:00Z");
    const target = new Date("2026-12-03T02:30:00Z");
    expect(formatSisaWaktu(target, now)).toBe("2 hari 2 jam");
  });
  it("sudah berakhir", () => {
    const now = new Date("2026-12-02T00:00:00Z");
    const target = new Date("2026-12-01T00:00:00Z");
    expect(formatSisaWaktu(target, now)).toBe("sudah berakhir");
  });
});
describe("candidateSectionTitle", () => {
  it("membedakan tipe KETUA dan PASANGAN", () => {
    expect(candidateSectionTitle("KETUA")).toBe("Calon ketua");
    expect(candidateSectionTitle("PASANGAN")).toBe("Pasangan calon");
    expect(candidateSectionTitle(null)).toBe("Calon ketua");
  });
});

describe("electionStageIndex", () => {
  it("mengikuti urutan tahap pemilihan", () => {
    expect(electionStageIndex("DRAFT")).toBe(0);
    expect(electionStageIndex("OPEN")).toBe(2);
    expect(electionStageIndex("ARCHIVED")).toBe(5);
    expect(electionStageIndex("UNKNOWN")).toBe(-1);
  });
});

describe("getScheduleReadiness", () => {
  it("semua syarat terpenuhi", () => {
    const items = getScheduleReadiness({
      candidateCount: 2,
      openAt: "2026-12-01T09:00:00Z",
      closeAt: "2026-12-02T09:00:00Z",
    });
    expect(items.every((i) => i.done)).toBe(true);
  });

  it("menandai syarat yang belum terpenuhi", () => {
    const items = getScheduleReadiness({
      candidateCount: 0,
      openAt: null,
      closeAt: "2026-12-02T09:00:00Z",
    });
    expect(items.map((i) => i.done)).toEqual([false, false, true]);
  });
});

describe("statusTransitionCopy", () => {
  it("transisi mengikuti alur status", () => {
    expect(statusTransitionCopy.DRAFT.to).toBe("SCHEDULED");
    expect(statusTransitionCopy.SCHEDULED.to).toBe("OPEN");
    expect(statusTransitionCopy.OPEN.to).toBe("CLOSED");
    expect(statusTransitionCopy.CLOSED.to).toBe("PUBLISHED");
    expect(statusTransitionCopy.PUBLISHED.to).toBe("ARCHIVED");
    expect(statusTransitionCopy.ARCHIVED).toBeUndefined();
  });
});

describe("formatElectionDate", () => {
  it("format tanggal saja dan '-' bila kosong", () => {
    expect(formatElectionDate(new Date(2026, 11, 5, 14, 30))).toBe("5 Des 2026");
    expect(formatElectionDate(null)).toBe("-");
  });
});

describe("resolveElectionAdminBasePath", () => {
  it("memakai area home saat halaman di bawah /home/kelola-pemilihan", () => {
    expect(resolveElectionAdminBasePath("/home/kelola-pemilihan")).toBe(
      "/home/kelola-pemilihan",
    );
    expect(
      resolveElectionAdminBasePath("/home/kelola-pemilihan/foo/pemilih"),
    ).toBe("/home/kelola-pemilihan");
  });

  it("default ke dashboard untuk halaman lain", () => {
    expect(resolveElectionAdminBasePath("/dashboard/pemilihan/foo")).toBe(
      "/dashboard/pemilihan",
    );
    expect(resolveElectionAdminBasePath(null)).toBe("/dashboard/pemilihan");
  });
});

describe("electionDay", () => {
  it("satu hari penuh menurut waktu Bartın berarti jamnya menyusul", () => {
    expect(electionDay("2027-01-27T21:00:00Z", "2027-01-28T20:59:00Z")).toEqual({
      date: "28 Januari 2027",
      short: "28 Jan",
      weekday: "Kamis",
      hours: null,
    });
  });

  it("menampilkan jam bila sudah diisi", () => {
    expect(electionDay("2027-01-28T06:00:00Z", "2027-01-28T14:30:00Z")?.hours).toBe("09.00 sampai 17.30");
  });

  it("null bila lebih dari satu hari atau jadwalnya belum lengkap", () => {
    expect(electionDay("2027-01-28T06:00:00Z", "2027-01-29T06:00:00Z")).toBeNull();
    expect(electionDay("2027-01-28T06:00:00Z", null)).toBeNull();
  });
});
