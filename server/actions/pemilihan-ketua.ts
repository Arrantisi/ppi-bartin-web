"use server";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/db";
import { Prisma } from "@/lib/generated/prisma/client";
import { studentAccount, getCurrentUserRole } from "@/server/actions/account";
import { isElectionEnabledForMembers } from "@/server/data/election-setting";
import { deleteUploadedFile } from "./delete-upload";
import { sendPushToAll } from "@/lib/push/server";
import { createSlug } from "@/utils/slug";
import { formatWibDateTime } from "@/utils/date-format";
import { electionDay } from "@/utils/pemilihan-ketua";
import {
  generateElectionQrSecret,
  signElectionQrToken,
  verifyElectionQrToken,
} from "@/lib/election-qr";
import { getSpreadsheetValues } from "@/lib/google-sheets";
import {
  extractSpreadsheetId,
  matchSheetVotersToUsers,
  parseElectionVoterSheet,
} from "@/utils/election-sheet-parser";

import {
  createElectionSchema,
  updateElectionSchema,
  candidateSchema,
  castVoteSchema,
  setElectionStatusSchema,
  setElectionEnabledSchema,
  addElectionVotersSchema,
  setElectionVoterScopeSchema,
  syncElectionVotersSheetSchema,
} from "@/schemas/pemilihan-ketua";
import type {
  TcreateElectionSchema,
  TcandidateInput,
  TcandidateSchema,
  TsyncElectionVotersSheetSchema,
} from "@/schemas/pemilihan-ketua";
import { isRichTextEmpty } from "@/utils/rich-text";
import { sanitizeRichText } from "@/utils/sanitize-rich-text";


import type { TServerPrompt } from "@/types";
import type {
  TCastVoteResult,
  TElectionQrToken,
  TSyncVotersSheetResult,
} from "@/types/pemilihan-ketua";

const UNAUTH = { success: false, error: "Unauthorized" } as const;
const ELECTION_DISABLED = {
  success: false,
  error: "Pemilihan sedang disembunyikan dari anggota",
} as const;

const ELECTION_MANAGER_ROLES = new Set(["ADMIN", "KPU"]);

const SCOPE_LABEL: Record<string, string> = {
  MEMBERS: "semua member aktif",
  PENGURUS: "pengurus",
  CUSTOM: "daftar kustom",
};

async function requireElectionManager() {
  const role = await getCurrentUserRole();
  if (!ELECTION_MANAGER_ROLES.has(role)) return null;
  let session = null;
  try {
    session = await studentAccount();
  } catch {
    return null;
  }
  return session;
}

/** Revalidasi halaman pengelolaan di area dashboard dan home. */
function revalidateElectionAdmin(slug?: string) {
  for (const base of ["/dashboard/pemilihan", "/home/kelola-pemilihan"]) {
    revalidatePath(base);
    if (!slug) continue;
    revalidatePath(`${base}/${slug}`);
    revalidatePath(`${base}/${slug}/edit`);
    revalidatePath(`${base}/${slug}/hasil`);
    revalidatePath(`${base}/${slug}/pemilih`);
    revalidatePath(`${base}/${slug}/qr`);
  }
}

async function audit(electionId: string, actorId: string | null, action: string, meta?: unknown) {
  try {
    await prisma.electionAuditLog.create({
      data: {
        electionId,
        actorId: actorId ?? undefined,
        action,
        meta: meta ? JSON.stringify(meta) : undefined,
      },
    });
  } catch (e) {
    console.error("audit error", e);
  }
}

function isEligibleUser(u: {
  nomorSiswa: string | null;
  emailVerified: boolean;
  banned: boolean | null;
  banExpires: Date | null;
  role: string;
}) {
  const now = new Date();
  if (!u.nomorSiswa || !u.emailVerified || u.banned) return false;
  if (u.banExpires && u.banExpires > now) return false;
  return true;
}

// ---------- Admin: Election ----------

export async function setElectionEnabled(
  input: { enabled: boolean },
): Promise<TServerPrompt<{ enabled: boolean }>> {
  try {
    const role = await getCurrentUserRole();
    if (role !== "ADMIN") {
      return { success: false, error: "Hanya admin yang dapat mengubah pengaturan ini" };
    }

    const parsed = setElectionEnabledSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: "Validasi gagal",
        fieldErrors: parsed.error.flatten().fieldErrors,
      };
    }

    const setting = await prisma.electionSetting.upsert({
      where: { id: 1 },
      create: { id: 1, enabled: parsed.data.enabled },
      update: { enabled: parsed.data.enabled },
      select: { enabled: true },
    });

    revalidatePath("/dashboard/settings");
    revalidatePath("/home");
    revalidatePath("/home/pemilihan", "layout");
    revalidatePath("/home/kelola-pemilihan", "layout");
    revalidatePath("/dashboard/pemilihan", "layout");

    return {
      success: true,
      data: { enabled: setting.enabled },
      message: setting.enabled
        ? "Pemilihan ditampilkan ke anggota"
        : "Pemilihan disembunyikan dari anggota",
    };
  } catch (e) {
    console.error("setElectionEnabled", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

export async function createElection(
  input: TcreateElectionSchema,
): Promise<TServerPrompt<{ id: string; slug: string }>> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const parsed = createElectionSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: "Validasi gagal",
        fieldErrors: parsed.error.flatten().fieldErrors,
      };
    }
    const data = parsed.data;

    let slug = data.slug?.trim();
    if (!slug) slug = createSlug(data.title);

    // pastikan slug unik; tambahkan suffix angka bila sudah dipakai
    const baseSlug = slug;
    let counter = 2;
    while (await prisma.election.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    // validate dates
    if (data.openAt && data.closeAt) {
      const o = new Date(data.openAt);
      const c = new Date(data.closeAt);
      if (!(o < c)) {
        return { success: false, error: "Batas buka harus sebelum batas tutup" };
      }
    }

    const election = await prisma.election.create({
      data: {
        title: data.title,
        slug,
        description: data.description,
        period: data.period,
        type: data.type,
        openAt: data.openAt ? new Date(data.openAt) : null,
        closeAt: data.closeAt ? new Date(data.closeAt) : null,
        voterScope: data.voterScope,
        winnerRule: data.winnerRule,
        quorumPercent: data.quorumPercent ?? null,
        resultVisibility: data.resultVisibility,
        requireQrScan: data.requireQrScan,
        qrSecret: data.requireQrScan ? generateElectionQrSecret() : null,
        createdById: session.user.id,
      },
    });

    await audit(election.id, session.user.id, "CREATE_ELECTION", { slug });

    revalidateElectionAdmin(election.slug);
    return { success: true, data: { id: election.id, slug: election.slug } };
  } catch (e) {
    console.error("createElection", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

export async function updateElection(
  id: string,
  input: Partial<TcreateElectionSchema> & { status?: string },
): Promise<TServerPrompt> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const parsed = updateElectionSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: "Validasi gagal",
        fieldErrors: parsed.error.flatten().fieldErrors,
      };
    }
    const data = parsed.data;

    const existing = await prisma.election.findUnique({ where: { id } });
    if (!existing) return { success: false, error: "Pemilihan tidak ditemukan" };

    if (data.openAt && data.closeAt) {
      const o = new Date(data.openAt);
      const c = new Date(data.closeAt);
      if (!(o < c)) {
        return { success: false, error: "Batas buka harus sebelum batas tutup" };
      }
    }

    const needsNewQrSecret =
      data.requireQrScan === true && !existing.qrSecret;

    await prisma.election.update({
      where: { id },
      data: {
        title: data.title,
        slug: data.slug,
        description: data.description,
        period: data.period,
        type: data.type,
        status: data.status as any,
        openAt: data.openAt === undefined ? undefined : data.openAt === null ? null : new Date(data.openAt),
        closeAt: data.closeAt === undefined ? undefined : data.closeAt === null ? null : new Date(data.closeAt),
        voterScope: data.voterScope,
        winnerRule: data.winnerRule,
        quorumPercent: data.quorumPercent === undefined ? undefined : data.quorumPercent,
        resultVisibility: data.resultVisibility,
        requireQrScan: data.requireQrScan,
        ...(needsNewQrSecret ? { qrSecret: generateElectionQrSecret() } : {}),
      },
    });

    await audit(id, session.user.id, "UPDATE_ELECTION", { fields: Object.keys(data) });

    revalidateElectionAdmin(existing.slug);
    return { success: true, data: undefined, message: "Pemilihan diperbarui" };
  } catch (e) {
    console.error("updateElection", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

export async function setElectionStatus(
  input: { electionId: string; to: string; closeAt?: string | null },
): Promise<TServerPrompt> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const parsed = setElectionStatusSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: "Validasi gagal", fieldErrors: parsed.error.flatten().fieldErrors };
    }
    const { electionId, to, closeAt: closeAtInput } = parsed.data;

    const election = await prisma.election.findUnique({
      where: { id: electionId },
      include: { _count: { select: { candidates: true } } },
    });
    if (!election) return { success: false, error: "Pemilihan tidak ditemukan" };

    const now = new Date();

    // status final tidak bisa diubah, kecuali menyalakan voting kembali dengan jadwal tutup baru
    if (election.status === "ARCHIVED" && to !== "OPEN") {
      return { success: false, error: "Pemilihan yang diarsipkan hanya bisa dibuka kembali untuk voting" };
    }
    if (election.status === "PUBLISHED" && to !== "ARCHIVED" && to !== "OPEN") {
      return { success: false, error: "Pemilihan dipublikasikan hanya bisa diarsipkan atau dibuka kembali" };
    }
    if (to === "DRAFT") {
      return { success: false, error: "Tidak bisa kembali ke status Draft" };
    }

    // validate transitions
    if (to === "SCHEDULED") {
      if (election.status !== "DRAFT") {
        return { success: false, error: "Hanya pemilihan Draft yang bisa dijadwalkan" };
      }
      if (election._count.candidates < 1) {
        return { success: false, error: "Minimal 1 calon sebelum dipublikasikan" };
      }
      if (!election.openAt || !election.closeAt) {
        return { success: false, error: "Jadwal buka & tutup wajib diisi" };
      }
      if (!(election.openAt < election.closeAt)) {
        return { success: false, error: "Batas buka harus sebelum batas tutup" };
      }
    }
    if (
      to === "OPEN" &&
      election.status !== "SCHEDULED" &&
      election.status !== "DRAFT" &&
      election.status !== "CLOSED" &&
      election.status !== "PUBLISHED" &&
      election.status !== "ARCHIVED"
    ) {
      return { success: false, error: "Transisi status tidak valid" };
    }
    if (to === "CLOSED" && election.status !== "OPEN") {
      return { success: false, error: "Hanya pemilihan OPEN yang bisa ditutup" };
    }
    if (to === "PUBLISHED" && election.status !== "CLOSED") {
      return { success: false, error: "Publikasikan hasil setelah pemilihan ditutup" };
    }

    let nextCloseAt: Date | null | undefined;
    if (to === "OPEN" && closeAtInput !== undefined) {
      if (!closeAtInput) {
        return { success: false, error: "Pilih tanggal & jam batas tutup voting" };
      }
      const parsedCloseAt = new Date(closeAtInput);
      if (Number.isNaN(parsedCloseAt.getTime())) {
        return { success: false, error: "Format tanggal tutup tidak valid" };
      }
      if (parsedCloseAt <= now) {
        return { success: false, error: "Batas tutup voting harus di masa depan" };
      }
      nextCloseAt = parsedCloseAt;
    }

    const isReopening =
      election.status === "CLOSED" ||
      election.status === "PUBLISHED" ||
      election.status === "ARCHIVED";
    const effectiveCloseAt = nextCloseAt ?? election.closeAt;
    if (to === "OPEN" && isReopening && !nextCloseAt) {
      return {
        success: false,
        error: "Perbarui batas tanggal tutup voting sebelum menyalakan voting kembali.",
      };
    }
    if (to === "OPEN" && effectiveCloseAt && effectiveCloseAt <= now) {
      return {
        success: false,
        error: "Jadwal tutup sudah lewat. Perbarui jadwal sebelum membuka voting.",
      };
    }

    const data: any = { status: to };
    // Buka voting berarti voting dimulai sekarang, bukan menunggu openAt lama.
    if (to === "OPEN") {
      data.openAt = now;
      data.closedAt = null;
      if (election.status === "PUBLISHED" || election.status === "ARCHIVED") {
        data.resultPublishedAt = null;
      }
      if (nextCloseAt) data.closeAt = nextCloseAt;
    }
    if (to === "CLOSED") data.closedAt = now;
    if (to === "PUBLISHED") data.resultPublishedAt = now;

    await prisma.election.update({ where: { id: electionId }, data });

    await audit(electionId, session.user.id, `SET_STATUS_${to}`, {
      from: election.status,
      ...(nextCloseAt ? { closeAt: nextCloseAt.toISOString() } : {}),
    });

    const notifyMembers = await isElectionEnabledForMembers();
    if (notifyMembers && to === "SCHEDULED" && election.openAt && election.closeAt) {
      try {
        const day = electionDay(election.openAt, election.closeAt);
        const schedule = day
          ? `hanya ${day.weekday}, ${day.date}, ${day.hours ? `pukul ${day.hours} waktu Bartın` : "jam menyusul"}`
          : `${formatWibDateTime(election.openAt)} WIB sampai ${formatWibDateTime(election.closeAt)} WIB`;
        await sendPushToAll({
          title: "Pemilihan Ketua PPI Bartin dijadwalkan",
          message: `Pemilihan "${election.title}" dijadwalkan ${schedule}.`,
          url: `/home/pemilihan/${election.slug}`,
        });
      } catch (e) {
        console.error("push scheduled", e);
      }
    }
    if (notifyMembers && to === "OPEN") {
      try {
        await sendPushToAll({
          title: "Pemilihan Ketua PPI Bartin dibuka",
          message: `Pemilihan "${election.title}" sudah dibuka. Yuk gunakan hak suaramu!`,
          url: `/home/pemilihan/${election.slug}`,
        });
      } catch (e) {
        console.error("push open", e);
      }
    }
    if (notifyMembers && to === "CLOSED") {
      try {
        await sendPushToAll({
          title: "Voting Pemilihan Ketua ditutup",
          message: `Voting "${election.title}" sudah ditutup. Hasil menunggu publikasi.`,
          url: `/home/pemilihan/${election.slug}`,
        });
      } catch (e) {
        console.error("push closed", e);
      }
    }
    if (notifyMembers && to === "PUBLISHED") {
      try {
        await sendPushToAll({
          title: "Hasil Pemilihan Ketua PPI Bartin",
          message: `Hasil "${election.title}" sudah dipublikasikan.`,
          url: `/home/pemilihan/${election.slug}/hasil`,
        });
      } catch (e) {
        console.error("push publish", e);
      }
    }

    revalidateElectionAdmin(election.slug);
    revalidatePath(`/home/pemilihan/${election.slug}`);
    return { success: true, data: undefined, message: `Status diubah ke ${to}` };
  } catch (e) {
    console.error("setElectionStatus", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

export async function deleteElection(id: string): Promise<TServerPrompt> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const election = await prisma.election.findUnique({
      where: { id },
      include: { _count: { select: { receipts: true, candidates: true } } },
    });
    if (!election) return { success: false, error: "Pemilihan tidak ditemukan" };
    if (election.status !== "DRAFT") {
      return { success: false, error: "Hanya pemilihan DRAFT yang bisa dihapus" };
    }
    if (election._count.receipts > 0) {
      return { success: false, error: "Pemilihan sudah memiliki suara, tidak bisa dihapus" };
    }

    await prisma.election.delete({ where: { id } });

    revalidateElectionAdmin();
    return { success: true, data: undefined, message: "Pemilihan dihapus" };
  } catch (e) {
    console.error("deleteElection", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

// ---------- Admin: Candidate ----------

/** Sanitasi field rich text; hasil kosong menjadi null. */
function cleanRichText(value: string | undefined): string | null {
  if (!value) return null;
  const safe = sanitizeRichText(value);
  return isRichTextEmpty(safe) ? null : safe;
}

/**
 * Normalisasi data calon untuk Prisma. Field opsional yang kosong menjadi
 * `null` (bukan undefined) supaya saat update nilainya benar-benar terhapus.
 */
function toCandidateData(d: TcandidateSchema) {
  return {
    number: d.number,
    name: d.name,
    imageKey: d.imageKey ?? null,
    wakilName: d.wakilName ?? null,
    wakilImageKey: d.wakilImageKey ?? null,
    vision: d.vision?.trim() || null,
    mission: cleanRichText(d.mission),
    program: cleanRichText(d.program),
    bio: cleanRichText(d.bio),
    proposalFileKey: d.proposalFileKey ?? null,
  };
}

export async function createCandidate(
  electionId: string,
  input: TcandidateInput,
): Promise<TServerPrompt> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const election = await prisma.election.findUnique({ where: { id: electionId } });
    if (!election) return { success: false, error: "Pemilihan tidak ditemukan" };
    if (election.status !== "DRAFT" && election.status !== "SCHEDULED") {
      return { success: false, error: "Calon hanya bisa ditambah saat DRAFT/SCHEDULED" };
    }

    const parsed = candidateSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: "Validasi gagal", fieldErrors: parsed.error.flatten().fieldErrors };
    }
    const d = parsed.data;

    const cand = await prisma.candidate.create({
      data: {
        electionId,
        ...toCandidateData(d),
      },
    });

    await audit(electionId, session.user.id, "ADD_CANDIDATE", { candidateId: cand.id, number: d.number });

    revalidateElectionAdmin(election.slug);
    revalidatePath(`/home/pemilihan/${election.slug}`);
    return { success: true, data: undefined, message: "Calon ditambahkan" };
  } catch (e: any) {
    if (e?.code === "P2002") {
      return { success: false, error: "Nomor urut sudah dipakai" };
    }
    console.error("createCandidate", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

export async function updateCandidate(
  id: string,
  input: TcandidateInput,
): Promise<TServerPrompt> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const cand = await prisma.candidate.findUnique({
      where: { id },
      include: { election: true },
    });
    if (!cand) return { success: false, error: "Calon tidak ditemukan" };
    if (cand.election.status === "ARCHIVED") {
      return { success: false, error: "Calon tidak bisa diubah saat pemilihan diarsipkan" };
    }

    const parsed = candidateSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: "Validasi gagal", fieldErrors: parsed.error.flatten().fieldErrors };
    }
    const d = parsed.data;

    // delete replaced uploads
    if (cand.imageKey && cand.imageKey !== d.imageKey) await deleteUploadedFile(cand.imageKey);
    if (cand.wakilImageKey && cand.wakilImageKey !== d.wakilImageKey) await deleteUploadedFile(cand.wakilImageKey);
    if (cand.proposalFileKey && cand.proposalFileKey !== d.proposalFileKey) await deleteUploadedFile(cand.proposalFileKey);

    await prisma.candidate.update({
      where: { id },
      data: toCandidateData(d),
    });

    await audit(cand.electionId, session.user.id, "UPDATE_CANDIDATE", { candidateId: id });

    revalidateElectionAdmin(cand.election.slug);
    revalidatePath(`/home/pemilihan/${cand.election.slug}`);
    return { success: true, data: undefined, message: "Calon diperbarui" };
  } catch (e: any) {
    if (e?.code === "P2002") {
      return { success: false, error: "Nomor urut sudah dipakai" };
    }
    console.error("updateCandidate", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

export async function deleteCandidate(id: string): Promise<TServerPrompt> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const cand = await prisma.candidate.findUnique({
      where: { id },
      include: { election: true, _count: { select: { votes: true } } },
    });
    if (!cand) return { success: false, error: "Calon tidak ditemukan" };
    if (cand.election.status !== "DRAFT" && cand.election.status !== "SCHEDULED") {
      return { success: false, error: "Calon hanya bisa dihapus saat DRAFT/SCHEDULED" };
    }
    if (cand._count.votes > 0) {
      return { success: false, error: "Calon sudah memiliki suara" };
    }

    await prisma.candidate.delete({ where: { id } });
    if (cand.imageKey) await deleteUploadedFile(cand.imageKey);
    if (cand.wakilImageKey) await deleteUploadedFile(cand.wakilImageKey);
    if (cand.proposalFileKey) await deleteUploadedFile(cand.proposalFileKey);

    await audit(cand.electionId, session.user.id, "DELETE_CANDIDATE", { candidateId: id });

    revalidateElectionAdmin(cand.election.slug);
    revalidatePath(`/home/pemilihan/${cand.election.slug}`);
    return { success: true, data: undefined, message: "Calon dihapus" };
  } catch (e) {
    console.error("deleteCandidate", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

// ---------- Admin: voters ----------

export async function setElectionVoterScope(input: {
  electionId: string;
  scope: "MEMBERS" | "PENGURUS" | "CUSTOM";
}): Promise<TServerPrompt> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const parsed = setElectionVoterScopeSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: "Validasi gagal",
        fieldErrors: parsed.error.flatten().fieldErrors,
      };
    }
    const { electionId, scope } = parsed.data;

    const election = await prisma.election.findUnique({ where: { id: electionId } });
    if (!election) return { success: false, error: "Pemilihan tidak ditemukan" };
    if (election.status !== "DRAFT" && election.status !== "SCHEDULED") {
      return {
        success: false,
        error: "Cakupan pemilih hanya bisa diubah saat status Draft atau Terjadwal",
      };
    }
    if (election.voterScope === scope) {
      return { success: true, data: undefined, message: "Cakupan tidak berubah" };
    }

    // Pindah ke CUSTOM tidak menyalin siapa pun secara otomatis: admin memilih
    // sendiri lewat tab "Tambah pemilih". Snapshot lama (jika ada) dibiarkan
    // supaya daftar kustom sebelumnya tidak hilang saat scope diubah bolak-balik.
    await prisma.election.update({
      where: { id: electionId },
      data: { voterScope: scope },
    });

    await audit(electionId, session.user.id, "SET_VOTER_SCOPE", { scope });

    revalidateElectionAdmin(election.slug);
    return {
      success: true,
      data: undefined,
      message: `Cakupan pemilih diubah ke ${SCOPE_LABEL[scope] ?? scope}`,
    };
  } catch (e) {
    console.error("setElectionVoterScope", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

export async function addElectionVoters(
  input: { electionId: string; voterIds: string[] },
): Promise<TServerPrompt<{ added: number }>> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const parsed = addElectionVotersSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: "Validasi gagal", fieldErrors: parsed.error.flatten().fieldErrors };
    }
    const { electionId, voterIds } = parsed.data;

    const election = await prisma.election.findUnique({ where: { id: electionId } });
    if (!election) return { success: false, error: "Pemilihan tidak ditemukan" };
    if (election.status !== "DRAFT" && election.status !== "SCHEDULED") {
      return { success: false, error: "Pemilih hanya bisa diubah saat status Draft atau Terjadwal" };
    }
    if (election.voterScope !== "CUSTOM") {
      return {
        success: false,
        error: "Ubah cakupan pemilih ke daftar kustom terlebih dahulu",
      };
    }

    const res = await prisma.electionVoter.createMany({
      data: voterIds.map((voterId) => ({ electionId, voterId })),
      skipDuplicates: true,
    });

    await audit(electionId, session.user.id, "ADD_VOTERS", { count: res.count });

    revalidateElectionAdmin(election.slug);
    return { success: true, data: { added: res.count }, message: `${res.count} pemilih ditambahkan` };
  } catch (e) {
    console.error("addElectionVoters", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

export async function removeElectionVoter(
  electionId: string,
  voterId: string,
): Promise<TServerPrompt> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const election = await prisma.election.findUnique({ where: { id: electionId } });
    if (!election) return { success: false, error: "Pemilihan tidak ditemukan" };
    if (election.status !== "DRAFT" && election.status !== "SCHEDULED") {
      return { success: false, error: "Pemilih hanya bisa diubah saat status Draft atau Terjadwal" };
    }
    if (election.voterScope !== "CUSTOM") {
      return {
        success: false,
        error: "Ubah cakupan pemilih ke daftar kustom terlebih dahulu",
      };
    }

    const deleted = await prisma.electionVoter.deleteMany({
      where: { electionId, voterId },
    });
    if (deleted.count === 0) {
      return { success: false, error: "Pemilih tidak ada di daftar kustom" };
    }

    await audit(electionId, session.user.id, "REMOVE_VOTER", { voterId });

    revalidateElectionAdmin(election.slug);
    return { success: true, data: undefined, message: "Pemilih dihapus" };
  } catch (e) {
    console.error("removeElectionVoter", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

export async function publishResults(id: string): Promise<TServerPrompt> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const election = await prisma.election.findUnique({ where: { id } });
    if (!election) return { success: false, error: "Pemilihan tidak ditemukan" };
    if (election.status !== "CLOSED") {
      return { success: false, error: "Publikasikan setelah pemilihan ditutup" };
    }

    await prisma.election.update({
      where: { id },
      data: { status: "PUBLISHED", resultPublishedAt: new Date() },
    });

    await audit(id, session.user.id, "PUBLISH_RESULTS", {});

    if (await isElectionEnabledForMembers()) {
      try {
        await sendPushToAll({
          title: "Hasil Pemilihan Ketua PPI Bartin",
          message: `Hasil "${election.title}" sudah dipublikasikan.`,
          url: `/home/pemilihan/${election.slug}/hasil`,
        });
      } catch (e) {
        console.error("push publish", e);
      }
    }

    revalidateElectionAdmin(election.slug);
    revalidatePath(`/home/pemilihan/${election.slug}/hasil`);
    return { success: true, data: undefined, message: "Hasil dipublikasikan" };
  } catch (e) {
    console.error("publishResults", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

// ---------- Admin: Sync Pemilih Google Sheet ----------

export async function syncVotersFromGoogleSheet(
  input: TsyncElectionVotersSheetSchema,
): Promise<TServerPrompt<TSyncVotersSheetResult>> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const parsed = syncElectionVotersSheetSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: "Validasi gagal",
        fieldErrors: parsed.error.flatten().fieldErrors,
      };
    }

    const { electionId, sheetUrlOrId, sheetRange, replaceExisting } =
      parsed.data;
    const spreadsheetId = extractSpreadsheetId(sheetUrlOrId);
    if (!spreadsheetId) {
      return {
        success: false,
        error:
          "URL atau ID Google Sheet tidak valid. Tempel tautan lengkap Google Sheets atau ID spreadsheet-nya.",
      };
    }

    const election = await prisma.election.findUnique({
      where: { id: electionId },
      select: { id: true, slug: true, status: true, voterScope: true },
    });
    if (!election) {
      return { success: false, error: "Pemilihan tidak ditemukan" };
    }
    if (
      election.status === "CLOSED" ||
      election.status === "PUBLISHED" ||
      election.status === "ARCHIVED"
    ) {
      return {
        success: false,
        error:
          "Daftar pemilih tidak dapat disinkronkan setelah pemilihan ditutup",
      };
    }
    if (election.status === "OPEN" && election.voterScope !== "CUSTOM") {
      return {
        success: false,
        error:
          "Pemilihan yang sedang dibuka dengan cakupan selain kustom tidak dapat disinkronkan dari Google Sheet",
      };
    }

    let values: unknown[][];
    let resolvedRange: string;
    try {
      const res = await getSpreadsheetValues(spreadsheetId, sheetRange);
      values = res.values;
      resolvedRange = res.resolvedRange;
    } catch (err: any) {
      console.error("syncVotersFromGoogleSheet:sheets", err);
      const rawMsg = String(err?.message ?? "");
      if (rawMsg.includes("Service Account")) {
        return { success: false, error: rawMsg };
      }
      if (rawMsg.includes("403") || rawMsg.toLowerCase().includes("permission")) {
        return {
          success: false,
          error:
            "Akses ditolak Google Sheets. Pastikan sheet sudah dibagikan (Viewer) ke email Service Account.",
        };
      }
      if (rawMsg.includes("404") || rawMsg.toLowerCase().includes("not found")) {
        return {
          success: false,
          error: "Google Sheet tidak ditemukan. Periksa kembali URL atau ID sheet.",
        };
      }
      return {
        success: false,
        error:
          "Gagal membaca Google Sheet. Pastikan URL/ID, nama tab/range, dan izin akses sudah benar.",
      };
    }

    const parsedSheet = parseElectionVoterSheet(values);
    if (
      parsedSheet.detectedColumns.nomorSiswaCol === null &&
      parsedSheet.detectedColumns.nameCol === null
    ) {
      return {
        success: false,
        error:
          "Kolom 'Nomor Siswa' atau 'Nama' tidak ditemukan di baris header Google Sheet.",
      };
    }

    const now = new Date();
    const eligibleUsers = await prisma.user.findMany({
      where: {
        nomorSiswa: { not: null },
        emailVerified: true,
        banned: { not: true },
        OR: [{ banExpires: null }, { banExpires: { lte: now } }],
      },
      select: { id: true, nomorSiswa: true, name: true },
    });

    const match = matchSheetVotersToUsers(parsedSheet.rows, eligibleUsers);

    const txResult = await prisma.$transaction(async (tx) => {
      await tx.election.update({
        where: { id: electionId },
        data: {
          voterScope: "CUSTOM",
          voterSheetId: spreadsheetId,
          voterSheetRange: sheetRange ?? null,
        },
      });

      let removedCount = 0;
      if (replaceExisting) {
        const votedReceipts = await tx.voteReceipt.findMany({
          where: { electionId },
          select: { voterId: true },
        });
        const keepIds = Array.from(
          new Set([
            ...match.matchedUserIds,
            ...votedReceipts.map((r) => r.voterId),
          ]),
        );
        const del = await tx.electionVoter.deleteMany({
          where: {
            electionId,
            ...(keepIds.length > 0 ? { voterId: { notIn: keepIds } } : {}),
          },
        });
        removedCount = del.count;
      }

      let addedCount = 0;
      if (match.matchedUserIds.length > 0) {
        const created = await tx.electionVoter.createMany({
          data: match.matchedUserIds.map((voterId) => ({
            electionId,
            voterId,
          })),
          skipDuplicates: true,
        });
        addedCount = created.count;
      }

      return { addedCount, removedCount };
    });

    await audit(electionId, session.user.id, "SYNC_VOTERS_SHEET", {
      sheetId: spreadsheetId,
      resolvedRange,
      totalSheetRows: match.totalSheetRows,
      matchedCount: match.matchedUserIds.length,
      addedCount: txResult.addedCount,
      removedCount: txResult.removedCount,
      unmatchedCount: match.unmatchedRows.length,
      replaceExisting,
    });

    revalidateElectionAdmin(election.slug);
    revalidatePath(`/home/pemilihan/${election.slug}`);

    return {
      success: true,
      data: {
        sheetId: spreadsheetId,
        resolvedRange,
        totalSheetRows: match.totalSheetRows,
        matchedCount: match.matchedUserIds.length,
        addedCount: txResult.addedCount,
        removedCount: txResult.removedCount,
        matchedByNomorSiswa: match.matchedByNomorSiswa,
        matchedByName: match.matchedByName,
        duplicateCount: match.duplicateCount,
        unmatchedRows: match.unmatchedRows,
      },
      message: `Sinkronisasi selesai: ${match.matchedUserIds.length} pemilih cocok (${txResult.addedCount} baru ditambahkan)`,
    };
  } catch (e) {
    console.error("syncVotersFromGoogleSheet", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

// ---------- Admin: QR Dinamis Panggung ----------

export async function getElectionQrToken(
  electionId: string,
): Promise<TServerPrompt<TElectionQrToken>> {
  try {
    const session = await requireElectionManager();
    if (!session) return UNAUTH;

    const election = await prisma.election.findUnique({
      where: { id: electionId },
      select: { id: true, qrSecret: true },
    });
    if (!election) {
      return { success: false, error: "Pemilihan tidak ditemukan" };
    }

    let secret = election.qrSecret;
    if (!secret) {
      secret = generateElectionQrSecret();
      await prisma.election.update({
        where: { id: election.id },
        data: { qrSecret: secret },
      });
    }

    const payload = signElectionQrToken(election.id, secret);
    return { success: true, data: payload };
  } catch (e) {
    console.error("getElectionQrToken", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

// ---------- Voter ----------

export async function castVote(
  input: { electionId: string; candidateId: string; qrToken?: string },
): Promise<TServerPrompt<TCastVoteResult>> {
  if (!(await isElectionEnabledForMembers())) return ELECTION_DISABLED;
  let session;
  try {
    session = await studentAccount();
  } catch {
    return { success: false, error: "Unauthorized" };
  }

  const parsed = castVoteSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: "Validasi gagal",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }
  const { electionId, candidateId, qrToken } = parsed.data;

  try {
    const result = await prisma.$transaction(async (tx) => {
      const election = await tx.election.findUnique({
        where: { id: electionId },
        select: {
          id: true,
          slug: true,
          status: true,
          closeAt: true,
          voterScope: true,
          requireQrScan: true,
          qrSecret: true,
        },
      });
      if (!election) throw new Error("ELECTION_NOT_FOUND");
      const now = new Date();
      if (election.status !== "OPEN") throw new Error("NOT_OPEN");
      if (election.closeAt && now > election.closeAt) throw new Error("CLOSED");

      if (election.requireQrScan) {
        if (!qrToken) throw new Error("QR_REQUIRED");
        if (!election.qrSecret) throw new Error("QR_NOT_READY");
        const check = verifyElectionQrToken({
          token: qrToken,
          electionId,
          secret: election.qrSecret,
          nowMs: now.getTime(),
        });
        if (!check.valid) {
          if (check.reason === "EXPIRED") throw new Error("QR_EXPIRED");
          throw new Error("QR_INVALID");
        }
      }

      const candidate = await tx.candidate.findUnique({
        where: { id: candidateId },
        select: { id: true, electionId: true },
      });
      if (!candidate || candidate.electionId !== electionId) throw new Error("INVALID_CANDIDATE");

      const user = await tx.user.findUnique({
        where: { id: session.user.id },
        select: {
          nomorSiswa: true,
          emailVerified: true,
          banned: true,
          banExpires: true,
          role: true,
        },
      });
      if (!user || !isEligibleUser(user)) throw new Error("NOT_ELIGIBLE");

      if (election.voterScope === "CUSTOM") {
        const snap = await tx.electionVoter.findUnique({
          where: { electionId_voterId: { electionId, voterId: session.user.id } },
        });
        if (!snap) throw new Error("NOT_ELIGIBLE");
      } else if (election.voterScope === "PENGURUS") {
        if (user.role !== "PENGURUS" && user.role !== "ADMIN") throw new Error("NOT_ELIGIBLE");
      }

      const existing = await tx.voteReceipt.findUnique({
        where: { electionId_voterId: { electionId, voterId: session.user.id } },
      });
      if (existing) throw new Error("ALREADY_VOTED");

      const receipt = await tx.voteReceipt.create({
        data: { electionId, voterId: session.user.id },
      });
      await tx.vote.create({
        // Waktunya sengaja disamakan untuk semua suara: waktu asli bisa dicocokkan dengan
        // tanda terima, sehingga pilihan tiap orang ketahuan.
        data: { electionId, candidateId, createdAt: new Date(0) },
      });

      return { receiptId: receipt.id, slug: election.slug };
    });

    // revalidate (no voter->candidate logging)
    try {
      revalidatePath(`/home/pemilihan/${result.slug}`);
      revalidatePath(`/home/pemilihan/${result.slug}/hasil`);
    } catch {}

    return { success: true, data: { receiptId: result.receiptId }, message: "Suara Anda tercatat" };
  } catch (e: any) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return { success: false, error: "Anda sudah memilih" };
    }
    const msg = String(e?.message ?? "");
    if (msg === "ELECTION_NOT_FOUND") return { success: false, error: "Pemilihan tidak ditemukan" };
    if (msg === "NOT_OPEN") return { success: false, error: "Pemilihan belum dibuka / sudah ditutup" };
    if (msg === "CLOSED") return { success: false, error: "Pemilihan sudah ditutup" };
    if (msg === "INVALID_CANDIDATE") return { success: false, error: "Calon tidak valid" };
    if (msg === "NOT_ELIGIBLE") return { success: false, error: "Anda tidak termasuk daftar pemilih" };
    if (msg === "ALREADY_VOTED") return { success: false, error: "Anda sudah memilih" };
    if (msg === "QR_REQUIRED") return { success: false, error: "Silakan scan QR pemilu di panggung terlebih dahulu" };
    if (msg === "QR_NOT_READY") return { success: false, error: "QR pemilu belum siap. Hubungi panitia KPU" };
    if (msg === "QR_EXPIRED") return { success: false, error: "QR sudah kedaluwarsa, silakan scan ulang QR di panggung" };
    if (msg === "QR_INVALID") return { success: false, error: "QR tidak valid untuk pemilihan ini" };
    console.error("castVote", e);
    return { success: false, error: "Terjadi kesalahan server" };
  }
}

export async function getMyVoteStatus(electionId: string): Promise<TServerPrompt<{ voted: boolean }>> {
  if (!(await isElectionEnabledForMembers())) return ELECTION_DISABLED;
  try {
    const session = await studentAccount();
    const receipt = await prisma.voteReceipt.findUnique({
      where: { electionId_voterId: { electionId, voterId: session.user.id } },
    });
    return { success: true, data: { voted: !!receipt } };
  } catch {
    return { success: false, error: "Unauthorized" };
  }
}