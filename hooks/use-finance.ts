"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createFinanceTransaction,
  deleteFinanceTransaction,
  updateFinanceTransaction,
} from "@/server/actions/finance";
import type { TFinanceSnapshot } from "@/types/finance";

const fetchFinanceSnapshot = async (
  refresh = false,
): Promise<TFinanceSnapshot> => {
  const url = refresh ? "/api/finance?refresh=1" : "/api/finance";
  const response = await fetch(url, { credentials: "same-origin" });
  if (!response.ok) {
    throw new Error("Gagal memuat data keuangan");
  }
  return (await response.json()) as TFinanceSnapshot;
};

export function useFinance() {
  return useQuery({
    queryKey: ["finance"],
    queryFn: () => fetchFinanceSnapshot(false),
    staleTime: 30_000,
    refetchInterval: false,
    placeholderData: keepPreviousData,
  });
}

export function useRefreshFinance() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => fetchFinanceSnapshot(true),
    onSuccess: (snapshot) => {
      queryClient.setQueryData(["finance"], snapshot);
    },
  });
}

export function useCreateFinanceTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFinanceTransaction,
    onSuccess: (result) => {
      if (result.success) {
        void queryClient.invalidateQueries({ queryKey: ["finance"] });
      }
    },
  });
}

export function useUpdateFinanceTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateFinanceTransaction,
    onSuccess: (result) => {
      if (result.success) {
        void queryClient.invalidateQueries({ queryKey: ["finance"] });
      }
    },
  });
}

export function useDeleteFinanceTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteFinanceTransaction,
    onSuccess: (result) => {
      if (result.success) {
        void queryClient.invalidateQueries({ queryKey: ["finance"] });
      }
    },
  });
}
