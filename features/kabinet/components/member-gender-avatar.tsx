"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";
import type { TKabinetGender } from "@/types/kabinet";
import { getAvatarVariantIndex } from "@/utils/kabinet";

type MemberGenderAvatarProps = {
  slug: string;
  name: string;
  gender: TKabinetGender;
  avatarUrl?: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
};

const SIZE_CLASSES: Record<NonNullable<MemberGenderAvatarProps["size"]>, string> = {
  xs: "size-7",
  sm: "size-10",
  md: "size-14",
  lg: "size-20 sm:size-24",
};

const MALE_PALETTES = [
  {
    backdrop: "var(--landing-cream-soft)",
    halo: "var(--landing-lamp-bright)",
    outfit: "var(--landing-burgundy)",
    accent: "var(--landing-cream)",
    hair: "var(--landing-ink)",
    glasses: true,
    hairStyle: 0,
  },
  {
    backdrop: "var(--landing-cream-soft)",
    halo: "var(--landing-leaf-bright)",
    outfit: "var(--landing-leaf)",
    accent: "var(--landing-cream)",
    hair: "var(--landing-ink)",
    glasses: false,
    hairStyle: 1,
  },
  {
    backdrop: "var(--landing-cream-soft)",
    halo: "var(--landing-lamp-bright)",
    outfit: "var(--landing-wood)",
    accent: "var(--landing-cream)",
    hair: "var(--landing-ink)",
    glasses: false,
    hairStyle: 2,
  },
  {
    backdrop: "var(--landing-cream-soft)",
    halo: "var(--landing-burgundy)",
    outfit: "var(--landing-burgundy-deep)",
    accent: "var(--landing-lamp-bright)",
    hair: "var(--landing-ink)",
    glasses: true,
    hairStyle: 3,
  },
] as const;

const FEMALE_PALETTES = [
  {
    backdrop: "var(--landing-cream-soft)",
    halo: "var(--landing-lamp-bright)",
    hijab: "var(--landing-burgundy)",
    hijabInner: "var(--landing-burgundy-deep)",
    outfit: "var(--landing-wood)",
    pin: "var(--landing-lamp-bright)",
    glasses: true,
    drapeStyle: 0,
  },
  {
    backdrop: "var(--landing-cream-soft)",
    halo: "var(--landing-leaf-bright)",
    hijab: "var(--landing-leaf)",
    hijabInner: "var(--landing-ink)",
    outfit: "var(--landing-burgundy)",
    pin: "var(--landing-cream)",
    glasses: false,
    drapeStyle: 1,
  },
  {
    backdrop: "var(--landing-cream-soft)",
    halo: "var(--landing-lamp-bright)",
    hijab: "var(--landing-wood)",
    hijabInner: "var(--landing-burgundy-deep)",
    outfit: "var(--landing-burgundy-deep)",
    pin: "var(--landing-lamp-bright)",
    glasses: false,
    drapeStyle: 2,
  },
  {
    backdrop: "var(--landing-cream-soft)",
    halo: "var(--landing-burgundy)",
    hijab: "var(--landing-burgundy-deep)",
    hijabInner: "var(--landing-ink)",
    outfit: "var(--landing-leaf)",
    pin: "var(--landing-lamp-bright)",
    glasses: true,
    drapeStyle: 3,
  },
] as const;

function MalePortraitSvg({
  variant,
  clipId,
}: {
  variant: number;
  clipId: string;
}) {
  const palette = MALE_PALETTES[variant] ?? MALE_PALETTES[0];

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className="block size-full select-none"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="40" cy="40" r="39" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Latar kertas hangat */}
        <rect width="80" height="80" fill={palette.backdrop} />
        <circle
          cx="40"
          cy="34"
          r="26"
          fill={palette.halo}
          fillOpacity="0.22"
        />

        {/* Bahu & busana */}
        <path
          d="M12 82C13.5 64 24.5 56 40 56C55.5 56 66.5 64 68 82H12Z"
          fill={palette.outfit}
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Kerah kemeja / V-neck */}
        <path
          d="M32 56.5L40 67.5L48 56.5"
          fill={palette.accent}
          stroke="var(--landing-ink)"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <line
          x1="40"
          y1="67.5"
          x2="40"
          y2="80"
          stroke="var(--landing-ink)"
          strokeWidth="1.6"
        />

        {/* Leher */}
        <rect
          x="34.5"
          y="46.5"
          width="11"
          height="12"
          rx="4.5"
          fill="var(--landing-cream)"
          stroke="var(--landing-ink)"
          strokeWidth="2"
        />
        <path
          d="M35.5 50.5C38 52.5 42 52.5 44.5 50.5"
          stroke="var(--landing-wood)"
          strokeOpacity="0.35"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Telinga */}
        <circle
          cx="23.5"
          cy="36.5"
          r="3.8"
          fill="var(--landing-cream)"
          stroke="var(--landing-ink)"
          strokeWidth="1.9"
        />
        <circle
          cx="56.5"
          cy="36.5"
          r="3.8"
          fill="var(--landing-cream)"
          stroke="var(--landing-ink)"
          strokeWidth="1.9"
        />

        {/* Wajah */}
        <rect
          x="24.5"
          y="18.5"
          width="31"
          height="33"
          rx="15"
          fill="var(--landing-cream)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />

        {/* Rambut sesuai variasi */}
        {palette.hairStyle === 0 && (
          <path
            d="M23.5 33.5C22.5 22 29.5 14 40.5 14C51 14 57.5 21 56.5 33.5C54 27 49.5 24 44 24.5C38 25 33 23 28.5 26C26 27.6 24.8 30.2 23.5 33.5Z"
            fill={palette.hair}
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        )}
        {palette.hairStyle === 1 && (
          <path
            d="M23 34C21.5 21.5 28.5 12.5 41 13C51.5 13.4 58.5 21 57 34C54.8 27 51 22.8 45.2 22.5C40.5 22.2 37.5 25.5 32.5 24.8C27.8 24.2 25.4 28.8 23 34Z"
            fill={palette.hair}
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        )}
        {palette.hairStyle === 2 && (
          <path
            d="M24 33C23 23 28 15 39.5 14.5C47 14.2 52.5 16.5 55.5 21.5C57.5 25 57.2 29.5 56 33C53.5 26 48 23.5 40 23.5C32 23.5 26.5 26 24 33Z"
            fill={palette.hair}
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        )}
        {palette.hairStyle === 3 && (
          <path
            d="M23.5 34C22 23 28 14 40 14C52 14 58 23 56.5 34C53.5 28 48.5 25.5 43.5 23.5C40 26.5 34 25.5 29.5 26.5C26.8 27.2 25.2 30.5 23.5 34Z"
            fill={palette.hair}
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        )}

        {/* Alis */}
        <path
          d="M30.5 31.5C32 30.2 34.5 30.2 36 31.2"
          stroke="var(--landing-ink)"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M44 31.2C45.5 30.2 48 30.2 49.5 31.5"
          stroke="var(--landing-ink)"
          strokeWidth="1.7"
          strokeLinecap="round"
        />

        {/* Mata */}
        <circle cx="33.5" cy="35.5" r="2" fill="var(--landing-ink)" />
        <circle cx="46.5" cy="35.5" r="2" fill="var(--landing-ink)" />

        {/* Kacamata opsional */}
        {palette.glasses && (
          <g
            stroke="var(--landing-ink)"
            strokeWidth="1.5"
            fill="var(--landing-cream)"
            fillOpacity="0.18"
          >
            <circle cx="33.5" cy="35.8" r="5" />
            <circle cx="46.5" cy="35.8" r="5" />
            <line x1="38.5" y1="35.8" x2="41.5" y2="35.8" />
          </g>
        )}

        {/* Rona pipi hangat */}
        <ellipse
          cx="29.5"
          cy="40.8"
          rx="2.6"
          ry="1.5"
          fill="var(--landing-burgundy)"
          fillOpacity="0.14"
        />
        <ellipse
          cx="50.5"
          cy="40.8"
          rx="2.6"
          ry="1.5"
          fill="var(--landing-burgundy)"
          fillOpacity="0.14"
        />

        {/* Senyum hangat */}
        <path
          d="M36 43.2C37.8 45.2 42.2 45.2 44 43.2"
          stroke="var(--landing-ink)"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function FemalePortraitSvg({
  variant,
  clipId,
}: {
  variant: number;
  clipId: string;
}) {
  const palette = FEMALE_PALETTES[variant] ?? FEMALE_PALETTES[0];

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className="block size-full select-none"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="40" cy="40" r="39" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Latar kertas hangat */}
        <rect width="80" height="80" fill={palette.backdrop} />
        <circle
          cx="40"
          cy="34"
          r="26"
          fill={palette.halo}
          fillOpacity="0.22"
        />

        {/* Bahu & busana luar */}
        <path
          d="M12 82C14 64 24.5 56 40 56C55.5 56 66 64 68 82H12Z"
          fill={palette.outfit}
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Siluet hijab utama mengalir ke bahu */}
        <path
          d="M19 42C19 22 27.5 13 40 13C52.5 13 61 22 61 42C61 52 63.5 60 65.5 69C57.5 73 49 75.5 40 75.5C31 75.5 22.5 73 14.5 69C16.5 60 19 52 19 42Z"
          fill={palette.hijab}
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Lipatan kain hijab halus */}
        {palette.drapeStyle % 2 === 0 ? (
          <path
            d="M23.5 56C31 61 46 62 57.5 55.5"
            stroke="var(--landing-ink)"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M24 53C33 64 49 63 58 52"
            stroke="var(--landing-ink)"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}

        {/* Inner/ciput hijab */}
        <path
          d="M25.5 34C26 23.5 31.8 18.5 40 18.5C48.2 18.5 54 23.5 54.5 34"
          fill={palette.hijabInner}
          stroke="var(--landing-ink)"
          strokeWidth="1.8"
        />

        {/* Wajah */}
        <path
          d="M26 35.5C26 26.2 31.8 22.2 40 22.2C48.2 22.2 54 26.2 54 35.5C54 44.8 48 51.2 40 51.2C32 51.2 26 44.8 26 35.5Z"
          fill="var(--landing-cream)"
          stroke="var(--landing-ink)"
          strokeWidth="2.1"
        />

        {/* Pin / bros hijab kecil */}
        <circle
          cx="40"
          cy="55.2"
          r="2.4"
          fill={palette.pin}
          stroke="var(--landing-ink)"
          strokeWidth="1.3"
        />

        {/* Alis halus */}
        <path
          d="M31 32C32.4 30.8 34.8 30.8 36 31.8"
          stroke="var(--landing-ink)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M44 31.8C45.2 30.8 47.6 30.8 49 32"
          stroke="var(--landing-ink)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Mata dengan aksen bulu mata lembut */}
        <circle cx="33.8" cy="36" r="2" fill="var(--landing-ink)" />
        <path
          d="M31.6 34.8L30.5 34"
          stroke="var(--landing-ink)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <circle cx="46.2" cy="36" r="2" fill="var(--landing-ink)" />
        <path
          d="M48.4 34.8L49.5 34"
          stroke="var(--landing-ink)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Kacamata opsional */}
        {palette.glasses && (
          <g
            stroke="var(--landing-ink)"
            strokeWidth="1.45"
            fill="var(--landing-cream)"
            fillOpacity="0.18"
          >
            <circle cx="33.8" cy="36.2" r="4.8" />
            <circle cx="46.2" cy="36.2" r="4.8" />
            <line x1="38.6" y1="36.2" x2="41.4" y2="36.2" />
          </g>
        )}

        {/* Rona pipi hangat */}
        <ellipse
          cx="30.2"
          cy="41"
          rx="2.7"
          ry="1.6"
          fill="var(--landing-burgundy)"
          fillOpacity="0.16"
        />
        <ellipse
          cx="49.8"
          cy="41"
          rx="2.7"
          ry="1.6"
          fill="var(--landing-burgundy)"
          fillOpacity="0.16"
        />

        {/* Senyum lembut */}
        <path
          d="M36.3 43.4C38 45.3 42 45.3 43.7 43.4"
          stroke="var(--landing-ink)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function MemberGenderAvatar({
  slug,
  name,
  gender,
  avatarUrl,
  size = "md",
  className,
}: MemberGenderAvatarProps) {
  const reactId = useId();
  const clipId = `kabinet-avatar-${reactId.replace(/:/g, "")}`;
  const variant = getAvatarVariantIndex(
    slug,
    gender === "male" ? MALE_PALETTES.length : FEMALE_PALETTES.length,
  );

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden rounded-full border border-landing-border bg-landing-cream-soft",
        SIZE_CLASSES[size],
        className,
      )}
    >
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={name}
          referrerPolicy="no-referrer"
          className="size-full object-cover"
        />
      ) : gender === "female" ? (
        <FemalePortraitSvg variant={variant} clipId={clipId} />
      ) : (
        <MalePortraitSvg variant={variant} clipId={clipId} />
      )}
    </span>
  );
}
