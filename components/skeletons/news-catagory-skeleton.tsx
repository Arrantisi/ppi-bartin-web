export const NewsCaratogorySkeleton = () => {
  return (
    <div
      role="status"
      aria-label="Memuat berita"
      className="flex w-full items-start gap-3 rounded-xl border-2 border-landing-border bg-landing-surface/75 p-3"
    >
      <div className="size-20 shrink-0 animate-pulse rounded-lg bg-landing-border" />
      <div className="flex-1 space-y-2 py-0.5">
        <div className="h-3 w-20 animate-pulse rounded bg-landing-border" />
        <div className="h-4 w-full animate-pulse rounded bg-landing-border" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-landing-border" />
        <div className="h-3 w-24 animate-pulse rounded bg-landing-border" />
      </div>
      <span className="sr-only">Memuat berita…</span>
    </div>
  );
};
