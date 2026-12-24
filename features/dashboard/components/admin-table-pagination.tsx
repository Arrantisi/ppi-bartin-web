"use client";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getPaginationItems } from "@/utils/admin-dashboard";

type TAdminTablePaginationProps = {
  page: number;
  totalPages: number;
  onNavigate: (page: number) => void;
};

/** Navigasi tabel: prev/next + nomor halaman dengan ellipsis untuk rentang panjang. */
export function AdminTablePagination({
  page,
  totalPages,
  onNavigate,
}: TAdminTablePaginationProps) {
  const items = getPaginationItems(page, totalPages);

  return (
    <nav
      aria-label="Navigasi halaman tabel"
      className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-end"
    >
      <Button
        variant="outline"
        size="sm"
        disabled={page <= 1}
        onClick={() => onNavigate(page - 1)}
        aria-label="Halaman sebelumnya"
        className="min-h-9 min-w-9 rounded-full border-landing-border bg-landing-surface/70 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface sm:min-h-8 sm:min-w-8"
      >
        <IconChevronLeft aria-hidden />
        <span className="hidden sm:inline">Sebelumnya</span>
      </Button>

      {items.map((item, index) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            aria-hidden
            className="px-1 text-sm text-landing-cream-muted"
          >
            …
          </span>
        ) : (
          <Button
            key={item}
            variant={item === page ? "default" : "outline"}
            size="sm"
            aria-label={`Halaman ${item}`}
            aria-current={item === page ? "page" : undefined}
            onClick={() => onNavigate(item)}
            className={cn(
              "min-h-9 min-w-9 rounded-full px-2 font-mono tabular-nums sm:min-h-8 sm:min-w-8",
              item === page
                ? "border-landing-burgundy bg-landing-burgundy font-semibold text-landing-cream hover:bg-landing-burgundy-hover"
                : "border-landing-border bg-landing-surface/70 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface",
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
        className="min-h-9 min-w-9 rounded-full border-landing-border bg-landing-surface/70 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface sm:min-h-8 sm:min-w-8"
      >
        <span className="hidden sm:inline">Berikutnya</span>
        <IconChevronRight aria-hidden />
      </Button>
    </nav>
  );
}
