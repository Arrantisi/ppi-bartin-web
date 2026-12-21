"use client";

import { IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

type TAdminEmptyStateProps = {
  title: string;
  description?: string;
  href?: string;
  cta?: string;
};

export function AdminEmptyState({
  title,
  description,
  href,
  cta,
}: TAdminEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-landing-border bg-landing-bg/50 py-10 text-center">
      <p className="text-sm text-landing-cream-muted">{title}</p>
      {description ? (
        <p className="text-xs text-landing-cream-muted/80">{description}</p>
      ) : null}
      {href && cta ? (
        <Button
          render={<Link href={href} />}
          variant="outline"
          size="sm"
          className="rounded-full border-landing-border bg-landing-surface/75 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface"
        >
          {cta}
          <IconArrowUpRight aria-hidden />
        </Button>
      ) : null}
    </div>
  );
}
