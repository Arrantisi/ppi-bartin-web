"use client";

import Image from "next/image";
import Link from "next/link";
import { IconPencil } from "@tabler/icons-react";
import type { TgetProfileUser } from "@/server/data/users";
import { IconBintangProfile } from "@/icons";
import { ProfilePortalVector } from "./profile-portal-vector";

type Props = {
  user: NonNullable<TgetProfileUser>;
};

export const HeaderBand = ({ user }: Props) => {
  return (
    <header className="border-b border-landing-border pb-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-6">
        <div className="relative mx-auto size-20 shrink-0 md:mx-0">
          <Image
            src={user.image || "/default-avatar.png"}
            alt={user.name || "Foto profil"}
            height={160}
            width={160}
            className="size-20 rounded-full object-cover ring-2 ring-landing-border ring-offset-2 ring-offset-landing-bg"
          />
          <span
            aria-hidden="true"
            className="absolute right-0.5 bottom-0.5 size-3.5 rounded-full border-2 border-landing-bg bg-success"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-center gap-2 md:items-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-landing-lamp-glow"
            />
            Profil Anggota · PPI Bartın
          </span>

          <h1
            className="w-full truncate text-center font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl md:text-left"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            {user.name}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-xs text-landing-cream-muted sm:text-sm md:justify-start">
            <span className="font-mono text-landing-lamp-glow">
              @{user.username}
            </span>
            <span aria-hidden="true" className="text-landing-cream-muted/50">
              ·
            </span>
            <span className="truncate">
              {user.fakultas || "Bartın Üniversitesi"}
            </span>
          </div>

          <div className="mt-1 flex flex-wrap justify-center gap-2 md:justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 text-xs font-medium text-landing-fg">
              <IconBintangProfile />
              Anggota PPI Bartın
            </span>
            <span className="inline-flex items-center rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[11px] font-medium text-landing-fg-soft">
              Aktif 2026
            </span>
            {user.statusPelajar && (
              <span className="inline-flex items-center rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 text-xs font-medium text-landing-fg-soft">
                {user.statusPelajar}
              </span>
            )}
          </div>

          <div className="pt-1 md:hidden">
            <Link
              href="/home/profile/update"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-landing-burgundy bg-landing-burgundy px-4 text-xs font-medium text-landing-cream transition-colors hover:bg-landing-burgundy-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
            >
              <IconPencil aria-hidden className="size-3.5" />
              Edit profil
            </Link>
          </div>
        </div>

        <div className="hidden shrink-0 flex-col items-end gap-3 md:flex">
          <Link
            href="/home/profile/update"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-landing-burgundy bg-landing-burgundy px-4 text-xs font-medium text-landing-cream transition-colors hover:bg-landing-burgundy-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg sm:text-sm"
          >
            <IconPencil aria-hidden className="size-3.5" />
            Edit profil
          </Link>
          <div className="hidden w-44 lg:block">
            <ProfilePortalVector />
          </div>
        </div>
      </div>
    </header>
  );
};
