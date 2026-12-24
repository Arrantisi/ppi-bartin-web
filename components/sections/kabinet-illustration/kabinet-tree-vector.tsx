"use client";

import type { KeyboardEvent } from "react";
import { motion } from "motion/react";
import type { TKabinetDivision } from "@/types/kabinet";

type NodeBox = {
  cx: number;
  cy: number;
  tilt: number;
  branchPath: string;
  portX: number;
  portY: number;
};

type MobileNodeBox = {
  cx: number;
  cy: number;
  w: number;
  h: number;
  tilt: number;
  branchPath: string;
  portX: number;
  portY: number;
};

type PeerArc = {
  id: string;
  from: number;
  to: number;
  d: string;
};

const NODE_W = 192;
const NODE_H = 54;
const HUB = { cx: 480, cy: 252 };

// Desktop: 10 lini kabinet (Presidium + 9 departemen) dalam komposisi kanopi simetris (viewBox 960x510)
const DESKTOP_NODES: NodeBox[] = [
  {
    // 01 Presidium (puncak atas)
    cx: 480,
    cy: 50,
    tilt: 0,
    branchPath: "M 480 194 C 480 150, 480 120, 480 77",
    portX: 480,
    portY: 77,
  },
  {
    // 02 Sekretaris (kiri atas)
    cx: 204,
    cy: 112,
    tilt: -1.3,
    branchPath: "M 426 226 C 362 218, 360 112, 300 112",
    portX: 300,
    portY: 112,
  },
  {
    // 03 Keuangan (kanan atas)
    cx: 756,
    cy: 112,
    tilt: 1.3,
    branchPath: "M 534 226 C 598 218, 600 112, 660 112",
    portX: 660,
    portY: 112,
  },
  {
    // 04 Akademik (kiri tengah-atas)
    cx: 120,
    cy: 208,
    tilt: 0.9,
    branchPath: "M 422 242 C 344 238, 286 208, 216 208",
    portX: 216,
    portY: 208,
  },
  {
    // 05 Agama (kanan tengah-atas)
    cx: 840,
    cy: 208,
    tilt: -0.9,
    branchPath: "M 538 242 C 616 238, 674 208, 744 208",
    portX: 744,
    portY: 208,
  },
  {
    // 06 Advokasi (kiri tengah-bawah)
    cx: 120,
    cy: 304,
    tilt: -0.9,
    branchPath: "M 422 264 C 344 268, 286 304, 216 304",
    portX: 216,
    portY: 304,
  },
  {
    // 07 PSDM (kanan tengah-bawah)
    cx: 840,
    cy: 304,
    tilt: 0.9,
    branchPath: "M 538 264 C 616 268, 674 304, 744 304",
    portX: 744,
    portY: 304,
  },
  {
    // 08 Media Kreatif (kiri bawah)
    cx: 204,
    cy: 400,
    tilt: 1.2,
    branchPath: "M 432 282 C 366 294, 362 400, 300 400",
    portX: 300,
    portY: 400,
  },
  {
    // 09 BMB (kanan bawah)
    cx: 756,
    cy: 400,
    tilt: -1.2,
    branchPath: "M 528 282 C 594 294, 598 400, 660 400",
    portX: 660,
    portY: 400,
  },
  {
    // 10 JK (jangkar bawah tengah)
    cx: 480,
    cy: 454,
    tilt: 0,
    branchPath: "M 480 317 C 480 360, 480 390, 480 427",
    portX: 480,
    portY: 427,
  },
];

const DESKTOP_PEER_ARCS: PeerArc[] = [
  { id: "arch-top-left", from: 1, to: 0, d: "M 204 85 C 242 48, 306 48, 384 50" },
  { id: "arch-top-right", from: 0, to: 2, d: "M 576 50 C 654 48, 718 48, 756 85" },
  { id: "wing-left-1", from: 1, to: 3, d: "M 150 139 C 130 154, 120 166, 120 181" },
  { id: "wing-left-2", from: 3, to: 5, d: "M 120 235 C 114 252, 114 260, 120 277" },
  { id: "wing-left-3", from: 5, to: 7, d: "M 120 331 C 120 348, 132 362, 154 373" },
  { id: "wing-right-1", from: 2, to: 4, d: "M 810 139 C 830 154, 840 166, 840 181" },
  { id: "wing-right-2", from: 4, to: 6, d: "M 840 235 C 846 252, 846 260, 840 277" },
  { id: "wing-right-3", from: 6, to: 8, d: "M 840 331 C 840 348, 828 362, 806 373" },
  { id: "arch-bottom-left", from: 7, to: 9, d: "M 204 427 C 242 456, 306 456, 384 454" },
  { id: "arch-bottom-right", from: 9, to: 8, d: "M 576 454 C 654 456, 718 456, 756 427" },
];

// Mobile: pohon vertikal 1:1 untuk 10 lini (viewBox 360x698)
const MOBILE_HUB = { cx: 180, cy: 56 };

const MOBILE_NODES: MobileNodeBox[] = [
  {
    // 01 Presidium (puncak di bawah pusat PPI Bartın)
    cx: 180,
    cy: 164,
    w: 224,
    h: 54,
    tilt: 0,
    branchPath: "M 180 108 C 180 120, 180 128, 180 137",
    portX: 180,
    portY: 137,
  },
  {
    // 02 Sekretaris (kiri baris 1)
    cx: 86,
    cy: 248,
    w: 162,
    h: 58,
    tilt: -0.8,
    branchPath: "M 180 191 C 180 208, 154 206, 134 219",
    portX: 134,
    portY: 219,
  },
  {
    // 03 Keuangan (kanan baris 1)
    cx: 274,
    cy: 248,
    w: 162,
    h: 58,
    tilt: 0.8,
    branchPath: "M 180 191 C 180 208, 206 206, 226 219",
    portX: 226,
    portY: 219,
  },
  {
    // 04 Akademik (kiri baris 2)
    cx: 86,
    cy: 332,
    w: 162,
    h: 58,
    tilt: 0.8,
    branchPath: "M 180 191 L 180 284 C 180 298, 154 292, 134 303",
    portX: 134,
    portY: 303,
  },
  {
    // 05 Agama (kanan baris 2)
    cx: 274,
    cy: 332,
    w: 162,
    h: 58,
    tilt: -0.8,
    branchPath: "M 180 191 L 180 284 C 180 298, 206 292, 226 303",
    portX: 226,
    portY: 303,
  },
  {
    // 06 Advokasi (kiri baris 3)
    cx: 86,
    cy: 416,
    w: 162,
    h: 58,
    tilt: -0.8,
    branchPath: "M 180 191 L 180 368 C 180 382, 154 376, 134 387",
    portX: 134,
    portY: 387,
  },
  {
    // 07 PSDM (kanan baris 3)
    cx: 274,
    cy: 416,
    w: 162,
    h: 58,
    tilt: 0.8,
    branchPath: "M 180 191 L 180 368 C 180 382, 206 376, 226 387",
    portX: 226,
    portY: 387,
  },
  {
    // 08 Media Kreatif (kiri baris 4)
    cx: 86,
    cy: 500,
    w: 162,
    h: 58,
    tilt: 0.8,
    branchPath: "M 180 191 L 180 452 C 180 466, 154 460, 134 471",
    portX: 134,
    portY: 471,
  },
  {
    // 09 BMB (kanan baris 4)
    cx: 274,
    cy: 500,
    w: 162,
    h: 58,
    tilt: -0.8,
    branchPath: "M 180 191 L 180 452 C 180 466, 206 460, 226 471",
    portX: 226,
    portY: 471,
  },
  {
    // 10 JK (jangkar bawah tengah)
    cx: 180,
    cy: 588,
    w: 224,
    h: 54,
    tilt: 0,
    branchPath: "M 180 191 L 180 561",
    portX: 180,
    portY: 561,
  },
];

const MOBILE_PEER_ARCS: PeerArc[] = [
  { id: "m-top-left", from: 0, to: 1, d: "M 68 164 C 46 172, 44 192, 52 219" },
  { id: "m-top-right", from: 0, to: 2, d: "M 292 164 C 314 172, 316 192, 308 219" },
  { id: "m-left-1", from: 1, to: 3, d: "M 52 277 C 44 289, 44 291, 52 303" },
  { id: "m-left-2", from: 3, to: 5, d: "M 52 361 C 44 373, 44 375, 52 387" },
  { id: "m-left-3", from: 5, to: 7, d: "M 52 445 C 44 457, 44 459, 52 471" },
  { id: "m-right-1", from: 2, to: 4, d: "M 308 277 C 316 289, 316 291, 308 303" },
  { id: "m-right-2", from: 4, to: 6, d: "M 308 361 C 316 373, 316 375, 308 387" },
  { id: "m-right-3", from: 6, to: 8, d: "M 308 445 C 316 457, 316 459, 308 471" },
  { id: "m-bottom-left", from: 7, to: 9, d: "M 52 529 C 46 558, 52 580, 68 588" },
  { id: "m-bottom-right", from: 8, to: 9, d: "M 308 529 C 314 558, 308 580, 292 588" },
];

/**
 * Ilustrasi mini vektor 2D berwarna khas landing page PPI Bartın (flat vector + outline ink)
 */
function DivisionMiniIllustration({ slug }: { slug: string }) {
  switch (slug) {
    case "presidium":
    case "bph":
      return (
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
      );

    case "sekretaris":
      return (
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
          <line
            x1="-5.2"
            y1="3.5"
            x2="0"
            y2="3.5"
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
      );

    case "keuangan-ekonomi":
      return (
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
          <rect
            x="-6"
            y="1"
            width="5.5"
            height="2.2"
            rx="1.1"
            fill="var(--landing-cream)"
            fillOpacity="0.7"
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
      );

    case "akademik-pelajar":
      return (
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
          <line
            x1="-7"
            y1="-1.5"
            x2="-2.5"
            y2="-1"
            stroke="var(--landing-wood)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <line
            x1="-7"
            y1="2"
            x2="-3"
            y2="2.4"
            stroke="var(--landing-leaf)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      );

    case "agama":
      return (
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
      );

    case "advokasi":
      return (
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
      );

    case "media-kreatif":
      return (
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
          <circle cx="6.2" cy="-2.2" r="1.2" fill="var(--landing-lamp-bright)" />
        </g>
      );

    case "bmb":
      return (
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
      );

    case "jk":
      return (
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
      );

    default:
      // psdm
      return (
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
      );
  }
}

type KabinetTreeVectorProps = {
  divisions: TKabinetDivision[];
  activeIndex: number;
  onSelect: (index: number) => void;
  reduced: boolean;
};

export function KabinetTreeVector({
  divisions,
  activeIndex,
  onSelect,
  reduced,
}: KabinetTreeVectorProps) {
  const handleNodeKeyDown = (
    event: KeyboardEvent<SVGGElement>,
    index: number,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(index);
    }
  };

  const activeDesktop = DESKTOP_NODES[activeIndex] ?? DESKTOP_NODES[0];
  const activeMobile = MOBILE_NODES[activeIndex] ?? MOBILE_NODES[0];

  return (
    <div className="relative mx-auto w-full max-w-4xl">
      {/* ================================================================= */}
      {/* MOBILE: Pohon Vertikal Vektor 2D (10 lini, tajam & mudah disentuh) */}
      {/* ================================================================= */}
      <svg
        viewBox="0 0 360 698"
        fill="none"
        role="img"
        aria-label="Ilustrasi vektor 2D pohon vertikal Kabinet PPI Bartın dengan Presidium dan 9 departemen yang saling terhubung"
        className="mx-auto block h-auto w-full max-w-[400px] overflow-visible select-none md:hidden"
      >
        <defs>
          <radialGradient
            id="kabinet-mobile-ambient"
            cx="50%"
            cy="50%"
            r="50%"
          >
            <stop
              offset="0%"
              stopColor="var(--landing-lamp-glow)"
              stopOpacity="0.22"
            />
            <stop
              offset="60%"
              stopColor="var(--landing-burgundy-deep)"
              stopOpacity="0.09"
            />
            <stop offset="100%" stopColor="var(--landing-bg)" stopOpacity="0" />
          </radialGradient>

          <clipPath id="kabinet-mobile-logo-clip">
            <circle cx={MOBILE_HUB.cx} cy={MOBILE_HUB.cy - 4} r="22" />
          </clipPath>
        </defs>

        {/* Pendaran hangat di belakang pusat PPI Bartın */}
        <circle
          cx={MOBILE_HUB.cx}
          cy={MOBILE_HUB.cy}
          r="98"
          fill="url(#kabinet-mobile-ambient)"
        />

        {/* Bayangan lantai vektor lembut */}
        <ellipse
          cx="180"
          cy="684"
          rx="108"
          ry="7"
          fill="var(--landing-fg)"
          fillOpacity="0.06"
        />

        {/* Dekorasi sudut atas mobile: pesawat kertas kiri & amplop segel kanan */}
        <g aria-hidden="true">
          <motion.g
            animate={reduced ? undefined : { y: [-2, 2, -2] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d="M 18 32 L 48 22 L 38 47 L 30 37 L 18 32 Z"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M 30 37 L 48 22"
              stroke="var(--landing-ink)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </motion.g>

          <motion.g
            animate={reduced ? undefined : { y: [2, -2, 2] }}
            transition={
              reduced
                ? undefined
                : { duration: 4, delay: 0.3, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <g transform="rotate(6 326 38)">
              <rect
                x="304"
                y="24"
                width="42"
                height="28"
                rx="7"
                fill="var(--landing-cream)"
                stroke="var(--landing-ink)"
                strokeWidth="1.9"
              />
              <path
                d="M 306 28 L 325 40 L 344 28"
                stroke="var(--landing-ink)"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="325"
                cy="40"
                r="5"
                fill="var(--landing-burgundy)"
                stroke="var(--landing-ink)"
                strokeWidth="1.6"
              />
            </g>
          </motion.g>

          {/* 2 Sparkle kecil */}
          {[
            { x: 58, y: 92, s: 5.5, fill: "var(--landing-lamp-glow)" },
            { x: 304, y: 92, s: 5, fill: "var(--landing-leaf-light)" },
          ].map((star, idx) => (
            <motion.path
              key={idx}
              d={`M ${star.x} ${star.y - star.s} L ${star.x + star.s * 0.28} ${star.y - star.s * 0.28} L ${star.x + star.s} ${star.y} L ${star.x + star.s * 0.28} ${star.y + star.s * 0.28} L ${star.x} ${star.y + star.s} L ${star.x - star.s * 0.28} ${star.y + star.s * 0.28} L ${star.x - star.s} ${star.y} L ${star.x - star.s * 0.28} ${star.y - star.s * 0.28} Z`}
              fill={star.fill}
              style={{ transformOrigin: `${star.x}px ${star.y}px` }}
              animate={
                reduced
                  ? undefined
                  : { scale: [0.82, 1.15, 0.82], opacity: [0.45, 0.95, 0.45] }
              }
              transition={
                reduced
                  ? undefined
                  : {
                      duration: 2.8 + idx * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            />
          ))}
        </g>

        {/* Lengkung organik penghubung antar-departemen (mobile) */}
        <g>
          {MOBILE_PEER_ARCS.map((arc) => {
            const isLinked =
              arc.from === activeIndex || arc.to === activeIndex;

            return (
              <path
                key={arc.id}
                d={arc.d}
                stroke={
                  isLinked ? "var(--landing-lamp-glow)" : "var(--landing-fg)"
                }
                strokeOpacity={isLinked ? 0.56 : 0.16}
                strokeWidth={isLinked ? 1.8 : 1.3}
                strokeDasharray="4 5"
                strokeLinecap="round"
                style={{ transition: "stroke-opacity 280ms ease" }}
              />
            );
          })}

          {/* Batang utama vertikal menopang pohon menuju akar daun bawah */}
          <path
            d="M 180 191 V 660"
            stroke="var(--landing-fg)"
            strokeOpacity="0.18"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Dua helai daun akar di dasar pohon */}
          <g transform="translate(180, 660)" aria-hidden="true">
            <path
              d="M 0 0 C 4 -7, 12 -9, 17 -5 C 12 0, 6 2, 0 0 Z"
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M 0 0 C -4 -7, -12 -9, -17 -5 C -12 0, -6 2, 0 0 Z"
              fill="var(--landing-leaf-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle
              cx="0"
              cy="0"
              r="3"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="1.5"
            />
          </g>
        </g>

        {/* Cabang organik dari batang pusat ke 10 lini (mobile) */}
        <g>
          {MOBILE_NODES.map((node, idx) => {
            const isActive = idx === activeIndex;
            return (
              <path
                key={`m-branch-${idx}`}
                d={node.branchPath}
                stroke={
                  isActive ? "var(--landing-burgundy)" : "var(--landing-fg)"
                }
                strokeOpacity={isActive ? 0.92 : 0.2}
                strokeWidth={isActive ? 2.4 : 1.4}
                strokeLinecap="round"
                style={{
                  transition:
                    "stroke-opacity 260ms ease, stroke-width 260ms ease",
                }}
              />
            );
          })}

          {!reduced && (
            <motion.path
              key={`m-flow-${activeIndex}`}
              d={activeMobile.branchPath}
              stroke="var(--landing-lamp-glow)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="18 260"
              initial={{ strokeDashoffset: 278 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {MOBILE_NODES.map((node, idx) => {
            const isActive = idx === activeIndex;
            return (
              <circle
                key={`m-port-${idx}`}
                cx={node.portX}
                cy={node.portY}
                r={isActive ? 4 : 2.8}
                fill={
                  isActive
                    ? "var(--landing-lamp-bright)"
                    : "var(--landing-cream)"
                }
                stroke="var(--landing-ink)"
                strokeWidth="1.6"
              />
            );
          })}
        </g>

        {/* Pusat Mobile: Medali & Pita PPI Bartın + Daun Laurel */}
        <g aria-label="Pusat Kabinet PPI Bartın">
          <motion.g
            style={{
              transformOrigin: `${MOBILE_HUB.cx - 36}px ${MOBILE_HUB.cy + 8}px`,
            }}
            animate={reduced ? undefined : { rotate: [-2.5, 2, -2.5] }}
            transition={
              reduced
                ? undefined
                : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d={`M ${MOBILE_HUB.cx - 38} ${MOBILE_HUB.cy + 8} C ${MOBILE_HUB.cx - 58} ${MOBILE_HUB.cy}, ${MOBILE_HUB.cx - 60} ${MOBILE_HUB.cy - 16}, ${MOBILE_HUB.cx - 44} ${MOBILE_HUB.cy - 18} C ${MOBILE_HUB.cx - 35} ${MOBILE_HUB.cy - 8}, ${MOBILE_HUB.cx - 33} ${MOBILE_HUB.cy + 1}, ${MOBILE_HUB.cx - 38} ${MOBILE_HUB.cy + 8} Z`}
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </motion.g>
          <motion.g
            style={{
              transformOrigin: `${MOBILE_HUB.cx + 36}px ${MOBILE_HUB.cy + 8}px`,
            }}
            animate={reduced ? undefined : { rotate: [2.5, -2, 2.5] }}
            transition={
              reduced
                ? undefined
                : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d={`M ${MOBILE_HUB.cx + 38} ${MOBILE_HUB.cy + 8} C ${MOBILE_HUB.cx + 58} ${MOBILE_HUB.cy}, ${MOBILE_HUB.cx + 60} ${MOBILE_HUB.cy - 16}, ${MOBILE_HUB.cx + 44} ${MOBILE_HUB.cy - 18} C ${MOBILE_HUB.cx + 35} ${MOBILE_HUB.cy - 8}, ${MOBILE_HUB.cx + 33} ${MOBILE_HUB.cy + 1}, ${MOBILE_HUB.cx + 38} ${MOBILE_HUB.cy + 8} Z`}
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </motion.g>

          <circle
            cx={MOBILE_HUB.cx}
            cy={MOBILE_HUB.cy - 4}
            r="40"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <circle
            cx={MOBILE_HUB.cx}
            cy={MOBILE_HUB.cy - 4}
            r="33"
            fill="none"
            stroke="var(--landing-cream)"
            strokeOpacity="0.35"
            strokeWidth="1.3"
            strokeDasharray="3 4"
          />
          <circle
            cx={MOBILE_HUB.cx}
            cy={MOBILE_HUB.cy - 4}
            r="24"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
          <image
            href="/logo-ppi-webp.webp"
            x={MOBILE_HUB.cx - 17}
            y={MOBILE_HUB.cy - 21}
            width="34"
            height="34"
            clipPath="url(#kabinet-mobile-logo-clip)"
            preserveAspectRatio="xMidYMid meet"
          />

          {/* Pita spanduk bawah pusat */}
          <path
            d={`M ${MOBILE_HUB.cx - 56} ${MOBILE_HUB.cy + 30} L ${MOBILE_HUB.cx - 48} ${MOBILE_HUB.cy + 41} L ${MOBILE_HUB.cx - 56} ${MOBILE_HUB.cy + 52} H ${MOBILE_HUB.cx - 36} V ${MOBILE_HUB.cy + 30} Z`}
            fill="var(--landing-burgundy-deep)"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d={`M ${MOBILE_HUB.cx + 56} ${MOBILE_HUB.cy + 30} L ${MOBILE_HUB.cx + 48} ${MOBILE_HUB.cy + 41} L ${MOBILE_HUB.cx + 56} ${MOBILE_HUB.cy + 52} H ${MOBILE_HUB.cx + 36} V ${MOBILE_HUB.cy + 30} Z`}
            fill="var(--landing-burgundy-deep)"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect
            x={MOBILE_HUB.cx - 46}
            y={MOBILE_HUB.cy + 27}
            width="92"
            height="25"
            rx="9"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />
          <text
            x={MOBILE_HUB.cx}
            y={MOBILE_HUB.cy + 43.5}
            textAnchor="middle"
            fill="var(--landing-ink)"
            fontSize="13.5"
            fontFamily="var(--font-display)"
            fontWeight="600"
          >
            PPI Bartın
          </text>
        </g>

        {/* 10 Lencana Departemen Mobile */}
        {divisions.slice(0, MOBILE_NODES.length).map((division, idx) => {
          const node = MOBILE_NODES[idx];
          const isActive = idx === activeIndex;
          const x = node.cx - node.w / 2;
          const y = node.cy - node.h / 2;
          const isWide = idx === 0 || idx === MOBILE_NODES.length - 1;

          return (
            <motion.g
              key={`m-${division.id}`}
              role="button"
              tabIndex={0}
              aria-label={`${division.name}, ${division.members.length} pengurus`}
              aria-pressed={isActive}
              onClick={() => onSelect(idx)}
              onFocus={() => onSelect(idx)}
              onKeyDown={(event) => handleNodeKeyDown(event, idx)}
              className="cursor-pointer focus:outline-none"
              style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
              animate={
                reduced
                  ? undefined
                  : isActive
                    ? { y: -2.5, rotate: 0, scale: 1.02 }
                    : { y: 0, rotate: node.tilt, scale: 1 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {isActive && (
                <rect
                  x={x + 2.5}
                  y={y + 3.5}
                  width={node.w}
                  height={node.h}
                  rx="16"
                  fill="var(--landing-burgundy)"
                  stroke="var(--landing-ink)"
                  strokeWidth="1.9"
                />
              )}

              <rect
                x={x}
                y={y}
                width={node.w}
                height={node.h}
                rx="16"
                fill={
                  isActive ? "var(--landing-cream)" : "var(--landing-surface)"
                }
                stroke={isActive ? "var(--landing-ink)" : "var(--landing-fg)"}
                strokeOpacity={isActive ? 1 : 0.24}
                strokeWidth={isActive ? 2.2 : 1.6}
              />

              {/* Ilustrasi mini vektor 2D */}
              <g
                transform={`translate(${x + 24}, ${node.cy}) scale(${isWide ? 0.94 : 0.85})`}
              >
                <DivisionMiniIllustration slug={division.slug} />
              </g>

              {/* Nama departemen */}
              <text
                x={x + 46}
                y={node.cy - 2}
                textAnchor="start"
                fill={isActive ? "var(--landing-ink)" : "var(--landing-fg)"}
                fontSize={isWide ? "13.5" : "12"}
                fontFamily="var(--font-sans)"
                fontWeight="700"
              >
                {division.shortName}
              </text>

              {/* Kode + jumlah pengurus */}
              <text
                x={x + 46}
                y={node.cy + 13}
                textAnchor="start"
                fill={
                  isActive
                    ? "var(--landing-burgundy)"
                    : "var(--landing-cream-muted)"
                }
                fontSize="10"
                fontFamily="var(--font-mono)"
                fontWeight="600"
              >
                {division.code} · {division.members.length} pengurus
              </text>

              {/* Badge nomor kanan untuk kartu lebar atas & bawah */}
              {isWide && (
                <>
                  <rect
                    x={x + node.w - 34}
                    y={node.cy - 10}
                    width="24"
                    height="20"
                    rx="7"
                    fill={
                      isActive ? "var(--landing-burgundy)" : "var(--landing-bg)"
                    }
                    stroke={
                      isActive ? "var(--landing-ink)" : "var(--landing-border)"
                    }
                    strokeWidth={isActive ? 1.5 : 1}
                  />
                  <text
                    x={x + node.w - 22}
                    y={node.cy + 3.5}
                    textAnchor="middle"
                    fill={
                      isActive
                        ? "var(--landing-cream)"
                        : "var(--landing-cream-muted)"
                    }
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                    fontWeight="700"
                  >
                    {division.code}
                  </text>
                </>
              )}
            </motion.g>
          );
        })}
      </svg>

      {/* ================================================================= */}
      {/* DESKTOP & TABLET: Kanopi Vektor 2D Lebar 10 Lini (viewBox 960x510) */}
      {/* ================================================================= */}
      <svg
        viewBox="0 0 960 510"
        fill="none"
        role="img"
        aria-label="Ilustrasi vektor 2D pohon Kabinet PPI Bartın dengan Presidium dan 9 departemen yang saling terhubung dan berpusat pada PPI Bartın"
        className="hidden h-auto w-full overflow-visible select-none md:block"
      >
        <defs>
          <radialGradient id="kabinet-hub-ambient" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor="var(--landing-lamp-glow)"
              stopOpacity="0.22"
            />
            <stop
              offset="55%"
              stopColor="var(--landing-burgundy-deep)"
              stopOpacity="0.1"
            />
            <stop offset="100%" stopColor="var(--landing-bg)" stopOpacity="0" />
          </radialGradient>

          <clipPath id="kabinet-crest-logo-clip">
            <circle cx={HUB.cx} cy={HUB.cy - 6} r="28" />
          </clipPath>
        </defs>

        {/* Pendaran cahaya hangat lembut langsung di kanvas */}
        <motion.circle
          cx={HUB.cx}
          cy={HUB.cy}
          r="176"
          fill="url(#kabinet-hub-ambient)"
          animate={reduced ? undefined : { opacity: [0.75, 1, 0.75] }}
          transition={
            reduced
              ? undefined
              : { duration: 5.2, repeat: Infinity, ease: "easeInOut" }
          }
        />

        {/* Bayangan lantai vektor lembut di dasar ilustrasi */}
        <ellipse
          cx="480"
          cy="498"
          rx="188"
          ry="9"
          fill="var(--landing-fg)"
          fillOpacity="0.06"
        />

        {/* Kiri Atas: Pesawat kertas melayang + jalur putus-putus */}
        <g aria-hidden="true">
          <motion.path
            d="M 16 74 C 34 52, 52 46, 74 44"
            stroke="var(--landing-fg)"
            strokeOpacity="0.22"
            strokeWidth="1.6"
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
            animate={reduced ? undefined : { y: [-2.5, 2.5, -2.5] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d="M 62 34 L 96 24 L 84 52 L 75 40 L 62 34 Z"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path
              d="M 75 40 L 96 24"
              stroke="var(--landing-ink)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </motion.g>
        </g>

        {/* Kanan Atas: Amplop kecil bersegel lilin burgundy melayang */}
        <motion.g
          aria-hidden="true"
          animate={reduced ? undefined : { y: [2, -2.5, 2] }}
          transition={
            reduced
              ? undefined
              : {
                  duration: 4.2,
                  delay: 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <g transform="rotate(6 904 46)">
            <rect
              x="878"
              y="30"
              width="52"
              height="34"
              rx="8"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.1"
            />
            <path
              d="M 880 35 L 904 49 L 928 35"
              stroke="var(--landing-ink)"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="904"
              cy="49"
              r="6.5"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="1.8"
            />
          </g>
        </motion.g>

        {/* Kiri Bawah: Mug hangat + uap halus */}
        <g aria-hidden="true" transform="translate(20, 424)">
          <motion.path
            d="M 18 16 C 16 11, 21 8, 19 3"
            stroke="var(--landing-fg)"
            strokeOpacity="0.35"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={
              reduced
                ? undefined
                : { y: [0, -3, 0], opacity: [0.25, 0.6, 0.25] }
            }
            transition={
              reduced
                ? undefined
                : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <motion.path
            d="M 27 14 C 25 9, 30 6, 28 1"
            stroke="var(--landing-lamp-glow)"
            strokeOpacity="0.45"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={
              reduced
                ? undefined
                : { y: [-2, 1, -2], opacity: [0.55, 0.2, 0.55] }
            }
            transition={
              reduced
                ? undefined
                : { duration: 3.1, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <path
            d="M 35 28 H 40 C 43.3 28 46 30.7 46 34 C 46 37.3 43.3 40 40 40 H 35"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect
            x="9"
            y="22"
            width="27"
            height="26"
            rx="7"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />
          <rect
            x="9"
            y="22"
            width="27"
            height="5.5"
            rx="2.75"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="1.9"
          />
        </g>

        {/* Kanan Bawah: Tunas daun dalam pot kayu hangat */}
        <g aria-hidden="true" transform="translate(894, 424)">
          <motion.g
            style={{ transformOrigin: "24px 30px" }}
            animate={reduced ? undefined : { rotate: [-2.5, 2.5, -2.5] }}
            transition={
              reduced
                ? undefined
                : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d="M 24 30 V 14"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M 24 19 C 24 10, 31 5, 39 6 C 38.5 14, 32 19, 24 19 Z"
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M 24 22 C 24 14.5, 17 10, 10 11.5 C 10.5 18.5, 16.5 22.5, 24 22 Z"
              fill="var(--landing-leaf-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </motion.g>
          <path
            d="M 13 30 H 35 L 32.5 47 H 15.5 L 13 30 Z"
            fill="var(--landing-wood)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect
            x="11"
            y="27"
            width="26"
            height="5.5"
            rx="2.75"
            fill="var(--landing-cream-soft)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
        </g>

        {/* Bintang sparkle 4-sudut berkelip lembut */}
        {[
          { x: 334, y: 40, s: 7, fill: "var(--landing-lamp-glow)", dur: 2.8 },
          { x: 626, y: 42, s: 6, fill: "var(--landing-leaf-light)", dur: 3.3 },
          { x: 356, y: 344, s: 6.5, fill: "var(--landing-lamp-glow)", dur: 3.1 },
          { x: 604, y: 342, s: 5.5, fill: "var(--landing-leaf-light)", dur: 2.6 },
        ].map((star, idx) => (
          <motion.path
            key={idx}
            d={`M ${star.x} ${star.y - star.s} L ${star.x + star.s * 0.28} ${star.y - star.s * 0.28} L ${star.x + star.s} ${star.y} L ${star.x + star.s * 0.28} ${star.y + star.s * 0.28} L ${star.x} ${star.y + star.s} L ${star.x - star.s * 0.28} ${star.y + star.s * 0.28} L ${star.x - star.s} ${star.y} L ${star.x - star.s * 0.28} ${star.y - star.s * 0.28} Z`}
            fill={star.fill}
            style={{ transformOrigin: `${star.x}px ${star.y}px` }}
            animate={
              reduced
                ? undefined
                : { scale: [0.8, 1.16, 0.8], opacity: [0.45, 0.95, 0.45] }
            }
            transition={
              reduced
                ? undefined
                : {
                    duration: star.dur,
                    delay: idx * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          />
        ))}

        {/* 1. Lengkung organik penghubung antar-departemen */}
        <g>
          {DESKTOP_PEER_ARCS.map((arc) => {
            const isLinked =
              arc.from === activeIndex || arc.to === activeIndex;

            return (
              <g key={arc.id}>
                <path
                  d={arc.d}
                  stroke={
                    isLinked
                      ? "var(--landing-lamp-glow)"
                      : "var(--landing-fg)"
                  }
                  strokeOpacity={isLinked ? 0.56 : 0.16}
                  strokeWidth={isLinked ? 1.8 : 1.3}
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                  style={{
                    transition:
                      "stroke-opacity 300ms ease, stroke-width 300ms ease",
                  }}
                />
                {isLinked && !reduced && (
                  <motion.path
                    d={arc.d}
                    stroke="var(--landing-lamp-glow)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray="16 240"
                    initial={{ strokeDashoffset: 256 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </g>
            );
          })}
        </g>

        {/* 2. Cabang S-curve dari pusat PPI Bartın ke 10 lini kabinet */}
        <g>
          {DESKTOP_NODES.map((box, idx) => {
            const isActive = idx === activeIndex;

            return (
              <path
                key={`curve-branch-${idx}`}
                d={box.branchPath}
                stroke={
                  isActive ? "var(--landing-burgundy)" : "var(--landing-fg)"
                }
                strokeOpacity={isActive ? 0.92 : 0.2}
                strokeWidth={isActive ? 2.6 : 1.5}
                strokeLinecap="round"
                style={{
                  transition:
                    "stroke-opacity 280ms ease, stroke-width 280ms ease",
                }}
              />
            );
          })}

          {!reduced && (
            <motion.path
              key={`flow-${activeIndex}`}
              d={activeDesktop.branchPath}
              stroke="var(--landing-lamp-glow)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="20 260"
              initial={{ strokeDashoffset: 280 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {DESKTOP_NODES.map((box, idx) => {
            const isActive = idx === activeIndex;
            return (
              <circle
                key={`port-${idx}`}
                cx={box.portX}
                cy={box.portY}
                r={isActive ? 4.5 : 3}
                fill={
                  isActive
                    ? "var(--landing-lamp-bright)"
                    : "var(--landing-cream)"
                }
                stroke="var(--landing-ink)"
                strokeWidth="1.8"
                style={{ transition: "all 260ms ease" }}
              />
            );
          })}
        </g>

        {/* 3. Pusat Medali & Pita PPI Bartın + Daun Laurel */}
        <g aria-label="Pusat Kabinet PPI Bartın">
          <motion.g
            style={{ transformOrigin: `${HUB.cx - 46}px ${HUB.cy + 14}px` }}
            animate={reduced ? undefined : { rotate: [-3, 2, -3] }}
            transition={
              reduced
                ? undefined
                : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d={`M ${HUB.cx - 48} ${HUB.cy + 12} C ${HUB.cx - 72} ${HUB.cy + 2}, ${HUB.cx - 74} ${HUB.cy - 18}, ${HUB.cx - 56} ${HUB.cy - 22} C ${HUB.cx - 44} ${HUB.cy - 10}, ${HUB.cx - 42} ${HUB.cy + 2}, ${HUB.cx - 48} ${HUB.cy + 12} Z`}
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path
              d={`M ${HUB.cx - 44} ${HUB.cy + 22} C ${HUB.cx - 66} ${HUB.cy + 26}, ${HUB.cx - 74} ${HUB.cy + 10}, ${HUB.cx - 58} ${HUB.cy + 2} C ${HUB.cx - 48} ${HUB.cy + 8}, ${HUB.cx - 44} ${HUB.cy + 15}, ${HUB.cx - 44} ${HUB.cy + 22} Z`}
              fill="var(--landing-leaf-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </motion.g>

          <motion.g
            style={{ transformOrigin: `${HUB.cx + 46}px ${HUB.cy + 14}px` }}
            animate={reduced ? undefined : { rotate: [3, -2, 3] }}
            transition={
              reduced
                ? undefined
                : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d={`M ${HUB.cx + 48} ${HUB.cy + 12} C ${HUB.cx + 72} ${HUB.cy + 2}, ${HUB.cx + 74} ${HUB.cy - 18}, ${HUB.cx + 56} ${HUB.cy - 22} C ${HUB.cx + 44} ${HUB.cy - 10}, ${HUB.cx + 42} ${HUB.cy + 2}, ${HUB.cx + 48} ${HUB.cy + 12} Z`}
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path
              d={`M ${HUB.cx + 44} ${HUB.cy + 22} C ${HUB.cx + 66} ${HUB.cy + 26}, ${HUB.cx + 74} ${HUB.cy + 10}, ${HUB.cx + 58} ${HUB.cy + 2} C ${HUB.cx + 48} ${HUB.cy + 8}, ${HUB.cx + 44} ${HUB.cy + 15}, ${HUB.cx + 44} ${HUB.cy + 22} Z`}
              fill="var(--landing-leaf-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </motion.g>

          <circle
            cx={HUB.cx}
            cy={HUB.cy - 6}
            r="52"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.6"
          />
          <circle
            cx={HUB.cx}
            cy={HUB.cy - 6}
            r="44"
            fill="none"
            stroke="var(--landing-cream)"
            strokeOpacity="0.35"
            strokeWidth="1.4"
            strokeDasharray="3 4"
          />
          <circle
            cx={HUB.cx}
            cy={HUB.cy - 6}
            r="31"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
          />
          <image
            href="/logo-ppi-webp.webp"
            x={HUB.cx - 21}
            y={HUB.cy - 27}
            width="42"
            height="42"
            clipPath="url(#kabinet-crest-logo-clip)"
            preserveAspectRatio="xMidYMid meet"
          />

          <path
            d={`M ${HUB.cx - 66} ${HUB.cy + 40} L ${HUB.cx - 56} ${HUB.cy + 53} L ${HUB.cx - 66} ${HUB.cy + 65} H ${HUB.cx - 42} V ${HUB.cy + 40} Z`}
            fill="var(--landing-burgundy-deep)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d={`M ${HUB.cx + 66} ${HUB.cy + 40} L ${HUB.cx + 56} ${HUB.cy + 53} L ${HUB.cx + 66} ${HUB.cy + 65} H ${HUB.cx + 42} V ${HUB.cy + 40} Z`}
            fill="var(--landing-burgundy-deep)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect
            x={HUB.cx - 54}
            y={HUB.cy + 36}
            width="108"
            height="30"
            rx="10"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.4"
          />
          <text
            x={HUB.cx}
            y={HUB.cy + 55.5}
            textAnchor="middle"
            fill="var(--landing-ink)"
            fontSize="14.5"
            fontFamily="var(--font-display)"
            fontWeight="600"
            letterSpacing="-0.015em"
          >
            PPI Bartın
          </text>
        </g>

        {/* 4. 10 Lencana Departemen Desktop */}
        {divisions.slice(0, DESKTOP_NODES.length).map((division, idx) => {
          const box = DESKTOP_NODES[idx];
          const isActive = idx === activeIndex;
          const x = box.cx - NODE_W / 2;
          const y = box.cy - NODE_H / 2;

          return (
            <motion.g
              key={division.id}
              role="button"
              tabIndex={0}
              aria-label={`${division.name}, ${division.members.length} pengurus`}
              aria-pressed={isActive}
              onClick={() => onSelect(idx)}
              onMouseEnter={() => onSelect(idx)}
              onFocus={() => onSelect(idx)}
              onKeyDown={(event) => handleNodeKeyDown(event, idx)}
              className="cursor-pointer focus:outline-none"
              style={{ transformOrigin: `${box.cx}px ${box.cy}px` }}
              animate={
                reduced
                  ? undefined
                  : isActive
                    ? { y: -3.5, rotate: 0, scale: 1.02 }
                    : { y: 0, rotate: box.tilt, scale: 1 }
              }
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {isActive && (
                <rect
                  x={x + 3}
                  y={y + 4}
                  width={NODE_W}
                  height={NODE_H}
                  rx="17"
                  fill="var(--landing-burgundy)"
                  stroke="var(--landing-ink)"
                  strokeWidth="2"
                />
              )}

              <rect
                x={x}
                y={y}
                width={NODE_W}
                height={NODE_H}
                rx="17"
                fill={
                  isActive ? "var(--landing-cream)" : "var(--landing-surface)"
                }
                stroke={isActive ? "var(--landing-ink)" : "var(--landing-fg)"}
                strokeOpacity={isActive ? 1 : 0.24}
                strokeWidth={isActive ? 2.4 : 1.7}
              />

              <g transform={`translate(${x + 27}, ${box.cy}) scale(0.92)`}>
                <DivisionMiniIllustration slug={division.slug} />
              </g>

              <text
                x={x + 50}
                y={box.cy - 2}
                textAnchor="start"
                fill={isActive ? "var(--landing-ink)" : "var(--landing-fg)"}
                fontSize="12.5"
                fontFamily="var(--font-sans)"
                fontWeight="700"
              >
                {division.shortName}
              </text>

              <text
                x={x + 50}
                y={box.cy + 13}
                textAnchor="start"
                fill={
                  isActive
                    ? "var(--landing-burgundy)"
                    : "var(--landing-cream-muted)"
                }
                fontSize="9.8"
                fontFamily="var(--font-mono)"
                fontWeight="600"
                letterSpacing="0.03em"
              >
                {division.members.length} pengurus
              </text>

              <rect
                x={x + NODE_W - 32}
                y={box.cy - 10}
                width="23"
                height="20"
                rx="7"
                fill={
                  isActive ? "var(--landing-burgundy)" : "var(--landing-bg)"
                }
                stroke={
                  isActive ? "var(--landing-ink)" : "var(--landing-border)"
                }
                strokeWidth={isActive ? 1.5 : 1}
              />
              <text
                x={x + NODE_W - 20.5}
                y={box.cy + 3.5}
                textAnchor="middle"
                fill={
                  isActive
                    ? "var(--landing-cream)"
                    : "var(--landing-cream-muted)"
                }
                fontSize="8.8"
                fontFamily="var(--font-mono)"
                fontWeight="700"
              >
                {division.code}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
