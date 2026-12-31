import "server-only";

import { cache } from "react";

import { prisma } from "@/lib/db";
import { getCurrentUserRole } from "@/server/actions/account";

const ELECTION_MANAGER_ROLES = new Set(["ADMIN", "KPU"]);

/** Pengaturan singleton modul pemilihan; default nonaktif bila baris belum ada. */
export const getElectionSetting = cache(async () => {
  try {
    const row = await prisma.electionSetting.findUnique({
      where: { id: 1 },
      select: { enabled: true, updatedAt: true },
    });
    return {
      enabled: row?.enabled ?? false,
      updatedAt: row?.updatedAt ?? null,
    };
  } catch (e) {
    // Tabel baru ada setelah migration; sebelum itu modul dianggap nonaktif.
    if ((e as { code?: string })?.code === "P2021") {
      return { enabled: false, updatedAt: null };
    }
    throw e;
  }
});

/** Apakah modul pemilihan sedang ditampilkan ke anggota. */
export const isElectionEnabledForMembers = cache(async () => {
  return (await getElectionSetting()).enabled;
});

export const canCurrentUserManageElection = cache(async () => {
  return ELECTION_MANAGER_ROLES.has(await getCurrentUserRole());
});

/** Anggota hanya bisa melihat saat toggle ON; ADMIN/KPU selalu bisa. */
export const isElectionVisibleToCurrentUser = cache(async () => {
  return (
    (await isElectionEnabledForMembers()) ||
    (await canCurrentUserManageElection())
  );
});
