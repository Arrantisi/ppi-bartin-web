// Pure utility functions for pemilihan-ketua. No side effects / no React.
// Unit tests: __tests__/pemilihan-ketua.test.ts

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