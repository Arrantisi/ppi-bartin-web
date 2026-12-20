import type {
  Candidate,
  Election,
  ElectionAuditLog,
  ElectionVoter,
  Vote,
  VoteReceipt,
} from "@/lib/generated/prisma/client";
import type { ElectionStatus, ElectionType } from "@/lib/generated/prisma/enums";
import type { TServerPrompt } from "@/types";

export type TElectionStatus = ElectionStatus;
export type TElectionType = ElectionType;

export type TElection = Omit<Election, "qrSecret">;
export type TCandidate = Candidate;
export type TVote = Vote;
export type TVoteReceipt = VoteReceipt;
export type TElectionVoter = ElectionVoter;
export type TElectionAuditLog = ElectionAuditLog;

export type TElectionWithCandidates = TElection & {
  candidates: Candidate[];
};

/** Shape dari `getElectionBySlug` (admin detail). */
export type TAdminElectionDetail = TElectionWithCandidates & {
  _count: { receipts: number; candidates: number };
};

export type TElectionListItem = Pick<
  Election,
  | "id"
  | "slug"
  | "title"
  | "description"
  | "period"
  | "type"
  | "status"
  | "openAt"
  | "closeAt"
  | "resultPublishedAt"
  | "resultVisibility"
  | "requireQrScan"
> & {
  _count?: { candidates: number; receipts: number };
};

export type TCandidateTally = {
  candidateId: string;
  number: number;
  name: string;
  imageKey: string | null;
  votes: number;
  percent: number;
};

export type TElectionResult = {
  electionId: string;
  slug: string;
  title: string;
  status: ElectionStatus;
  totalVotes: number;
  eligibleCount: number;
  turnout: number; // 0..1
  quorumPercent: number | null;
  quorumMet: boolean | null;
  winnerRule: string;
  tallies: TCandidateTally[];
  winnerId: string | null;
  isTie: boolean;
  published: boolean;
};

export type TElectionMyState = {
  eligible: boolean;
  voted: boolean;
  /** Status OPEN dan masih di dalam batas closeAt. */
  open: boolean;
  canVote: boolean;
  requireQrScan: boolean;
  reason?: string;
};

export type TElectionQrToken = {
  token: string;
  bucket: number;
  expiresAt: string;
  rotationSeconds: number;
};

export type TSyncVotersSheetResult = {
  sheetId: string;
  resolvedRange: string;
  totalSheetRows: number;
  matchedCount: number;
  addedCount: number;
  removedCount: number;
  matchedByNomorSiswa: number;
  matchedByName: number;
  duplicateCount: number;
  unmatchedRows: Array<{
    rowNumber: number;
    nomorSiswa?: string;
    name?: string;
  }>;
};

export type TCastVoteResult = { receiptId: string };

export type TServerPromptElection = TServerPrompt<TElection>;
export type TServerPromptCandidate = TServerPrompt<Candidate>;
export type TServerPromptVote = TServerPrompt<TCastVoteResult>;
export type TServerPromptResult = TServerPrompt<TElectionResult>;