"use client";

import Link from "next/link";
import { IconArrowUpRight, IconMapPin, IconSchool } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { TKabinetMember } from "@/types/kabinet";
import { isLeadershipRole } from "@/utils/kabinet";
import { MemberGenderAvatar } from "./member-gender-avatar";

type KabinetMemberCardProps = {
  member: TKabinetMember;
  divisionBadge?: {
    code: string;
    shortName: string;
  };
  highlighted?: boolean;
  index?: number;
};

export function KabinetMemberCard({
  member,
  divisionBadge,
  highlighted = false,
  index = 0,
}: KabinetMemberCardProps) {
  const reduced = Boolean(useReducedMotion());
  const isLeader = isLeadershipRole(member.role);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={
        reduced
          ? { duration: 0.01 }
          : {
              type: "spring",
              stiffness: 380,
              damping: 26,
              delay: Math.min(index * 0.03, 0.2),
            }
      }
      whileHover={reduced ? undefined : { y: -4 }}
      whileTap={reduced ? undefined : { y: 0, scale: 0.985 }}
      className="group relative h-full"
    >
      {/* Stamp offset plate khas kartu ilustrasi */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-2xl border border-landing-ink transition-all duration-200",
          highlighted
            ? "translate-x-[3px] translate-y-[4px] bg-landing-ink opacity-100"
            : "translate-x-0 translate-y-0 bg-landing-burgundy opacity-0 group-hover:translate-x-[3px] group-hover:translate-y-[4px] group-hover:opacity-100",
        )}
      />

      <Link
        href={`/kabinet/${member.slug}`}
        className={cn(
          "relative flex h-full flex-col justify-between rounded-2xl border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg",
          highlighted
            ? "border-landing-ink bg-landing-burgundy text-landing-cream"
            : "border-landing-border bg-landing-surface/85 group-hover:border-landing-ink/70 group-hover:bg-landing-surface dark:group-hover:border-landing-fg/40",
        )}
      >
        <div>
          {/* Baris atas: Avatar vektor sesuai gender + jabatan + panah */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <MemberGenderAvatar
                slug={member.slug}
                name={member.name}
                gender={member.gender}
                avatarUrl={member.avatarUrl}
                size="md"
                className={cn(
                  "transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3",
                  highlighted
                    ? "border-landing-cream/60"
                    : "border-landing-ink/30",
                )}
              />

              <div className="min-w-0">
                <p
                  className={cn(
                    "font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em]",
                    highlighted
                      ? "text-landing-lamp-bright"
                      : isLeader
                        ? "text-landing-burgundy dark:text-landing-lamp-glow"
                        : "text-landing-cream-muted",
                  )}
                >
                  {member.role}
                </p>

                {divisionBadge && (
                  <p
                    className={cn(
                      "mt-0.5 font-mono text-[10px]",
                      highlighted
                        ? "text-landing-cream/80"
                        : "text-landing-cream-muted",
                    )}
                  >
                    {divisionBadge.code} · {divisionBadge.shortName}
                  </p>
                )}

                {highlighted && !divisionBadge && (
                  <p className="mt-0.5 font-mono text-[10px] text-landing-cream/80">
                    Terpilih acak
                  </p>
                )}
              </div>
            </div>

            <span
              aria-hidden="true"
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full border transition-all",
                highlighted
                  ? "border-landing-cream/30 bg-landing-cream/15 text-landing-cream"
                  : "border-transparent text-landing-cream-muted opacity-55 group-hover:border-landing-ink/20 group-hover:bg-landing-burgundy group-hover:text-landing-cream group-hover:opacity-100",
              )}
            >
              <IconArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          {/* Nama lengkap */}
          <h3
            className={cn(
              "mt-3.5 line-clamp-2 font-display text-[1.15rem] font-normal leading-snug tracking-[-0.015em] transition-colors",
              highlighted
                ? "text-landing-cream"
                : "text-landing-fg group-hover:text-landing-burgundy dark:group-hover:text-landing-lamp-glow",
            )}
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 45' }}
          >
            {member.name}
          </h3>
        </div>

        {/* Info studi & asal daerah */}
        <div
          className={cn(
            "mt-4 space-y-1.5 border-t pt-3 text-xs",
            highlighted
              ? "border-landing-cream/20 text-landing-cream/90"
              : "border-landing-border/80 text-landing-cream-muted",
          )}
        >
          <div className="flex items-start gap-2">
            <IconSchool
              aria-hidden
              className={cn(
                "mt-0.5 size-3.5 shrink-0",
                highlighted
                  ? "text-landing-lamp-bright"
                  : "text-landing-lamp-glow",
              )}
            />
            <p className="min-w-0 leading-snug">
              <span
                className={cn(
                  "mr-1.5 font-mono text-[10.5px] font-semibold",
                  highlighted ? "text-landing-lamp-bright" : "text-landing-fg",
                )}
              >
                {member.studyLevel}
              </span>
              <span
                className={
                  highlighted ? "text-landing-cream/90" : "text-landing-fg-soft"
                }
              >
                {member.major}
              </span>
            </p>
          </div>

          {member.origin && (
            <div className="flex items-center gap-2">
              <IconMapPin
                aria-hidden
                className={cn(
                  "size-3.5 shrink-0",
                  highlighted
                    ? "text-landing-lamp-bright"
                    : "text-landing-lamp-glow",
                )}
              />
              <p className="truncate text-[11.5px]">{member.origin}</p>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
