import { Skeleton } from "@/components/ui/skeleton";

/**
 * Skeleton isi halaman admin pemilihan (detail, hasil, pemilih, edit).
 * Dirender di dalam `AdminManagementShell` sehingga judul shell tetap tampil.
 */
export function AdminElectionSkeleton({
  label,
  variant = "detail",
}: {
  label: string;
  variant?: "detail" | "list" | "form";
}) {
  return (
    <div role="status" aria-label={label} className="space-y-6">
      <span className="sr-only">Memuat {label.toLowerCase()}…</span>

      <div className="flex flex-wrap items-center gap-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-5 w-20" />
      </div>

      {variant !== "form" && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      )}

      {variant === "detail" && (
        <div className="grid gap-4 lg:grid-cols-3">
          <Skeleton className="h-56 w-full rounded-xl lg:col-span-2" />
          <Skeleton className="h-56 w-full rounded-xl" />
        </div>
      )}

      {variant === "list" && (
        <div className="space-y-2">
          <Skeleton className="h-9 w-full" />
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      )}

      {variant === "form" && (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-9 w-full" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
