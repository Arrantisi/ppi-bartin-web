"use client";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getPaginationItems } from "@/utils/admin-dashboard";

type TContentPaginationProps = {
  page: number;
  totalPages: number;
  onNavigate: (page: number) => void;
  label?: string;
};

/** Navigasi halaman daftar konten: prev/next + nomor dengan ellipsis. */
export function ContentPagination({
  page,
  totalPages,
  onNavigate,
  label = "Navigasi halaman",
}: TContentPaginationProps) {
  if (totalPages <= 1) return null;

  const items = getPaginationItems(page, totalPages);

  return (
    <nav
      aria-label={label}
      className="mt-8 flex flex-wrap items-center justify-center gap-1.5"
    >
      <Button
        variant="outline"
        size="sm"
        disabled={page <= 1}
        onClick={() => onNavigate(page - 1)}
        aria-label="Halaman sebelumnya"
        className="h-8.5 rounded-full border-landing-border bg-landing-surface/75 px-3 text-xs text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface"
      >
        <IconChevronLeft aria-hidden className="size-4" />
        <span className="hidden sm:inline">Sebelumnya</span>
      </Button>

      {items.map((item, index) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            aria-hidden
            className="px-1.5 font-mono text-xs text-landing-cream-muted"
          >
            …
          </span>
        ) : (
          <Button
            key={item}
            variant="outline"
            size="sm"
            aria-label={`Halaman ${item}`}
            aria-current={item === page ? "page" : undefined}
            onClick={() => onNavigate(item)}
            className={cn(
              "size-8.5 rounded-full p-0 font-mono text-xs",
              item === page
                ? "border-landing-burgundy bg-landing-burgundy font-semibold text-landing-cream hover:bg-landing-burgundy-hover hover:text-landing-cream"
                : "border-landing-border bg-landing-surface/75 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface",
            )}
          >
            {item}
          </Button>
        ),
      )}

      <Button
        variant="outline"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onNavigate(page + 1)}
        aria-label="Halaman berikutnya"
        className="h-8.5 rounded-full border-landing-border bg-landing-surface/75 px-3 text-xs text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface"
      >
        <span className="hidden sm:inline">Berikutnya</span>
        <IconChevronRight aria-hidden className="size-4" />
      </Button>
    </nav>
  );
}
