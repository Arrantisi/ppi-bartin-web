import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

function MetricCardSkeleton({ isLanding }: { isLanding: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl p-4",
        isLanding
          ? "border-2 border-landing-border bg-landing-surface/65"
          : "border border-border",
      )}
    >
      <Skeleton
        className={cn("h-3 w-1/2", isLanding && "bg-landing-fg/10")}
      />
      <Skeleton
        className={cn("mt-4 h-5 w-full", isLanding && "bg-landing-fg/10")}
      />
      <Skeleton
        className={cn("mt-2 h-5 w-2/3", isLanding && "bg-landing-fg/10")}
      />
    </div>
  );
}

function TableRowsSkeleton({
  rows = 3,
  isLanding,
}: {
  rows?: number;
  isLanding: boolean;
}) {
  return (
    <div
      className={cn(
        "space-y-2.5 rounded-2xl p-4",
        isLanding
          ? "border-2 border-landing-border bg-landing-surface/65"
          : "border border-border",
      )}
    >
      {Array.from({ length: rows }).map((_, index) => (
        <Skeleton
          key={index}
          className={cn("h-4 w-full", isLanding && "bg-landing-fg/10")}
        />
      ))}
    </div>
  );
}

/** Skeleton keuangan: bilah tab + satu panel di home, blok bertumpuk di dashboard. */
export function FinanceSkeleton({
  navigation = "tabs",
  appearance = "default",
}: {
  navigation?: "tabs" | "sections";
  appearance?: "default" | "landing";
}) {
  const isLanding = appearance === "landing";

  return (
    <div className="space-y-6" aria-label="Memuat data keuangan" role="status">
      {!isLanding && (
        <>
          <Skeleton className="h-5 w-56" />
          <Skeleton className="h-3 w-72" />
          <Skeleton className="h-3 w-40" />
        </>
      )}

      {navigation === "tabs" ? (
        <div
          className={cn(
            "flex gap-3 pb-3",
            isLanding
              ? "rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-2"
              : "border-b border-border",
          )}
        >
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton
              key={`tab-${index}`}
              className={cn(
                "h-7 w-24 rounded-xl",
                isLanding && "bg-landing-fg/10",
              )}
            />
          ))}
        </div>
      ) : null}

      {navigation === "sections" ? (
        <div className="space-y-8 pt-2">
          {Array.from({ length: 2 }).map((_, block) => (
            <div key={`block-${block}`} className="space-y-4">
              <Skeleton
                className={cn("h-5 w-48", isLanding && "bg-landing-fg/10")}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <MetricCardSkeleton
                    key={`${block}-${index}`}
                    isLanding={isLanding}
                  />
                ))}
              </div>
            </div>
          ))}
          <TableRowsSkeleton rows={3} isLanding={isLanding} />
        </div>
      ) : (
        <div className="space-y-4 pt-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <MetricCardSkeleton
                key={`fund-${index}`}
                isLanding={isLanding}
              />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <MetricCardSkeleton
                key={`summary-${index}`}
                isLanding={isLanding}
              />
            ))}
          </div>
          <TableRowsSkeleton rows={2} isLanding={isLanding} />
        </div>
      )}

      <span className="sr-only">Memuat data keuangan…</span>
    </div>
  );
}
