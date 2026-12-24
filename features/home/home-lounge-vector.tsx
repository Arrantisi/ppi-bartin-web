"use client";

import { motion } from "motion/react";

type HomeLoungeVectorProps = {
  reduced: boolean;
};

export function HomeLoungeVector({ reduced }: HomeLoungeVectorProps) {
  return (
    <div className="overflow-hidden rounded-xl border-2 border-landing-ink bg-landing-stage-bg">
      <svg
        viewBox="0 0 380 166"
        fill="none"
        role="img"
        aria-label="Ilustrasi vektor 2D meja anggota dan papan informasi Portal PPI Bartın"
        className="block h-auto w-full select-none"
      >
        {/* Sorotan lampu hangat di tengah panggung */}
        <motion.ellipse
          cx="188"
          cy="86"
          rx="124"
          ry="74"
          fill="var(--landing-lamp-bright)"
          fillOpacity={0.12}
          animate={reduced ? undefined : { scale: [0.96, 1.05, 0.96] }}
          transition={
            reduced
              ? undefined
              : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
          }
          style={{ transformOrigin: "188px 86px" }}
        />

        {/* Lampu Gantung Kecil di Atas Papan */}
        <motion.g
          style={{ transformOrigin: "188px 0px" }}
          animate={reduced ? undefined : { rotate: [-1.4, 1.4, -1.4] }}
          transition={
            reduced
              ? undefined
              : { duration: 6.2, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <line
            x1="188"
            y1="0"
            x2="188"
            y2="16"
            stroke="var(--landing-cream)"
            strokeOpacity="0.45"
            strokeWidth="2.2"
          />
          <circle
            cx="188"
            cy="30"
            r="6"
            fill="var(--landing-lamp-bright)"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
          />
          <path
            d="M166 29C167.5 19.5 177 16 188 16C199 16 208.5 19.5 210 29H166Z"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Papan Pengumuman Komunitas (Corkboard / Pinboard Vektor 2D) */}
        <rect
          x="84"
          y="46"
          width="208"
          height="96"
          rx="11"
          fill="var(--landing-stage-surface)"
          stroke="var(--landing-cream)"
          strokeOpacity="0.28"
          strokeWidth="2.4"
        />

        {/* Kartu 1: Memo Berita di Kiri Papan */}
        <motion.g
          animate={reduced ? undefined : { y: [-1.5, 1.5, -1.5] }}
          transition={
            reduced
              ? undefined
              : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <g transform="rotate(-2.5 138 94)">
            <rect
              x="100"
              y="60"
              width="76"
              height="66"
              rx="8"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
            />
            <circle cx="138" cy="66" r="3.5" fill="var(--landing-burgundy)" />
            <rect
              x="110"
              y="76"
              width="32"
              height="6"
              rx="3"
              fill="var(--landing-burgundy)"
            />
            <rect
              x="110"
              y="88"
              width="54"
              height="5"
              rx="2.5"
              fill="var(--landing-ink)"
            />
            <rect
              x="110"
              y="98"
              width="42"
              height="4.5"
              rx="2.25"
              fill="var(--landing-wood)"
              fillOpacity="0.55"
            />
            <rect
              x="110"
              y="110"
              width="26"
              height="6"
              rx="3"
              fill="var(--landing-leaf)"
            />
          </g>
        </motion.g>

        {/* Kartu 2: Kalender Kegiatan di Kanan Papan */}
        <motion.g
          animate={reduced ? undefined : { y: [1.5, -1.5, 1.5] }}
          transition={
            reduced
              ? undefined
              : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <g transform="rotate(2 234 94)">
            <rect
              x="194"
              y="60"
              width="80"
              height="66"
              rx="8"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
            />
            <path
              d="M194 68C194 63.5817 197.582 60 202 60H266C270.418 60 274 63.5817 274 68V76H194V68Z"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
            />
            <rect
              x="206"
              y="85"
              width="14"
              height="12"
              rx="3"
              fill="var(--landing-ink)"
              fillOpacity="0.16"
            />
            <rect
              x="227"
              y="85"
              width="14"
              height="12"
              rx="3"
              fill="var(--landing-leaf)"
            />
            <rect
              x="248"
              y="85"
              width="14"
              height="12"
              rx="3"
              fill="var(--landing-ink)"
              fillOpacity="0.16"
            />
            <rect
              x="206"
              y="105"
              width="40"
              height="5"
              rx="2.5"
              fill="var(--landing-ink)"
              fillOpacity="0.65"
            />
          </g>
        </motion.g>

        {/* Mug Hangat Beruap di Kiri Bawah Meja */}
        <g>
          <motion.path
            d="M44 106C42 102 46 99 44 95"
            stroke="var(--landing-lamp-bright)"
            strokeOpacity="0.55"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={
              reduced
                ? undefined
                : { y: [0, -3, 0], opacity: [0.3, 0.75, 0.3] }
            }
            transition={
              reduced
                ? undefined
                : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <path
            d="M56 122H60C63 122 65 124 65 127C65 130 63 132 60 132H56"
            stroke="var(--landing-cream)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect
            x="33"
            y="116"
            width="23"
            height="26"
            rx="5.5"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2.3"
          />
          <rect
            x="33"
            y="116"
            width="23"
            height="5"
            rx="2.5"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="1.8"
          />
        </g>

        {/* Tanaman Pot Vektor 2D di Kanan Bawah Meja */}
        <g>
          <motion.g
            style={{ transformOrigin: "332px 118px" }}
            animate={reduced ? undefined : { rotate: [-2.4, 2.4, -2.4] }}
            transition={
              reduced
                ? undefined
                : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d="M331 116C320 112 314 102 316 92C325 94 330 103 331 116Z"
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="2.1"
            />
            <path
              d="M333 116C344 111 350 101 348 91C339 93 334 103 333 116Z"
              fill="var(--landing-leaf-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="2.1"
            />
            <path
              d="M332 117C326 105 327 91 332 82C337 91 338 105 332 117Z"
              fill="var(--landing-leaf-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="2.1"
            />
          </motion.g>
          <path
            d="M321 118H343L340 142H324L321 118Z"
            fill="var(--landing-cream)"
            stroke="var(--landing-ink)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect
            x="319"
            y="115"
            width="26"
            height="5"
            rx="2.5"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-ink)"
            strokeWidth="2"
          />
        </g>

        {/* Garis Permukaan Meja */}
        <line
          x1="18"
          y1="142"
          x2="362"
          y2="142"
          stroke="var(--landing-cream)"
          strokeOpacity="0.22"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Bintang Berkelip */}
        <motion.path
          d="M52 34L53.8 38.5L58.5 40.2L53.8 42L52 46.5L50.2 42L45.5 40.2L50.2 38.5L52 34Z"
          fill="var(--landing-lamp-bright)"
          style={{ transformOrigin: "52px 40px" }}
          animate={
            reduced
              ? undefined
              : { scale: [0.85, 1.18, 0.85], opacity: [0.55, 1, 0.55] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
          }
        />
        <motion.path
          d="M332 30L333.6 34L337.6 35.6L333.6 37.2L332 41.2L330.4 37.2L326.4 35.6L330.4 34L332 30Z"
          fill="var(--landing-cream)"
          style={{ transformOrigin: "332px 35.6px" }}
          animate={
            reduced
              ? undefined
              : { scale: [1.1, 0.8, 1.1], opacity: [0.9, 0.45, 0.9] }
          }
          transition={
            reduced
              ? undefined
              : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
          }
        />
      </svg>
    </div>
  );
}
