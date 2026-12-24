"use client";

import { IconArrowLeft } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";

type TAdminManagementShellProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AdminManagementShell({
  title,
  description,
  children,
}: TAdminManagementShellProps) {
  const router = useRouter();

  return (
    <div className="flex flex-col space-y-6 pb-24 pt-2">
      <div className="space-y-4 border-b border-landing-border pb-5">
        <button
          type="button"
          onClick={() => router.back()}
          className="group inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/75 px-3.5 py-1.5 text-xs font-medium text-landing-fg transition-colors hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-lamp-glow focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:outline-none"
        >
          <IconArrowLeft
            className="size-3.5 transition-transform group-hover:-translate-x-0.5"
            aria-hidden
          />
          Page Sebelumnya
        </button>
        <div className="space-y-1.5">
          <h1
            className="font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            {title}
          </h1>
          <p className="text-sm leading-relaxed text-landing-cream-muted">
            {description}
          </p>
        </div>
      </div>
      {children}
    </div>
  );
}
