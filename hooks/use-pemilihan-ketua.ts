"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { toast } from "sonner";

import type { TcandidateInput } from "@/schemas/pemilihan-ketua";
import { isElectionEnabled } from "@/lib/env";
import { resolveElectionAdminBasePath } from "@/utils/pemilihan-ketua";

import {
  getElections,
  getElectionBySlug,
  getElectionById,
  getCandidates,
  getMyElectionState,
  getResults,
  getVoterPool,
  getElectionVoters,
  getVotedVoters,
  getAuditLog,
} from "@/server/data/pemilihan-ketua";

import {
  createElection,
  updateElection,
  setElectionStatus,
  deleteElection,
  createCandidate,
  updateCandidate,
  deleteCandidate,
  setElectionVoterScope,
  addElectionVoters,
  removeElectionVoter,
  syncVotersFromGoogleSheet,
  publishResults,
  resetVoterVote,
  getElectionQrToken,
  castVote,
  getMyVoteStatus,
} from "@/server/actions/pemilihan-ketua";

/** Base path area admin pemilihan sesuai route aktif. */
export const useElectionAdminBasePath = () =>
  resolveElectionAdminBasePath(usePathname());

export const useElections = (options?: { includeDrafts?: boolean }) =>
  useQuery({
    queryKey: ["pemilihan-elections", options?.includeDrafts ?? false],
    queryFn: () => getElections({ includeDrafts: options?.includeDrafts }),
    enabled: isElectionEnabled,
  });

export const useElectionBySlug = (slug: string) =>
  useQuery({
    queryKey: ["pemilihan-election", slug],
    queryFn: () => getElectionBySlug(slug),
    enabled: isElectionEnabled && !!slug && slug !== "undefined",
  });

export const useElectionById = (id: string) =>
  useQuery({
    queryKey: ["pemilihan-election-id", id],
    queryFn: () => getElectionById(id),
    enabled: isElectionEnabled && !!id && id !== "undefined",
  });

export const useCandidates = (electionId: string) =>
  useQuery({
    queryKey: ["pemilihan-candidates", electionId],
    queryFn: () => getCandidates(electionId),
    enabled: isElectionEnabled && !!electionId,
  });

export const useMyElectionState = (electionId: string) =>
  useQuery({
    queryKey: ["pemilihan-my-state", electionId],
    queryFn: () => getMyElectionState(electionId),
    enabled: isElectionEnabled && !!electionId,
  });

export const useElectionResults = (electionId: string) =>
  useQuery({
    queryKey: ["pemilihan-results", electionId],
    queryFn: () => getResults(electionId),
    enabled: isElectionEnabled && !!electionId,
  });

export const useVoterPool = (electionId: string) =>
  useQuery({
    queryKey: ["pemilihan-voter-pool", electionId],
    queryFn: () => getVoterPool(electionId),
    enabled: isElectionEnabled && !!electionId,
  });

export const useElectionVoters = (electionId: string) =>
  useQuery({
    queryKey: ["pemilihan-election-voters", electionId],
    queryFn: () => getElectionVoters(electionId),
    enabled: isElectionEnabled && !!electionId,
  });

export const useVotedVoters = (electionId: string) =>
  useQuery({
    queryKey: ["pemilihan-voted", electionId],
    queryFn: () => getVotedVoters(electionId),
    enabled: isElectionEnabled && !!electionId,
  });

export const useAuditLog = (electionId: string) =>
  useQuery({
    queryKey: ["pemilihan-audit", electionId],
    queryFn: () => getAuditLog(electionId),
    enabled: isElectionEnabled && !!electionId,
  });

export const useElectionQrToken = (electionId: string, enabled = true) =>
  useQuery({
    queryKey: ["pemilihan-qr-token", electionId],
    queryFn: () => getElectionQrToken(electionId),
    enabled: isElectionEnabled && !!electionId && enabled,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });

function useAdminAction<TInput>(
  mutationFn: (input: TInput) => Promise<any>,
  fallback: string,
  invalidateKeys: string[][] = [],
) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: (result: any) => {
      if (result?.success) {
        toast.success(result.message ?? fallback);
        for (const key of invalidateKeys) {
          void qc.invalidateQueries({ queryKey: key });
        }
        return;
      }
      const first = Object.values(result?.fieldErrors ?? {}).flat()[0] as string | undefined;
      toast.error(first ? `${result?.error}: ${first}` : (result?.error ?? "Gagal"));
    },
    onError: () => toast.error("Terjadi kesalahan server"),
  });
}

export const useCreateElection = () =>
  useAdminAction(createElection, "Pemilihan dibuat", [["pemilihan-elections"]]);

export const useUpdateElection = () =>
  useAdminAction(
    (vars: { id: string; input: any }) => updateElection(vars.id, vars.input),
    "Pemilihan diperbarui",
    [["pemilihan-elections"]],
  );

export const useSetElectionStatus = () =>
  useAdminAction(setElectionStatus, "Status diubah", [
    ["pemilihan-elections"],
    ["pemilihan-election"],
    ["pemilihan-results"],
  ]);

export const useDeleteElection = () =>
  useAdminAction(deleteElection, "Pemilihan dihapus", [["pemilihan-elections"]]);

export const useCreateCandidate = () =>
  useAdminAction(
    (vars: { electionId: string; input: TcandidateInput }) => createCandidate(vars.electionId, vars.input),
    "Calon ditambahkan",
    [["pemilihan-candidates"], ["pemilihan-election"]],
  );

export const useUpdateCandidate = () =>
  useAdminAction(
    (vars: { id: string; input: TcandidateInput }) => updateCandidate(vars.id, vars.input),
    "Calon diperbarui",
    [["pemilihan-candidates"], ["pemilihan-election"]],
  );

export const useDeleteCandidate = () =>
  useAdminAction(deleteCandidate, "Calon dihapus", [["pemilihan-candidates"], ["pemilihan-election"]]);

export const useSetElectionVoterScope = () =>
  useAdminAction(setElectionVoterScope, "Cakupan pemilih diubah", [
    ["pemilihan-voter-pool"],
    ["pemilihan-election-voters"],
    ["pemilihan-voted"],
    ["pemilihan-election"],
  ]);

export const useAddElectionVoters = () =>
  useAdminAction(addElectionVoters, "Pemilih ditambahkan", [
    ["pemilihan-voter-pool"],
    ["pemilihan-election-voters"],
    ["pemilihan-voted"],
    ["pemilihan-election"],
  ]);

export const useSyncVotersFromGoogleSheet = () =>
  useAdminAction(syncVotersFromGoogleSheet, "Daftar pemilih disinkronkan", [
    ["pemilihan-voter-pool"],
    ["pemilihan-election-voters"],
    ["pemilihan-voted"],
    ["pemilihan-election"],
  ]);

export const useRemoveElectionVoter = () =>
  useAdminAction(
    (vars: { electionId: string; voterId: string }) => removeElectionVoter(vars.electionId, vars.voterId),
    "Pemilih dihapus",
    [
      ["pemilihan-voter-pool"],
      ["pemilihan-election-voters"],
      ["pemilihan-voted"],
      ["pemilihan-election"],
    ],
  );

export const usePublishResults = () =>
  useAdminAction(publishResults, "Hasil dipublikasikan", [["pemilihan-results"], ["pemilihan-election"], ["pemilihan-elections"]]);

export const useResetVoterVote = () =>
  useAdminAction(
    (vars: { electionId: string; voterId: string }) => resetVoterVote(vars.electionId, vars.voterId),
    "Hak pilih dibuka",
    [
      ["pemilihan-voted"],
      ["pemilihan-voter-pool"],
      ["pemilihan-election-voters"],
      ["pemilihan-results"],
      ["pemilihan-election"],
    ],
  );

export const useCastVote = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: castVote,
    onSuccess: (result: any) => {
      if (result?.success) {
        toast.success(result.message ?? "Suara tercatat");
        void qc.invalidateQueries({ queryKey: ["pemilihan-my-state"] });
        void qc.invalidateQueries({ queryKey: ["pemilihan-results"] });
        return;
      }
      const first = Object.values(result?.fieldErrors ?? {}).flat()[0] as string | undefined;
      toast.error(first ? `${result?.error}: ${first}` : (result?.error ?? "Gagal"));
    },
    onError: () => toast.error("Terjadi kesalahan server"),
  });
};

export const useMyVoteStatus = (electionId: string) =>
  useQuery({
    queryKey: ["pemilihan-my-vote-status", electionId],
    queryFn: () => getMyVoteStatus(electionId),
    enabled: isElectionEnabled && !!electionId,
  });