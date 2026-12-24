"use client";

import { motion } from "motion/react";

type DivisionEmblemBadgeProps = {
  slug: string;
  className?: string;
};

/**
 * Emblem mini vektor 2D unik per unit (Presidium & 9 departemen),
 * selaras dengan gaya flat-vector + outline ink pada section kabinet landing.
 */
export function DivisionEmblemBadge({
  slug,
  className = "size-8",
}: DivisionEmblemBadgeProps) {
  return (
    <svg
      viewBox="-18 -18 36 36"
      fill="none"
      aria-hidden="true"
      className={`block shrink-0 select-none ${className}`}
    >
      {slug === "presidium" || slug === "bph" ? (
        <g>
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <circle
            cx="0"
            cy="0"
            r="10.5"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="1.5"
          />
          <path
            d="M0 -7.5L3 0L0 7.5L-3 0Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="0" r="1.8" fill="var(--landing-lamp-bright)" />
        </g>
      ) : slug === "sekretaris" ? (
        <g>
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <rect
            x="-8.5"
            y="-9"
            width="14"
            height="18"
            rx="2.5"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="1.6"
          />
          <line
            x1="-5.2"
            y1="-4.5"
            x2="2.2"
            y2="-4.5"
            stroke="var(--landing-ink)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <line
            x1="-5.2"
            y1="-0.5"
            x2="2.2"
            y2="-0.5"
            stroke="var(--landing-wood)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M2.5 5.5L9.5 -4.5L11.5 -3L4.5 7L2 8Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </g>
      ) : slug === "keuangan-ekonomi" ? (
        <g>
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <rect
            x="-9.5"
            y="-7"
            width="14.5"
            height="16"
            rx="2.6"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="1.7"
          />
          <rect
            x="-6"
            y="-3.5"
            width="7.5"
            height="2.4"
            rx="1.2"
            fill="var(--landing-cream)"
          />
          <circle
            cx="6"
            cy="4.5"
            r="5.2"
            fill="var(--landing-lamp-bright)"
            stroke="var(--landing-ink)"
            strokeWidth="1.6"
          />
          <path
            d="M4.2 4.5L5.5 5.8L8 3.2"
            stroke="var(--landing-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : slug === "akademik-pelajar" ? (
        <g>
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <path
            d="M-10 -5.5C-6 -7 -2 -6 0 -3.5C2 -6 6 -7 10 -5.5V7C6 5.8 2 6.5 0 8.2C-2 6.5 -6 5.8 -10 7V-5.5Z"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M0 -3.5V8.2" stroke="var(--landing-ink)" strokeWidth="1.6" />
          <path
            d="M3.5 -6.2H7V0.5L5.25 -1L3.5 0.5V-6.2Z"
            fill="var(--landing-burgundy)"
          />
        </g>
      ) : slug === "agama" ? (
        <g>
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <path
            d="M3.5 -8.5C-2.5 -8.5 -7.5 -4 -7.5 1.5C-7.5 6.8 -3 10 2.5 10C5.5 10 8 8.8 9.6 6.8C5.4 7.5 1.5 4.4 1.5 -0.2C1.5 -4.2 3.2 -6.8 6 -8.1C5.2 -8.4 4.3 -8.5 3.5 -8.5Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M6.8 -4.8L7.7 -2.4L10.1 -1.5L7.7 -0.6L6.8 1.8L5.9 -0.6L3.5 -1.5L5.9 -2.4Z"
            fill="var(--landing-lamp-bright)"
            stroke="var(--landing-ink)"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </g>
      ) : slug === "advokasi" ? (
        <g>
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <path
            d="M0 -9.5L8 -6V0.5C8 5.2 4.6 8.6 0 10.2C-4.6 8.6 -8 5.2 -8 0.5V-6L0 -9.5Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M-3.4 0.4L-1 2.8L3.8 -2.2"
            stroke="var(--landing-cream)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : slug === "media-kreatif" ? (
        <g>
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <rect
            x="-10"
            y="-5.5"
            width="20"
            height="13.5"
            rx="3.2"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="1.7"
          />
          <path
            d="M-4.5 -5.5L-2.8 -8.5H2.8L4.5 -5.5"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle
            cx="0"
            cy="1.2"
            r="4.5"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="1.5"
          />
          <circle cx="0" cy="1.2" r="1.8" fill="var(--landing-lamp-bright)" />
        </g>
      ) : slug === "bmb" ? (
        <g>
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <path
            d="M0 -10.5L2.8 -3L10.5 -0.2L2.8 2.8L0 10.5L-2.8 2.8L-10.5 -0.2L-2.8 -3Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="0" r="2.6" fill="var(--landing-lamp-bright)" />
        </g>
      ) : slug === "jk" ? (
        <g>
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <rect
            x="-10"
            y="-6.5"
            width="20"
            height="13.5"
            rx="2.8"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="1.7"
          />
          <path
            d="M-9.5 -5.5L0 1.5L9.5 -5.5"
            stroke="var(--landing-ink)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="0"
            cy="1.8"
            r="3.2"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="1.3"
          />
        </g>
      ) : (
        /* psdm */
        <g>
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <path
            d="M-5.5 3.5H5.5L4.2 10H-4.2L-5.5 3.5Z"
            fill="var(--landing-wood)"
            stroke="var(--landing-ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M0 3.5V-3"
            stroke="var(--landing-ink)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M0 -1C0 -6.5 4.2 -9.5 9 -9C8.8 -3.8 4.8 -0.8 0 -1Z"
            fill="var(--landing-leaf)"
            stroke="var(--landing-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M0 0.5C0 -4 -3.8 -6.8 -8.2 -6.2C-8 -1.5 -4.4 0.8 0 0.5Z"
            fill="var(--landing-leaf-bright)"
            stroke="var(--landing-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}

type FlankVectorProps = {
  reduced: boolean;
};

/**
 * Aksen vektor 2D beranimasi interaktif di sisi kiri Presidium (pesawat kertas + daun laurel).
 */
export function OrganigramLeftFlankVector({ reduced }: FlankVectorProps) {
  return (
    <motion.div
      aria-hidden="true"
      whileHover={reduced ? undefined : { scale: 1.07, rotate: -3 }}
      transition={{ type: "spring", stiffness: 360, damping: 18 }}
      className="hidden shrink-0 select-none md:block"
    >
      <svg
        viewBox="0 0 180 124"
        fill="none"
        className="h-auto w-36 overflow-visible lg:w-44"
      >
        <motion.path
          d="M 10 92 C 36 58, 68 44, 108 42"
          stroke="var(--landing-fg)"
          strokeOpacity="0.24"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeDasharray="3 6"
          animate={reduced ? undefined : { strokeDashoffset: [0, -36] }}
          transition={
            reduced
              ? undefined
              : { duration: 4.4, repeat: Infinity, ease: "linear" }
          }
        />

        <motion.g
          animate={reduced ? undefined : { y: [-3.5, 3.5, -3.5], rotate: [-2, 2, -2] }}
          style={{ transformOrigin: "112px 38px" }}
          transition={
            reduced
              ? undefined
              : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <path
            d="M 94 34 L 132 22 L 118 52 L 108 40 L 94 34 Z"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M 108 40 L 132 22"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.g>

        <motion.g
          style={{ transformOrigin: "54px 96px" }}
          animate={reduced ? undefined : { rotate: [-4, 3, -4] }}
          transition={
            reduced
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <path
            d="M 54 96 C 42 86, 40 72, 54 66 C 64 74, 64 86, 54 96 Z"
            fill="var(--landing-leaf)"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 54 96 C 64 98, 76 92, 78 80 C 68 78, 58 86, 54 96 Z"
            fill="var(--landing-leaf-bright)"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </motion.g>

        <motion.path
          d="M 154 74 L 156 79.4 L 161.4 81.4 L 156 83.4 L 154 88.8 L 152 83.4 L 146.6 81.4 L 152 79.4 Z"
          fill="var(--landing-lamp-glow)"
          style={{ transformOrigin: "154px 81.4px" }}
          animate={
            reduced
              ? undefined
              : { scale: [0.8, 1.18, 0.8], opacity: [0.45, 1, 0.45] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
          }
        />
        <motion.circle
          cx="26"
          cy="34"
          r="2.8"
          fill="var(--landing-leaf-light)"
          animate={reduced ? undefined : { opacity: [0.4, 0.95, 0.4] }}
          transition={
            reduced
              ? undefined
              : { duration: 3, delay: 0.4, repeat: Infinity, ease: "easeInOut" }
          }
        />
      </svg>
    </motion.div>
  );
}

/**
 * Aksen vektor 2D beranimasi interaktif di sisi kanan Presidium (amplop segel lilin + tunas pot).
 */
export function OrganigramRightFlankVector({ reduced }: FlankVectorProps) {
  return (
    <motion.div
      aria-hidden="true"
      whileHover={reduced ? undefined : { scale: 1.07, rotate: 3 }}
      transition={{ type: "spring", stiffness: 360, damping: 18 }}
      className="hidden shrink-0 select-none md:block"
    >
      <svg
        viewBox="0 0 180 124"
        fill="none"
        className="h-auto w-36 overflow-visible lg:w-44"
      >
        <motion.path
          d="M 168 90 C 142 60, 110 46, 74 44"
          stroke="var(--landing-fg)"
          strokeOpacity="0.24"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeDasharray="3 6"
          animate={reduced ? undefined : { strokeDashoffset: [0, 36] }}
          transition={
            reduced
              ? undefined
              : { duration: 4.6, repeat: Infinity, ease: "linear" }
          }
        />

        <motion.g
          animate={reduced ? undefined : { y: [3, -3.5, 3], rotate: [2, -2, 2] }}
          style={{ transformOrigin: "76px 44px" }}
          transition={
            reduced
              ? undefined
              : {
                  duration: 3.9,
                  delay: 0.25,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <g transform="rotate(6 76 44)">
            <rect
              x="48"
              y="26"
              width="56"
              height="36"
              rx="8"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.1"
            />
            <path
              d="M 50 31 L 76 46 L 102 31"
              stroke="var(--landing-ink)"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="76"
              cy="46"
              r="6.5"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="1.8"
            />
          </g>
        </motion.g>

        <g transform="translate(114, 62)">
          <motion.g
            style={{ transformOrigin: "20px 26px" }}
            animate={reduced ? undefined : { rotate: [-3, 3, -3] }}
            transition={
              reduced
                ? undefined
                : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d="M 20 26 V 12"
              stroke="var(--landing-ink)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 20 17 C 20 9, 26 5, 33 6 C 32.5 13, 27 17, 20 17 Z"
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M 20 19.5 C 20 13, 14 9, 8 10.5 C 8.5 16.5, 13.5 20, 20 19.5 Z"
              fill="var(--landing-leaf-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </motion.g>
          <path
            d="M 10 26 H 30 L 28 41 H 12 L 10 26 Z"
            fill="var(--landing-wood)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect
            x="8.5"
            y="23.5"
            width="23"
            height="5"
            rx="2.5"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
          />
        </g>

        <motion.path
          d="M 26 76 L 28 81.2 L 33.2 83.2 L 28 85.2 L 26 90.4 L 24 85.2 L 18.8 83.2 L 24 81.2 Z"
          fill="var(--landing-leaf-light)"
          style={{ transformOrigin: "26px 83.2px" }}
          animate={
            reduced
              ? undefined
              : { scale: [0.8, 1.18, 0.8], opacity: [0.45, 1, 0.45] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 3.1, delay: 0.3, repeat: Infinity, ease: "easeInOut" }
          }
        />
        <motion.circle
          cx="154"
          cy="30"
          r="2.8"
          fill="var(--landing-lamp-glow)"
          animate={reduced ? undefined : { opacity: [0.4, 0.95, 0.4] }}
          transition={
            reduced
              ? undefined
              : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
          }
        />
      </svg>
    </motion.div>
  );
}

type PrimaryTrunkCablesProps = {
  activeCol: 0 | 1 | 2 | null;
  isPresidiumActive: boolean;
  activeMobileSide: 0 | 1 | null;
  reduced: boolean;
};

const DESKTOP_TRUNK_PATHS = [
  { col: 0 as const, d: "M 450 8 C 450 56, 150 28, 150 82", portX: 150 },
  { col: 1 as const, d: "M 450 8 C 462 34, 438 56, 450 82", portX: 450 },
  { col: 2 as const, d: "M 450 8 C 450 56, 750 28, 750 82", portX: 750 },
];

const DESKTOP_PEER_ARCHES = [
  { id: "peer-l-c", cols: [0, 1], d: "M 150 82 C 245 54, 355 54, 450 82" },
  { id: "peer-c-r", cols: [1, 2], d: "M 450 82 C 545 54, 655 54, 750 82" },
];

const MOBILE_TRUNK_PATHS = [
  { side: 0 as const, d: "M 180 8 C 180 42, 90 26, 90 64", portX: 90 },
  { side: 1 as const, d: "M 180 8 C 180 42, 270 26, 270 64", portX: 270 },
];

/**
 * Kabel kurva S organik + pulsa cahaya & riak port aktif dari Presidium ke 9 departemen.
 */
export function OrganigramPrimaryCables({
  activeCol,
  isPresidiumActive,
  reduced,
  activeMobileSide,
}: PrimaryTrunkCablesProps) {
  return (
    <div aria-hidden="true" className="w-full select-none">
      {/* DESKTOP / TABLET (3 kolom) */}
      <svg
        viewBox="0 0 900 90"
        fill="none"
        className="hidden h-[76px] w-full overflow-visible sm:block md:h-[88px]"
      >
        {DESKTOP_PEER_ARCHES.map((arch) => {
          const isLinked =
            isPresidiumActive ||
            (activeCol !== null && arch.cols.includes(activeCol));
          return (
            <path
              key={arch.id}
              d={arch.d}
              stroke={
                isLinked ? "var(--landing-lamp-glow)" : "var(--landing-fg)"
              }
              strokeOpacity={isLinked ? 0.52 : 0.16}
              strokeWidth={isLinked ? 1.8 : 1.3}
              strokeDasharray="4 6"
              strokeLinecap="round"
              style={{ transition: "stroke-opacity 280ms ease" }}
            />
          );
        })}

        {DESKTOP_TRUNK_PATHS.map((branch) => {
          const isActive = isPresidiumActive || activeCol === branch.col;
          return (
            <g key={branch.col}>
              <path
                d={branch.d}
                stroke={
                  isActive ? "var(--landing-burgundy)" : "var(--landing-fg)"
                }
                strokeOpacity={isActive ? 0.92 : 0.22}
                strokeWidth={isActive ? 2.6 : 1.5}
                strokeLinecap="round"
                style={{
                  transition:
                    "stroke-opacity 260ms ease, stroke-width 260ms ease",
                }}
              />
              {isActive && !reduced && (
                <motion.path
                  key={`desktop-flow-${branch.col}-${activeCol ?? "presidium"}`}
                  d={branch.d}
                  stroke="var(--landing-lamp-glow)"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeDasharray="24 280"
                  initial={{ strokeDashoffset: 304 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    duration: isPresidiumActive ? 1.75 : 1.35,
                    delay: isPresidiumActive ? branch.col * 0.18 : 0,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}
              {isActive && !reduced && (
                <motion.circle
                  cx={branch.portX}
                  cy={82}
                  r={4.5}
                  fill="none"
                  stroke="var(--landing-lamp-glow)"
                  strokeWidth="1.5"
                  animate={{ r: [4.5, 11], opacity: [0.75, 0] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              )}
              <circle
                cx={branch.portX}
                cy={82}
                r={isActive ? 4.6 : 3}
                fill={
                  isActive
                    ? "var(--landing-lamp-bright)"
                    : "var(--landing-cream)"
                }
                stroke="var(--landing-ink)"
                strokeWidth="1.7"
              />
            </g>
          );
        })}

        {/* Port pusat di bawah Presidium */}
        {!reduced && (
          <motion.circle
            cx={450}
            cy={8}
            r={5}
            fill="none"
            stroke="var(--landing-lamp-glow)"
            strokeWidth="1.5"
            animate={{ r: [5, 12], opacity: [0.7, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <circle
          cx={450}
          cy={8}
          r={5}
          fill="var(--landing-lamp-bright)"
          stroke="var(--landing-ink)"
          strokeWidth="1.8"
        />
      </svg>

      {/* MOBILE (2 kolom) */}
      <svg
        viewBox="0 0 360 72"
        fill="none"
        className="block h-[58px] w-full overflow-visible sm:hidden"
      >
        <path
          d="M 90 64 C 138 46, 222 46, 270 64"
          stroke="var(--landing-fg)"
          strokeOpacity="0.18"
          strokeWidth="1.4"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
        {MOBILE_TRUNK_PATHS.map((branch) => {
          const isActive = isPresidiumActive || activeMobileSide === branch.side;
          return (
            <g key={branch.side}>
              <path
                d={branch.d}
                stroke={
                  isActive ? "var(--landing-burgundy)" : "var(--landing-fg)"
                }
                strokeOpacity={isActive ? 0.92 : 0.22}
                strokeWidth={isActive ? 2.4 : 1.5}
                strokeLinecap="round"
              />
              {isActive && !reduced && (
                <motion.path
                  key={`mobile-flow-${branch.side}-${activeMobileSide ?? "presidium"}`}
                  d={branch.d}
                  stroke="var(--landing-lamp-glow)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeDasharray="18 220"
                  initial={{ strokeDashoffset: 238 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    duration: 1.35,
                    delay: isPresidiumActive ? branch.side * 0.2 : 0,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}
              <circle
                cx={branch.portX}
                cy={64}
                r={isActive ? 4.2 : 2.8}
                fill={
                  isActive
                    ? "var(--landing-lamp-bright)"
                    : "var(--landing-cream)"
                }
                stroke="var(--landing-ink)"
                strokeWidth="1.6"
              />
            </g>
          );
        })}

        <circle
          cx={180}
          cy={8}
          r={4.4}
          fill="var(--landing-lamp-bright)"
          stroke="var(--landing-ink)"
          strokeWidth="1.7"
        />
      </svg>
    </div>
  );
}

type RowRelayCablesProps = {
  activeCol: 0 | 1 | 2 | null;
  reduced: boolean;
  rowKey: string;
};

const ROW_COLUMNS = [
  { col: 0 as const, x: 150, sway: -10 },
  { col: 1 as const, x: 450, sway: 10 },
  { col: 2 as const, x: 750, sway: -10 },
];

/**
 * Kabel kurva S lembut antar baris departemen (Baris 1 → Baris 2 → Baris 3).
 */
export function OrganigramRowCables({
  activeCol,
  reduced,
  rowKey,
}: RowRelayCablesProps) {
  return (
    <svg
      viewBox="0 0 900 38"
      fill="none"
      aria-hidden="true"
      className="hidden h-[30px] w-full overflow-visible select-none sm:block md:h-[36px]"
    >
      <path
        d="M 150 19 C 250 10, 350 10, 450 19 C 550 28, 650 28, 750 19"
        stroke="var(--landing-fg)"
        strokeOpacity="0.14"
        strokeWidth="1.25"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />

      {ROW_COLUMNS.map(({ col, x, sway }) => {
        const isActive = activeCol === col;
        const d = `M ${x} 2 C ${x + sway} 12, ${x - sway} 26, ${x} 36`;

        return (
          <g key={`${rowKey}-${col}`}>
            <path
              d={d}
              stroke={
                isActive ? "var(--landing-burgundy)" : "var(--landing-fg)"
              }
              strokeOpacity={isActive ? 0.92 : 0.2}
              strokeWidth={isActive ? 2.5 : 1.45}
              strokeLinecap="round"
              style={{
                transition: "stroke-opacity 260ms ease, stroke-width 260ms ease",
              }}
            />
            {isActive && !reduced && (
              <motion.path
                key={`relay-${rowKey}-${col}`}
                d={d}
                stroke="var(--landing-lamp-glow)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="14 66"
                initial={{ strokeDashoffset: 80 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{
                  duration: 1.05,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
            <circle
              cx={x}
              cy={36}
              r={isActive ? 4 : 2.6}
              fill={
                isActive
                  ? "var(--landing-lamp-bright)"
                  : "var(--landing-cream)"
              }
              stroke="var(--landing-ink)"
              strokeWidth="1.5"
            />
          </g>
        );
      })}
    </svg>
  );
}
