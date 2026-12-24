import "server-only";

import { unstable_cache } from "next/cache";
import { cache } from "react";

import { env } from "@/lib/env";
import { getFinanceValues } from "@/lib/google-sheets";
import { studentAccount } from "@/server/actions/account";
import { getDummyFinanceSnapshot } from "@/server/data/finance-dummy";
import type { TFinanceSnapshot } from "@/types/finance";
import {
  computeFinanceTotals,
  parseFinanceDashboardReport,
  parseFinanceRows,
  parseWajibKasReport,
} from "@/utils/finance-parser";

export const FINANCE_CACHE_TAG = "finance-snapshot";
const FINANCE_CACHE_TTL_SECONDS = 300; // 5 menit

const fetchFreshFinanceSnapshot = async (): Promise<TFinanceSnapshot> => {
  const { transactions: rawTransactions, dashboard, wajibKas: rawWajibKas } =
    await getFinanceValues();
  const transactions = parseFinanceRows(rawTransactions);
  const report = parseFinanceDashboardReport(dashboard);
  const wajibKas = parseWajibKasReport(rawWajibKas);

  return {
    transactions,
    // KPI selalu dihitung dari buku besar: sel DASHBOARD bersifat statis.
    totals: computeFinanceTotals(transactions),
    report,
    wajibKas,
    kpiSource: "buku-besar",
    updatedAt: new Date().toISOString(),
  };
};

const getCachedFinanceSnapshot = unstable_cache(
  fetchFreshFinanceSnapshot,
  ["finance-snapshot-v1"],
  {
    revalidate: FINANCE_CACHE_TTL_SECONDS,
    tags: [FINANCE_CACHE_TAG],
  },
);

/**
 * Snapshot keuangan dari Google Sheets dengan shared server cache 5 menit.
 * `studentAccount()` selalu dijalankan di luar `unstable_cache`, lalu `React.cache`
 * mencegah pemanggilan ganda dalam satu request yang sama.
 */
export const getFinanceSnapshot = cache(async (): Promise<TFinanceSnapshot> => {
  await studentAccount();

  // Preview lokal: tidak memanggil Google API sama sekali.
  if (env.FINANCE_USE_DUMMY_DATA === "true") {
    return getDummyFinanceSnapshot();
  }

  return getCachedFinanceSnapshot();
});

/**
 * Ambil snapshot langsung dari Google Sheets tanpa cache.
 * Dipakai oleh server action mutasi agar `rowNumber` & `no` selalu akurat.
 */
export const getFreshFinanceSnapshot = async (): Promise<TFinanceSnapshot> => {
  await studentAccount();

  if (env.FINANCE_USE_DUMMY_DATA === "true") {
    return getDummyFinanceSnapshot();
  }

  return fetchFreshFinanceSnapshot();
};
