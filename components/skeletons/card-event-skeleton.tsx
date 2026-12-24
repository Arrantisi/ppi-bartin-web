export const SkeletonCardAcara = () => {
  return (
    <div
      role="status"
      aria-label="Memuat acara"
      className="flex flex-col overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/75"
    >
      <div className="h-54 w-full animate-pulse bg-landing-border" />
      <div className="space-y-3 p-4">
        <div className="flex justify-between">
          <div className="h-3 w-16 animate-pulse rounded bg-landing-border" />
          <div className="h-3 w-24 animate-pulse rounded bg-landing-border" />
        </div>
        <div className="h-5 w-4/5 animate-pulse rounded bg-landing-border" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-landing-border" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-landing-border" />
      </div>
      <div className="flex items-center justify-between border-t border-landing-border px-4 py-3">
        <div className="h-7 w-18 animate-pulse rounded-full bg-landing-border" />
        <div className="h-9 w-28 animate-pulse rounded-full bg-landing-border" />
      </div>
      <span className="sr-only">Memuat acara…</span>
    </div>
  );
};
