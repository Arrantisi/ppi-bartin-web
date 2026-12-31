"use server";

import { cache } from "react";

import { prisma } from "@/lib/db";
import { isElectionEnabled } from "@/lib/env";
import {
  getCurrentUserRole,
  studentAccount,
} from "@/server/actions/account";
import { computeResults } from "@/utils/pemilihan-ketua";
import type { TElectionResult, TElectionMyState } from "@/types/pemilihan-ketua";

const ELIGIBLE_WHERE = {
  nomorSiswa: { not: null },
  emailVerified: true,
  banned: { not: true },
} as const;

const ELECTION_MANAGER_ROLES = new Set(["ADMIN", "KPU"]);

async function isElectionManager() {
  return ELECTION_MANAGER_ROLES.has(await getCurrentUserRole());
}

async function assertElectionManager() {
  if (!(await isElectionManager())) throw new Error("Forbidden");
}

/** Draft hanya untuk pengelola; bagi yang lain dianggap tidak ada. */
async function hideDraft<T extends { status: string }>(election: T | null) {
  if (election?.status === "DRAFT" && !(await isElectionManager())) return null;
  return election;
}

const _getElections = cache(async (includeDrafts: boolean) => {
  if (includeDrafts) await assertElectionManager();
  const where = includeDrafts ? {} : { status: { not: "DRAFT" as const } };
  return prisma.election.findMany({
    where,
    omit: { qrSecret: true },
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { candidates: true, receipts: true } },
    },
  });
});

export async function getElections(options?: { includeDrafts?: boolean }) {
  if (!isElectionEnabled) return [];
  return _getElections(options?.includeDrafts ?? false);
}

const _getElectionBySlug = cache(async (slug: string) => {
  if (!slug) return null;
  return prisma.election.findUnique({
    where: { slug },
    omit: { qrSecret: true },
    include: {
      candidates: { orderBy: [{ number: "asc" }, { order: "asc" }] },
      _count: { select: { receipts: true, candidates: true } },
    },
  });
});

export async function getElectionBySlug(slug: string) {
  if (!isElectionEnabled) return null;
  return hideDraft(await _getElectionBySlug(slug));
}

const _getElectionById = cache(async (id: string) => {
  if (!id) return null;
  return prisma.election.findUnique({
    where: { id },
    omit: { qrSecret: true },
    include: {
      candidates: { orderBy: [{ number: "asc" }, { order: "asc" }] },
      _count: { select: { receipts: true, candidates: true } },
    },
  });
});

export async function getElectionById(id: string) {
  if (!isElectionEnabled) return null;
  return hideDraft(await _getElectionById(id));
}

const _getCandidates = cache(async (electionId: string) => {
  if (!electionId) return [];
  const drafts = await isElectionManager();
  return prisma.candidate.findMany({
    where: { electionId, ...(drafts ? {} : { election: { status: { not: "DRAFT" as const } } }) },
    orderBy: [{ number: "asc" }, { order: "asc" }],
  });
});

export async function getCandidates(electionId: string) {
  if (!isElectionEnabled) return [];
  return _getCandidates(electionId);
}

const _getMyElectionState = cache(
  async (electionId: string): Promise<TElectionMyState> => {
    let session;
    try {
      session = await studentAccount();
    } catch {
      return {
        eligible: false,
        voted: false,
        open: false,
        canVote: false,
        requireQrScan: false,
        reason: "Harus login",
      };
    }
    const userId = session.user.id;

    const election = await prisma.election.findUnique({
      where: { id: electionId },
      select: {
        id: true,
        status: true,
        closeAt: true,
        voterScope: true,
        requireQrScan: true,
      },
    });
    if (!election) {
      return {
        eligible: false,
        voted: false,
        open: false,
        canVote: false,
        requireQrScan: false,
        reason: "Pemilihan tidak ditemukan",
      };
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        nomorSiswa: true,
        emailVerified: true,
        banned: true,
        banExpires: true,
        role: true,
        statusPelajar: true,
      },
    });

    const now = new Date();
    let eligible = false;
    if (user && user.nomorSiswa && user.emailVerified && !user.banned) {
      if (user.banExpires && user.banExpires > now) {
        eligible = false;
      } else if (election.voterScope === "PENGURUS") {
        eligible = user.role === "PENGURUS" || user.role === "ADMIN";
      } else if (election.voterScope === "CUSTOM") {
        const snap = await prisma.electionVoter.findUnique({
          where: { electionId_voterId: { electionId, voterId: userId } },
        });
        eligible = !!snap;
      } else {
        eligible = true;
      }
    }

    const receipt = await prisma.voteReceipt.findUnique({
      where: { electionId_voterId: { electionId, voterId: userId } },
    });
    const voted = !!receipt;

    // Status OPEN adalah sumber kebenaran bahwa voting sudah dibuka.
    // closeAt tetap menjadi batas akhir otomatis.
    const closePassed = !!election.closeAt && now > election.closeAt;
    const open = election.status === "OPEN" && !closePassed;

    const canVote = eligible && !voted && open;

    let reason: string | undefined;
    if (!eligible) reason = "Anda tidak termasuk daftar pemilih";
    else if (voted) reason = "Anda sudah memilih";
    else if (election.status === "SCHEDULED") reason = "Voting belum dibuka";
    else if (election.status === "OPEN" && closePassed) reason = "Waktu voting sudah berakhir";
    else if (election.status !== "OPEN") reason = "Voting sudah ditutup";

    return {
      eligible,
      voted,
      open,
      canVote,
      requireQrScan: election.requireQrScan,
      reason,
    };
  },
);

export async function getMyElectionState(
  electionId: string,
): Promise<TElectionMyState> {
  if (!isElectionEnabled) {
    return {
      eligible: false,
      voted: false,
      open: false,
      canVote: false,
      requireQrScan: false,
      reason: "Fitur pemilihan sedang dinonaktifkan",
    };
  }
  return _getMyElectionState(electionId);
}

const _getEligibleCount = cache(async (electionId: string): Promise<number> => {
  const election = await prisma.election.findUnique({
    where: { id: electionId },
    select: { voterScope: true },
  });
  if (!election) return 0;

  if (election.voterScope === "CUSTOM") {
    return prisma.electionVoter.count({ where: { electionId } });
  }
  if (election.voterScope === "PENGURUS") {
    return prisma.user.count({ where: { role: { in: ["PENGURUS", "ADMIN"] }, ...ELIGIBLE_WHERE } });
  }
  return prisma.user.count({ where: ELIGIBLE_WHERE });
});

export async function getEligibleCount(electionId: string): Promise<number> {
  if (!isElectionEnabled) return 0;
  return _getEligibleCount(electionId);
}

const _getResults = cache(async (electionId: string): Promise<TElectionResult | null> => {
  const election = await prisma.election.findUnique({
    where: { id: electionId },
    include: { candidates: { orderBy: [{ number: "asc" }, { order: "asc" }] } },
  });
  if (!election) return null;

  const votes = await prisma.vote.findMany({
    where: { electionId },
    select: { candidateId: true },
  });
  const votesByCandidate: Record<string, number> = {};
  for (const v of votes) {
    votesByCandidate[v.candidateId] = (votesByCandidate[v.candidateId] ?? 0) + 1;
  }

  const eligibleCount = await getEligibleCount(electionId);
  const isFinal =
    election.status === "CLOSED" ||
    election.status === "PUBLISHED" ||
    election.status === "ARCHIVED";
  const published =
    election.resultVisibility === "ADMIN_ONLY"
      ? false
      : election.status === "PUBLISHED" ||
        election.status === "ARCHIVED" ||
        (election.resultVisibility === "LIVE" &&
          (election.status === "OPEN" || isFinal)) ||
        (election.resultVisibility === "AFTER_CLOSE" && isFinal);

  return computeResults({
    electionId: election.id,
    slug: election.slug,
    title: election.title,
    status: election.status,
    winnerRule: election.winnerRule,
    quorumPercent: election.quorumPercent,
    eligibleCount,
    published,
    candidates: election.candidates.map((c) => ({
      candidateId: c.id,
      number: c.number,
      name: c.name,
      imageKey: c.imageKey,
    })),
    votesByCandidate,
  }) as TElectionResult;
});

/**
 * Hasil untuk anggota yang login. Selama belum boleh dilihat, angkanya tidak dikirim sama
 * sekali (`null`), karena fungsi ini bisa dipanggil langsung dari browser. Pengelola selalu dapat.
 */
export async function getResults(
  electionId: string,
): Promise<TElectionResult | null> {
  if (!isElectionEnabled) return null;
  try {
    await studentAccount();
  } catch {
    return null;
  }
  const results = await _getResults(electionId);
  if (!results?.published && !(await isElectionManager())) return null;
  return results;
}

const VOTER_SELECT = {
  id: true,
  name: true,
  username: true,
  email: true,
  nomorSiswa: true,
  statusPelajar: true,
  image: true,
} as const;

const PENGURUS_ROLES = ["PENGURUS", "ADMIN"] as const;

/**
 * Semua user yang bisa dipilih sebagai pemilih pada scope aktif.
 * Untuk CUSTOM, pool tetap berisi seluruh member aktif agar admin bisa
 * menambah/menghapus dari daftar kustom.
 */
const _getVoterPool = cache(async (electionId: string) => {
  await assertElectionManager();
  const election = await prisma.election.findUnique({
    where: { id: electionId },
    select: { voterScope: true },
  });
  if (!election) return [];

  const [users, snapshot, receipts] = await Promise.all([
    prisma.user.findMany({
      where:
        election.voterScope === "PENGURUS"
          ? { role: { in: [...PENGURUS_ROLES] }, ...ELIGIBLE_WHERE }
          : ELIGIBLE_WHERE,
      select: VOTER_SELECT,
      orderBy: { name: "asc" },
    }),
    prisma.electionVoter.findMany({
      where: { electionId },
      select: { voterId: true },
    }),
    prisma.voteReceipt.findMany({
      where: { electionId },
      select: { voterId: true },
    }),
  ]);

  const inSnapshot = new Set(snapshot.map((s) => s.voterId));
  const hasVoted = new Set(receipts.map((r) => r.voterId));

  return users.map((u) => ({
    ...u,
    inSnapshot: inSnapshot.has(u.id),
    hasVoted: hasVoted.has(u.id),
  }));
});

export async function getVoterPool(electionId: string) {
  if (!isElectionEnabled) return [];
  return _getVoterPool(electionId);
}

/** Isi daftar pemilih kustom (snapshot ElectionVoter). */
const _getElectionVoters = cache(async (electionId: string) => {
  await assertElectionManager();
  const [rows, receipts] = await Promise.all([
    prisma.electionVoter.findMany({
      where: { electionId },
      include: { voter: { select: VOTER_SELECT } },
      orderBy: { createdAt: "asc" },
    }),
    prisma.voteReceipt.findMany({
      where: { electionId },
      select: { voterId: true },
    }),
  ]);
  const hasVoted = new Set(receipts.map((r) => r.voterId));
  return rows.map((r) => ({
    ...r.voter,
    addedAt: r.createdAt,
    hasVoted: hasVoted.has(r.voterId),
  }));
});

export async function getElectionVoters(electionId: string) {
  if (!isElectionEnabled) return [];
  return _getElectionVoters(electionId);
}

const _getVotedVoters = cache(async (electionId: string) => {
  await assertElectionManager();
  const receipts = await prisma.voteReceipt.findMany({
    where: { electionId },
    include: {
      voter: {
        select: {
          id: true,
          name: true,
          username: true,
          email: true,
          nomorSiswa: true,
          statusPelajar: true,
          image: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
  return receipts.map((r) => ({ ...r.voter, votedAt: r.createdAt }));
});

export async function getVotedVoters(electionId: string) {
  if (!isElectionEnabled) return [];
  return _getVotedVoters(electionId);
}

const _getAuditLog = cache(async (electionId: string) => {
  await assertElectionManager();
  return prisma.electionAuditLog.findMany({
    where: { electionId },
    orderBy: { createdAt: "desc" },
    take: 100,
  });
});

export async function getAuditLog(electionId: string) {
  if (!isElectionEnabled) return [];
  return _getAuditLog(electionId);
}

