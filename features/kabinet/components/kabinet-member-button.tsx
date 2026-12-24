"use client";

import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { TKabinetMember } from "@/types/kabinet";
import { MemberGenderAvatar } from "./member-gender-avatar";

type KabinetMemberButtonProps = {
  member: TKabinetMember;
};

export function KabinetMemberButton({ member }: KabinetMemberButtonProps) {
  return (
    <Link
      href={`/kabinet/${member.slug}`}
      className="group flex items-center justify-between gap-3 rounded-xl border border-landing-border bg-landing-surface/65 px-3 py-2.5 transition-colors hover:border-landing-fg/30 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
    >
      <div className="flex min-w-0 items-center gap-3">
        <MemberGenderAvatar
          slug={member.slug}
          name={member.name}
          gender={member.gender}
          avatarUrl={member.avatarUrl}
          size="sm"
          className="border-landing-fg/20"
        />

        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-landing-fg transition-colors group-hover:text-landing-burgundy dark:group-hover:text-landing-lamp-glow">
            {member.name}
          </p>
          <p className="truncate font-mono text-[11px] text-landing-cream-muted">
            {member.role}
          </p>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="flex size-7 shrink-0 items-center justify-center rounded-full border border-transparent text-landing-cream-muted opacity-40 transition-all group-hover:border-landing-border group-hover:bg-landing-bg/80 group-hover:text-landing-fg group-hover:opacity-100 group-focus-visible:border-landing-border group-focus-visible:bg-landing-bg/80 group-focus-visible:text-landing-fg group-focus-visible:opacity-100"
      >
        <IconArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
