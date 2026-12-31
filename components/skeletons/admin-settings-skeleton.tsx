import { AdminManagementSkeleton } from "@/components/skeletons/admin-management-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

function SettingsCardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-2xl border border-landing-border bg-landing-surface/70 p-5 sm:p-6",
        className,
      )}
    >
      <div className="flex items-start gap-3 border-b border-landing-border pb-4">
        <Skeleton className="size-10 shrink-0 rounded-xl bg-landing-border/60" />
        <div className="space-y-2">
          <Skeleton className="h-3 w-28 bg-landing-border/60" />
          <Skeleton className="h-5 w-40 bg-landing-border/60" />
        </div>
      </div>
      <div className="space-y-3 pt-4">
        <Skeleton className="h-3 w-full bg-landing-border/60" />
        <Skeleton className="h-3 w-4/5 bg-landing-border/60" />
        <Skeleton className="h-16 w-full rounded-xl bg-landing-border/60" />
        <Skeleton className="h-3 w-3/5 bg-landing-border/60" />
      </div>
    </div>
  );
}

export function AdminSettingsSkeleton() {
  return (
    <AdminManagementSkeleton label="Memuat pengaturan">
      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
        <SettingsCardSkeleton className="lg:col-span-7" />
        <SettingsCardSkeleton className="lg:col-span-5" />
        <SettingsCardSkeleton className="lg:col-span-7" />
        <SettingsCardSkeleton className="lg:col-span-5" />
      </div>
    </AdminManagementSkeleton>
  );
}
