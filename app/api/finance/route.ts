import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

import { getCurrentUserRole } from "@/server/actions/account";
import { FINANCE_CACHE_TAG, getFinanceSnapshot } from "@/server/data/finance";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    if (searchParams.get("refresh") === "1") {
      const role = await getCurrentUserRole();
      if (role === "BENDAHARA" || role === "ADMIN") {
        revalidateTag(FINANCE_CACHE_TAG, { expire: 0 });
      }
    }

    const snapshot = await getFinanceSnapshot();

    return NextResponse.json(snapshot, {
      headers: { "Cache-Control": "private, max-age=0" },
    });
  } catch (error) {
    const unauthorized =
      error instanceof Error && error.message === "Unauthorized";

    return NextResponse.json(
      {
        error: unauthorized
          ? "Unauthorized"
          : "Gagal memuat data keuangan",
      },
      { status: unauthorized ? 401 : 500 },
    );
  }
}
