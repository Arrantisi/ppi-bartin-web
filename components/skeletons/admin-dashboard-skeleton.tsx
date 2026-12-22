import { Skeleton } from "@/components/ui/skeleton";

export function AdminDashboardBodySkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat ringkasan dashboard admin"
      className="space-y-6"
    >
      <span className="sr-only">Memuat data dashboard admin…</span>

      <section
        aria-label="Memuat pilar ringkasan"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-2xl border border-landing-border bg-landing-surface/70 p-5"
          >
            <Skeleton className="h-3 w-24 bg-landing-fg/10" />
            <Skeleton className="h-8 w-20 bg-landing-fg/10" />
            <div className="space-y-2 border-t border-landing-border pt-3">
              <Skeleton className="h-1.5 w-full rounded-full bg-landing-fg/10" />
              <Skeleton className="h-3 w-32 bg-landing-fg/10" />
            </div>
          </div>
        ))}
      </section>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-landing-border bg-landing-surface/70 p-5 lg:col-span-7">
          <Skeleton className="h-5 w-48 bg-landing-fg/10" />
          <Skeleton className="h-48 w-full rounded-xl bg-landing-fg/10" />
        </div>
        <div className="space-y-3 rounded-2xl border border-landing-border bg-landing-surface/70 p-5 lg:col-span-5">
          <Skeleton className="h-5 w-36 bg-landing-fg/10" />
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-10 w-full rounded-lg bg-landing-fg/10"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminDashboardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat dashboard admin"
      className="space-y-6 pb-16"
    >
      <span className="sr-only">Memuat data dashboard admin…</span>

      <div className="flex flex-col gap-3 border-b border-landing-border pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-3 w-44 bg-landing-fg/10" />
          <Skeleton className="h-9 w-64 bg-landing-fg/10" />
          <Skeleton className="h-4 w-full max-w-md bg-landing-fg/10" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-9 w-28 rounded-full bg-landing-fg/10" />
          <Skeleton className="h-9 w-28 rounded-full bg-landing-fg/10" />
        </div>
      </div>

      <AdminDashboardBodySkeleton />
    </div>
  );
}
