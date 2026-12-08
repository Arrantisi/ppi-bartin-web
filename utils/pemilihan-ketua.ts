// Pure utility functions for pemilihan-ketua. No side effects / no React.
// Unit tests: __tests__/pemilihan-ketua.test.ts

import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

// ---------- Route base (admin) ----------

export const ELECTION_ADMIN_BASE_PATH = {
  dashboard: "/dashboard/pemilihan",
  home: "/home/kelola-pemilihan",
} as const;

/**
 * Base route area admin mengikuti halaman yang sedang dibuka, supaya link
 * internal tetap di area yang sama. Default ke dashboard.
 */
export function resolveElectionAdminBasePath(
  pathname: string | null | undefined,
): string {
  if (pathname?.startsWith(ELECTION_ADMIN_BASE_PATH.home)) {
    return ELECTION_ADMIN_BASE_PATH.home;
  }
  return ELECTION_ADMIN_BASE_PATH.dashboard;
}

// ---------- Label & style maps (admin) ----------

export const electionStatusLabel: Record<string, string> = {
  DRAFT: "Draft",
  SCHEDULED: "Terjadwal",
  OPEN: "Dibuka",
  CLOSED: "Ditutup",
  PUBLISHED: "Dipublikasikan",
  ARCHIVED: "Arsip",
};

export const electionStatusClass: Record<string, string> = {
  DRAFT: "border-warning/40 text-warning",
  SCHEDULED: "border-info/40 text-info",
  OPEN: "border-success/40 text-success",
  CLOSED: "border-border text-text-secondary",
  PUBLISHED: "border-info/40 text-info",
  ARCHIVED: "border-border text-text-disabled",
};

/** Label status versi halaman member; PUBLISHED disebut "Hasil tersedia". */
export const memberElectionStatusLabel: Record<string, string> = {
  ...electionStatusLabel,
  PUBLISHED: "Hasil tersedia",
};

export const voterScopeLabel: Record<string, string> = {
  MEMBERS: "Semua member aktif",
  PENGURUS: "Pengurus & admin",
  CUSTOM: "Daftar pemilih kustom",
};

export const winnerRuleLabel: Record<string, string> = {
  PLURALITY: "Suara terbanyak (plurality)",
  ABSOLUTE_MAJORITY: "Mayoritas absolut (>50%)",
};

/** Label aturan menang versi ringkas untuk kartu daftar admin. */
export const winnerRuleShortLabel: Record<string, string> = {
  PLURALITY: "Plurality",
  ABSOLUTE_MAJORITY: "Mayoritas >50%",
};

export const resultVisibilityLabel: Record<string, string> = {
  AFTER_CLOSE: "Setelah voting ditutup",
  ADMIN_ONLY: "Hanya admin",
  LIVE: "Live selama voting",
};

export const auditActionLabel: Record<string, string> = {
  CREATE_ELECTION: "Pemilihan dibuat",
  UPDATE_ELECTION: "Pemilihan diperbarui",
  SET_STATUS_SCHEDULED: "Status → terjadwal",
  SET_STATUS_OPEN: "Voting dibuka",
  SET_STATUS_CLOSED: "Voting ditutup",
  SET_STATUS_PUBLISHED: "Hasil dipublikasikan",
  ADD_CANDIDATE: "Calon ditambahkan",
  UPDATE_CANDIDATE: "Calon diperbarui",
  DELETE_CANDIDATE: "Calon dihapus",
  ADD_VOTERS: "Pemilih ditambahkan",
  REMOVE_VOTER: "Pemilih dihapus",
  PUBLISH_RESULTS: "Hasil dipublikasikan",
  RESET_VOTER_VOTE: "Hak pilih dibuka kembali",
};

/** Format tanggal + jam pemilihan, contoh: "5 Des 2026 · 14:30". */
export function formatElectionDateTime(date?: Date | string | null): string {
  return date
    ? format(new Date(date), "d MMM yyyy · HH:mm", { locale: idLocale })
    : "-";
}

/** Format tanggal + jam halaman member, contoh: "5 Des 2026, 14:30". Null bila kosong. */
export function formatMemberElectionDateTime(
  date?: Date | string | null,
): string | null {
  return date
    ? format(new Date(date), "d MMM yyyy, HH:mm", { locale: idLocale })
    : null;
}

/** Persentase satu desimal dari rasio 0..1, contoh: 0.456 → "45.6%". */
export function formatVotePercent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

/** URL publik file UploadThing untuk aset calon (foto/proposal). */
export function candidateAssetUrl(key: string): string {
  return key.startsWith("http") ? key : `https://utfs.io/f/${key}`;
}

export type TTallyCandidateInput = {
  candidateId: string;
  number: number;
  name: string;
  imageKey: string | null;
};

export type TComputeResultsInput = {
  electionId: string;
  slug: string;
  title: string;
  status: string;
  winnerRule: string;
  quorumPercent: number | null;
  eligibleCount: number;
  published: boolean;
  candidates: TTallyCandidateInput[];
  votesByCandidate: Record<string, number>;
};

export type TTally = {
  candidateId: string;
  number: number;
  name: string;
  imageKey: string | null;
  votes: number;
  percent: number;
};

export type TComputeResultsOutput = {
  electionId: string;
  slug: string;
  title: string;
  status: string;
  totalVotes: number;
  eligibleCount: number;
  turnout: number;
  quorumPercent: number | null;
  quorumMet: boolean | null;
  winnerRule: string;
  tallies: TTally[];
  winnerId: string | null;
  isTie: boolean;
  published: boolean;
};

export function isVotingOpen(
  election: { status: string; openAt?: Date | string | null; closeAt: Date | string | null },
  now: Date = new Date(),
): boolean {
  // Status OPEN berarti admin sudah membuka voting. openAt hanya catatan
  // jadwal dan tidak lagi menahan voting. closeAt tetap menjadi batas akhir.
  if (election.status !== "OPEN") return false;
  const close = election.closeAt ? new Date(election.closeAt) : null;
  if (close && now > close) return false;
  return true;
}

export function calcTurnout(votes: number, eligible: number): number {
  if (!eligible || eligible <= 0) return 0;
  const r = votes / eligible;
  if (!isFinite(r)) return 0;
  return Math.max(0, Math.min(1, r));
}

export function tallyWinner(
  tallies: TTally[],
  winnerRule: string,
): { winnerId: string | null; isTie: boolean } {
  if (tallies.length === 0) return { winnerId: null, isTie: true };
  const sorted = [...tallies].sort((a, b) => b.votes - a.votes);
  const top = sorted[0];
  const second = sorted[1];
  const tieTop =
    !!second && second.votes === top.votes && top.votes > 0;
  if (tieTop) return { winnerId: null, isTie: true };
  if (top.votes === 0) return { winnerId: null, isTie: tallies.length > 1 };

  if (winnerRule === "ABSOLUTE_MAJORITY") {
    const total = tallies.reduce((s, t) => s + t.votes, 0);
    if (total > 0 && top.votes / total > 0.5) {
      return { winnerId: top.candidateId, isTie: false };
    }
    return { winnerId: null, isTie: false };
  }
  // PLURALITY
  return { winnerId: top.candidateId, isTie: false };
}

export function computeResults(input: TComputeResultsInput): TComputeResultsOutput {
  const totalVotes = input.candidates.reduce(
    (s, c) => s + (input.votesByCandidate[c.candidateId] ?? 0),
    0,
  );
  const tallies: TTally[] = input.candidates.map((c) => {
    const v = input.votesByCandidate[c.candidateId] ?? 0;
    return {
      candidateId: c.candidateId,
      number: c.number,
      name: c.name,
      imageKey: c.imageKey,
      votes: v,
      percent: totalVotes > 0 ? v / totalVotes : 0,
    };
  });
  const { winnerId, isTie } = tallyWinner(tallies, input.winnerRule);
  const turnout = calcTurnout(totalVotes, input.eligibleCount);
  let quorumMet: boolean | null = null;
  if (input.quorumPercent !== null && input.quorumPercent !== undefined) {
    quorumMet = turnout * 100 >= input.quorumPercent;
  }
  return {
    electionId: input.electionId,
    slug: input.slug,
    title: input.title,
    status: input.status,
    totalVotes,
    eligibleCount: input.eligibleCount,
    turnout,
    quorumPercent: input.quorumPercent,
    quorumMet,
    winnerRule: input.winnerRule,
    tallies,
    winnerId,
    isTie,
    published: input.published,
  };
}

export function formatSisaWaktu(target: Date | string | null, now: Date = new Date()): string {
  if (!target) return "-";
  const t = new Date(target).getTime();
  const diff = t - now.getTime();
  if (diff <= 0) return "sudah berakhir";
  const sec = Math.floor(diff / 1000);
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (d > 0) return `${d} hari ${h} jam`;
  if (h > 0) return `${h} jam ${m} menit`;
  return `${m} menit`;
}