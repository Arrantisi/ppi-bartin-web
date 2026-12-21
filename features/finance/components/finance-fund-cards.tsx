"use client";

import {
  IconBuildingBank,
  IconLock,
  IconShieldCheck,
} from "@tabler/icons-react";

import { cn } from "@/lib/utils";
import type { TFinanceFund, TFinanceLegend } from "@/types/finance";

import { FinanceMetricCard } from "./finance-metric-card";

const fundIcons: Record<TFinanceFund["key"], React.ReactNode> = {
  lembaga: <IconBuildingBank aria-hidden className="size-5" />,
  darurat: <IconShieldCheck aria-hidden className="size-5" />,
  abadi: <IconLock aria-hidden className="size-5" />,
};

type TFinanceFundCardsProps = {
  funds: TFinanceFund[];
  legend: TFinanceLegend[];
  appearance?: "default" | "landing";
};

/** Blok A `DASHBOARD`: saldo dana lembaga, darurat, dan abadi per mata uang. */
export function FinanceFundCards({
  funds,
  legend,
  appearance = "default",
}: TFinanceFundCardsProps) {
  if (funds.length === 0) return null;
  const isLanding = appearance === "landing";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {funds.map((fund) => (
          <FinanceMetricCard
            key={fund.key}
            label={fund.label}
            marker={fund.marker}
            hint="Saldo per mata uang"
            icon={fundIcons[fund.key]}
            appearance={appearance}
            values={[
              { currency: "IDR", amount: fund.idr },
              { currency: "TRY", amount: fund.try },
            ]}
          />
        ))}
      </div>

      {legend.length > 0 ? (
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {legend.map((item) => (
            <li
              key={item.marker}
              className={cn(
                "flex gap-2",
                isLanding
                  ? "text-xs leading-relaxed text-landing-cream-muted"
                  : "footnote",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center font-mono text-[11px]",
                  isLanding
                    ? "rounded-full border border-landing-border bg-landing-surface/80 text-landing-lamp-glow"
                    : "rounded-chip bg-surface-hover",
                )}
              >
                {item.marker}
              </span>
              <span>{item.description}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
