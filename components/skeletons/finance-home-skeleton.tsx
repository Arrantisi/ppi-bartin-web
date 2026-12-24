/** Skeleton ringkas untuk kartu Transparansi Keuangan di /home. */
export function FinanceHomeSkeleton() {
  return (
    <section
      className="rounded-2xl border-2 border-landing-border bg-landing-surface/80 p-5 md:p-6"
      role="status"
      aria-label="Memuat ringkasan keuangan"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="size-10 shrink-0 animate-pulse rounded-xl bg-landing-border" />
          <div className="space-y-2">
            <div className="h-3 w-24 animate-pulse rounded bg-landing-border" />
            <div className="h-5 w-48 animate-pulse rounded bg-landing-border" />
            <div className="h-3 w-64 animate-pulse rounded bg-landing-border" />
          </div>
        </div>
        <div className="h-9.5 w-44 shrink-0 animate-pulse rounded-full bg-landing-border" />
      </div>

      <div className="mt-5 flex flex-col gap-4 border-t border-landing-border pt-5">
        <div className="grid gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={`block-${index}`}
              className="flex flex-col gap-3 rounded-xl border border-landing-border bg-landing-bg/70 p-4"
            >
              <div className="h-4 w-2/3 animate-pulse rounded bg-landing-border" />
              <div className="h-3 w-full animate-pulse rounded bg-landing-border" />
              <div className="h-3 w-5/6 animate-pulse rounded bg-landing-border" />
              <div className="h-3 w-4/6 animate-pulse rounded bg-landing-border" />
            </div>
          ))}
        </div>
        <div className="h-3 w-64 animate-pulse rounded bg-landing-border" />
      </div>

      <span className="sr-only">Memuat ringkasan keuangan…</span>
    </section>
  );
}
