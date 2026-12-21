"use client";

import { useMemo } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { TBudgetRealization } from "@/types/finance";
import { formatFinanceAmount } from "@/utils/finance-parser";

const percentUsed = (item: TBudgetRealization): number =>
  item.pagu > 0
    ? Math.min(100, Math.max(0, Math.round((item.realisasi / item.pagu) * 100)))
    : 0;

/** Blok B `DASHBOARD`: penyerapan anggaran per lembaga, seluruhnya dalam IDR. */
export function FinanceBudgetTable({
  items,
  appearance = "default",
}: {
  items: TBudgetRealization[];
  appearance?: "default" | "landing";
}) {
  const isLanding = appearance === "landing";
  const totals = useMemo(
    () =>
      items.reduce(
        (acc, item) => ({
          pagu: acc.pagu + item.pagu,
          realisasi: acc.realisasi + item.realisasi,
          sisa: acc.sisa + item.sisa,
        }),
        { pagu: 0, realisasi: 0, sisa: 0 },
      ),
    [items],
  );

  if (items.length === 0) return null;

  const thClass = isLanding
    ? "px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-landing-cream-muted"
    : "subheadline px-4 py-3";

  return (
    <Card
      className={cn(
        isLanding &&
          "overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/75 shadow-none",
      )}
    >
      <CardHeader className="pb-3">
        <CardTitle
          className={cn(
            isLanding
              ? "font-display text-lg font-medium tracking-[-0.015em] text-landing-fg"
              : "subheadline",
          )}
        >
          Penyerapan Anggaran
        </CardTitle>
        <CardDescription
          className={cn(
            isLanding ? "text-xs text-landing-cream-muted" : "footnote",
          )}
        >
          Pagu awal, realisasi belanja, dan sisa anggaran per lembaga (IDR)
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        {/* Mobile (< md): structured cards with explicit labels & right-aligned amounts */}
        <div className="space-y-2.5 px-4 pb-4 md:hidden">
          {items.map((item) => {
            const used = percentUsed(item);
            return (
              <article
                key={`${item.no}-${item.lembaga}`}
                className={cn(
                  "rounded-xl p-3.5",
                  isLanding
                    ? "border border-landing-border bg-landing-bg/55"
                    : "border border-border bg-surface",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        "text-sm font-medium leading-snug",
                        isLanding ? "text-landing-fg" : "text-text-primary",
                      )}
                    >
                      {item.lembaga}
                    </p>
                    {item.unit ? (
                      <p
                        className={cn(
                          "mt-0.5 text-xs",
                          isLanding
                            ? "text-landing-cream-muted"
                            : "text-text-secondary",
                        )}
                      >
                        {item.unit}
                      </p>
                    ) : null}
                  </div>
                  <div className="shrink-0 text-right">
                    <p
                      className={cn(
                        "text-[11px]",
                        isLanding
                          ? "font-mono uppercase tracking-[0.06em] text-landing-cream-muted"
                          : "text-text-disabled",
                      )}
                    >
                      Terpakai
                    </p>
                    <p
                      className={cn(
                        "font-mono text-xs font-semibold tabular-nums",
                        isLanding ? "text-landing-fg" : "text-text-primary",
                      )}
                    >
                      {used}%
                    </p>
                  </div>
                </div>

                <div
                  className={cn(
                    "mt-2.5 h-1.5 w-full overflow-hidden rounded-full",
                    isLanding
                      ? "border border-landing-border bg-landing-bg"
                      : "bg-surface-hover",
                  )}
                  role="progressbar"
                  aria-label={`Penyerapan anggaran ${item.lembaga}`}
                  aria-valuenow={used}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={cn(
                      "h-full rounded-full",
                      isLanding ? "bg-landing-burgundy" : "bg-text-primary",
                    )}
                    style={{ width: `${used}%` }}
                  />
                </div>

                <dl
                  className={cn(
                    "mt-3 space-y-1.5 border-t pt-2.5 text-xs",
                    isLanding ? "border-landing-border" : "border-border",
                  )}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <dt
                      className={cn(
                        isLanding
                          ? "text-landing-cream-muted"
                          : "text-text-secondary",
                      )}
                    >
                      Pagu Awal
                    </dt>
                    <dd
                      className={cn(
                        "font-mono tabular-nums",
                        isLanding ? "text-landing-fg" : "text-text-primary",
                      )}
                    >
                      {formatFinanceAmount(item.pagu, "IDR")}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt
                      className={cn(
                        isLanding
                          ? "text-landing-cream-muted"
                          : "text-text-secondary",
                      )}
                    >
                      Realisasi Belanja
                    </dt>
                    <dd
                      className={cn(
                        "font-mono tabular-nums",
                        isLanding ? "text-landing-fg" : "text-text-primary",
                      )}
                    >
                      {formatFinanceAmount(item.realisasi, "IDR")}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt
                      className={cn(
                        "font-medium",
                        isLanding
                          ? "text-landing-fg"
                          : "text-text-primary",
                      )}
                    >
                      Sisa Anggaran
                    </dt>
                    <dd
                      className={cn(
                        "font-mono font-semibold tabular-nums",
                        isLanding ? "text-landing-fg" : "text-text-primary",
                      )}
                    >
                      {formatFinanceAmount(item.sisa, "IDR")}
                    </dd>
                  </div>
                </dl>
              </article>
            );
          })}

          <div
            className={cn(
              "rounded-xl p-3.5",
              isLanding
                ? "border border-landing-border bg-landing-bg/80"
                : "border border-border bg-surface",
            )}
          >
            <p
              className={cn(
                "text-xs font-semibold uppercase tracking-[0.08em]",
                isLanding
                  ? "font-mono text-landing-fg"
                  : "text-text-primary",
              )}
            >
              Total Keseluruhan
            </p>
            <dl className="mt-2 space-y-1.5 text-xs">
              <div className="flex items-baseline justify-between gap-3">
                <dt
                  className={cn(
                    isLanding
                      ? "text-landing-cream-muted"
                      : "text-text-secondary",
                  )}
                >
                  Total Pagu Awal
                </dt>
                <dd
                  className={cn(
                    "font-mono font-semibold tabular-nums",
                    isLanding ? "text-landing-fg" : "text-text-primary",
                  )}
                >
                  {formatFinanceAmount(totals.pagu, "IDR")}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt
                  className={cn(
                    isLanding
                      ? "text-landing-cream-muted"
                      : "text-text-secondary",
                  )}
                >
                  Total Realisasi
                </dt>
                <dd
                  className={cn(
                    "font-mono font-semibold tabular-nums",
                    isLanding ? "text-landing-fg" : "text-text-primary",
                  )}
                >
                  {formatFinanceAmount(totals.realisasi, "IDR")}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt
                  className={cn(
                    isLanding
                      ? "text-landing-cream-muted"
                      : "text-text-secondary",
                  )}
                >
                  Total Sisa Anggaran
                </dt>
                <dd
                  className={cn(
                    "font-mono font-semibold tabular-nums",
                    isLanding ? "text-landing-fg" : "text-text-primary",
                  )}
                >
                  {formatFinanceAmount(totals.sisa, "IDR")}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Desktop (md+): original table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <caption className="sr-only">
              Laporan penyerapan anggaran per lembaga
            </caption>
            <thead>
              <tr
                className={cn(
                  "border-y",
                  isLanding
                    ? "border-landing-border bg-landing-bg/55"
                    : "border-border bg-surface",
                )}
              >
                <th scope="col" className={thClass}>No</th>
                <th scope="col" className={thClass}>Lembaga</th>
                <th scope="col" className={cn(thClass, "text-right")}>Pagu Awal</th>
                <th scope="col" className={cn(thClass, "text-right")}>Realisasi Belanja</th>
                <th scope="col" className={cn(thClass, "text-right")}>Sisa Anggaran</th>
                <th scope="col" className={cn(thClass, "text-right")}>Terpakai</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const used = percentUsed(item);
                return (
                  <tr
                    key={`${item.no}-${item.lembaga}`}
                    className={cn(
                      "border-b last:border-0",
                      isLanding
                        ? "border-landing-border transition-colors hover:bg-landing-bg/45"
                        : "border-border",
                    )}
                  >
                    <td
                      className={cn(
                        "px-4 py-3 font-mono text-sm",
                        isLanding
                          ? "text-landing-cream-muted"
                          : "text-text-secondary",
                      )}
                    >
                      {item.no}
                    </td>
                    <td className="px-4 py-3">
                      <p
                        className={cn(
                          isLanding
                            ? "text-sm font-medium text-landing-fg"
                            : "body text-text-primary",
                        )}
                      >
                        {item.lembaga}
                      </p>
                      {item.unit ? (
                        <p
                          className={cn(
                            isLanding
                              ? "text-xs text-landing-cream-muted"
                              : "footnote",
                          )}
                        >
                          {item.unit}
                        </p>
                      ) : null}
                    </td>
                    <td
                      className={cn(
                        "px-4 py-3 text-right font-mono text-sm",
                        isLanding ? "text-landing-fg" : "text-text-primary",
                      )}
                    >
                      {formatFinanceAmount(item.pagu, "IDR")}
                    </td>
                    <td
                      className={cn(
                        "px-4 py-3 text-right font-mono text-sm",
                        isLanding ? "text-landing-fg" : "text-text-primary",
                      )}
                    >
                      {formatFinanceAmount(item.realisasi, "IDR")}
                    </td>
                    <td
                      className={cn(
                        "px-4 py-3 text-right font-mono text-sm",
                        isLanding ? "text-landing-fg" : "text-text-primary",
                      )}
                    >
                      {formatFinanceAmount(item.sisa, "IDR")}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <span
                          aria-hidden
                          className={cn(
                            "h-1.5 w-20 overflow-hidden rounded-full",
                            isLanding
                              ? "border border-landing-border bg-landing-bg"
                              : "bg-surface-hover",
                          )}
                        >
                          <span
                            className={cn(
                              "block h-full rounded-full",
                              isLanding
                                ? "bg-landing-burgundy"
                                : "bg-text-primary",
                            )}
                            style={{ width: `${used}%` }}
                          />
                        </span>
                        <span
                          className={cn(
                            "font-mono",
                            isLanding
                              ? "text-xs text-landing-cream-muted"
                              : "footnote",
                          )}
                        >
                          {used}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr
                className={cn(
                  "border-t",
                  isLanding
                    ? "border-landing-border bg-landing-bg/70"
                    : "border-border bg-surface",
                )}
              >
                <td
                  className={cn(
                    "px-4 py-3",
                    isLanding
                      ? "font-mono text-xs font-semibold uppercase tracking-[0.12em] text-landing-fg"
                      : "subheadline",
                  )}
                  colSpan={2}
                >
                  Total
                </td>
                <td
                  className={cn(
                    "px-4 py-3 text-right font-mono text-sm font-semibold",
                    isLanding ? "text-landing-fg" : "text-text-primary",
                  )}
                >
                  {formatFinanceAmount(totals.pagu, "IDR")}
                </td>
                <td
                  className={cn(
                    "px-4 py-3 text-right font-mono text-sm font-semibold",
                    isLanding ? "text-landing-fg" : "text-text-primary",
                  )}
                >
                  {formatFinanceAmount(totals.realisasi, "IDR")}
                </td>
                <td
                  className={cn(
                    "px-4 py-3 text-right font-mono text-sm font-semibold",
                    isLanding ? "text-landing-fg" : "text-text-primary",
                  )}
                >
                  {formatFinanceAmount(totals.sisa, "IDR")}
                </td>
                <td aria-hidden className="px-4 py-3" />
              </tr>
            </tfoot>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
