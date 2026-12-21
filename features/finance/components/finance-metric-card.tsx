"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { TMataUang } from "@/types/finance";
import { formatFinanceAmount } from "@/utils/finance-parser";

type TIconTone = "success" | "danger" | "neutral";

type TFinanceMetric = {
  currency: TMataUang;
  amount: number;
};

type TFinanceMetricCardProps = {
  label: string;
  marker?: string;
  hint?: string;
  icon: React.ReactNode;
  iconTone?: TIconTone;
  appearance?: "default" | "landing";
  values: TFinanceMetric[];
};

const iconToneStyles: Record<TIconTone, string> = {
  success: "text-success",
  danger: "text-danger",
  neutral: "text-text-secondary",
};

const landingIconToneStyles: Record<TIconTone, string> = {
  success: "text-success",
  danger: "text-danger",
  neutral: "text-landing-lamp-glow",
};

/** Satu metrik dengan dua mata uang, mengikuti pasangan baris IDR/TRY di sheet. */
export function FinanceMetricCard({
  label,
  marker,
  hint,
  icon,
  iconTone = "neutral",
  appearance = "default",
  values,
}: TFinanceMetricCardProps) {
  const isLanding = appearance === "landing";

  return (
    <Card
      className={cn(
        "h-full",
        isLanding &&
          "rounded-2xl border-2 border-landing-border bg-landing-surface/75 shadow-none",
      )}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
        <div className="space-y-1">
          <CardTitle
            className={cn(
              "flex items-baseline gap-1.5",
              isLanding
                ? "font-display text-lg font-medium tracking-[-0.015em] text-landing-fg"
                : "subheadline",
            )}
          >
            <span>{label}</span>
            {marker ? (
              <span
                aria-hidden
                className={cn(
                  "font-mono",
                  isLanding
                    ? "text-xs text-landing-lamp-glow"
                    : "text-text-disabled",
                )}
              >
                {marker}
              </span>
            ) : null}
          </CardTitle>
          {hint ? (
            <CardDescription
              className={cn(
                isLanding
                  ? "text-xs text-landing-cream-muted"
                  : "footnote",
              )}
            >
              {hint}
            </CardDescription>
          ) : null}
        </div>
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-xl",
            isLanding
              ? cn(
                  "border border-landing-border bg-landing-bg/75",
                  landingIconToneStyles[iconTone],
                )
              : cn("bg-surface-hover", iconToneStyles[iconTone]),
          )}
        >
          {icon}
        </span>
      </CardHeader>
      <CardContent className="space-y-1.5">
        {values.map((value) => (
          <div
            key={value.currency}
            className={cn(
              "flex items-baseline justify-between gap-3 border-b pb-1.5 last:border-0 last:pb-0",
              isLanding ? "border-landing-border" : "border-border",
            )}
          >
            <span
              className={cn(
                "font-mono",
                isLanding
                  ? "text-[11px] uppercase tracking-[0.12em] text-landing-cream-muted"
                  : "footnote",
              )}
            >
              {value.currency}
            </span>
            <span
              className={cn(
                "font-mono text-lg font-semibold",
                isLanding ? "text-landing-fg" : "text-text-primary",
              )}
            >
              {formatFinanceAmount(value.amount, value.currency)}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
