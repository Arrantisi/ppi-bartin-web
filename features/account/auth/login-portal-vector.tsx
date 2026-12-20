"use client";

import { motion } from "motion/react";

type LoginPortalVectorProps = {
  reduced: boolean;
};

export function LoginPortalVector({ reduced }: LoginPortalVectorProps) {
  return (
    <div className="rounded-2xl border-2 border-landing-border bg-landing-surface/80 p-2.5 sm:p-3">
      <div className="overflow-hidden rounded-xl border-2 border-landing-ink bg-landing-stage-bg">
        <svg
          viewBox="0 0 420 214"
          fill="none"
          role="img"
          aria-label="Ilustrasi vektor 2D pintu gerbang Portal PPI Bartın dan kartu akses anggota"
          className="block h-auto w-full select-none"
        >
          {/* Halo cahaya hangat dari lampu di atas pintu gerbang */}
          <motion.ellipse
            cx="286"
            cy="104"
            rx="84"
            ry="76"
            fill="var(--landing-lamp-bright)"
            fillOpacity={0.14}
            animate={reduced ? undefined : { scale: [0.95, 1.06, 0.95] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
            }
            style={{ transformOrigin: "286px 104px" }}
          />

          {/* Bintang-bintang kecil berkelip */}
          <motion.path
            d="M64 36L66.2 41.8L72 44L66.2 46.2L64 52L61.8 46.2L56 44L61.8 41.8L64 36Z"
            fill="var(--landing-lamp-bright)"
            style={{ transformOrigin: "64px 44px" }}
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
            d="M174 30L175.8 34.5L180.5 36.2L175.8 38L174 42.5L172.2 38L167.5 36.2L172.2 34.5L174 30Z"
            fill="var(--landing-cream)"
            style={{ transformOrigin: "174px 36px" }}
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

          {/* Garis lantai panggung */}
          <line
            x1="28"
            y1="186"
            x2="392"
            y2="186"
            stroke="var(--landing-cream)"
            strokeOpacity="0.2"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* === KANAN: Pintu Gerbang Lengkung Portal PPI & Lampu Gantung === */}
          <g>
            {/* Lampu gantung kecil di atas gerbang */}
            <line
              x1="286"
              y1="0"
              x2="286"
              y2="24"
              stroke="var(--landing-cream)"
              strokeOpacity="0.45"
              strokeWidth="2.4"
            />
            <circle
              cx="286"
              cy="39"
              r="6.5"
              fill="var(--landing-lamp-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
            />
            <path
              d="M264 38C265.5 28 275 24 286 24C297 24 306.5 28 308 38H264Z"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* Bingkai luar gerbang lengkung */}
            <path
              d="M226 186V102C226 68.8629 252.863 42 286 42C319.137 42 346 68.8629 346 102V186H226Z"
              fill="var(--landing-stage-surface)"
              stroke="var(--landing-cream)"
              strokeOpacity="0.26"
              strokeWidth="2.4"
            />

            {/* Pintu dalam butter cream hangat */}
            <path
              d="M242 186V104C242 79.6995 261.699 60 286 60C310.3 60 330 79.6995 330 104V186H242Z"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.5"
            />

            {/* Pita atap burgundy di dalam pintu */}
            <path
              d="M242 104C242 79.6995 261.699 60 286 60C310.3 60 330 79.6995 330 104V110H242V104Z"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="2.4"
            />

            {/* Jendela bulat & ikon centang terverifikasi di daun pintu */}
            <circle
              cx="286"
              cy="138"
              r="18"
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="2.4"
            />
            <path
              d="M278.5 138L283.5 143L293.5 133"
              stroke="var(--landing-cream)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Gagang pintu */}
            <circle
              cx="316"
              cy="148"
              r="4"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="1.8"
            />

            {/* Tanaman pot hijau kecil di sisi kanan pintu */}
            <motion.g
              style={{ transformOrigin: "366px 158px" }}
              animate={reduced ? undefined : { rotate: [-2.2, 2.2, -2.2] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <path
                d="M365 156C355 152 350 142 352 132C360 134 364 143 365 156Z"
                fill="var(--landing-leaf)"
                stroke="var(--landing-ink)"
                strokeWidth="2.1"
              />
              <path
                d="M367 156C377 151 382 141 380 131C372 134 368 143 367 156Z"
                fill="var(--landing-leaf-bright)"
                stroke="var(--landing-ink)"
                strokeWidth="2.1"
              />
            </motion.g>
            <path
              d="M355 158H377L374 186H358L355 158Z"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
          </g>

          {/* === TENGAH: Jalur Akses Putus-Putus Menuju Gerbang === */}
          <motion.path
            d="M 164 126 Q 198 106 232 126"
            stroke="var(--landing-lamp-bright)"
            strokeOpacity="0.8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 6"
            animate={reduced ? undefined : { strokeDashoffset: [0, -36] }}
            transition={
              reduced
                ? undefined
                : { duration: 1.5, repeat: Infinity, ease: "linear" }
            }
          />
          {!reduced && (
            <motion.circle
              r="4"
              fill="var(--landing-cream)"
              stroke="var(--landing-burgundy)"
              strokeWidth="1.8"
              animate={{
                cx: [166, 198, 230],
                cy: [126, 116, 126],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {/* === KIRI: Kartu Akses Anggota (Pass Card) Melayang Halus === */}
          <motion.g
            animate={reduced ? undefined : { y: [-3, 3, -3] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            {/* Bayangan oval kartu */}
            <ellipse
              cx="104"
              cy="186"
              rx="54"
              ry="5"
              fill="var(--landing-cream)"
              fillOpacity="0.1"
            />

            {/* Kartu butter cream */}
            <rect
              x="42"
              y="74"
              width="124"
              height="92"
              rx="13"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.6"
            />

            {/* Header pita kartu burgundy */}
            <path
              d="M42 87C42 79.8203 47.8203 74 55 74H153C160.18 74 166 79.8203 166 87V98H42V87Z"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="2.6"
            />
            <text
              x="56"
              y="90"
              fill="var(--landing-cream)"
              fontSize="8.5"
              fontWeight="800"
              letterSpacing="0.1em"
              fontFamily="var(--font-mono)"
            >
              PPI BARTIN · ID
            </text>

            {/* Avatar bulat + garis identitas */}
            <circle
              cx="66"
              cy="126"
              r="14"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
            />
            <circle cx="66" cy="122" r="4.5" fill="var(--landing-burgundy)" />
            <path
              d="M57 134C59 129.5 73 129.5 75 134"
              stroke="var(--landing-burgundy)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            <rect
              x="88"
              y="116"
              width="62"
              height="7"
              rx="3.5"
              fill="var(--landing-ink)"
            />
            <rect
              x="88"
              y="129"
              width="44"
              height="5.5"
              rx="2.75"
              fill="var(--landing-wood)"
              fillOpacity="0.6"
            />

            {/* Chip status terhubung */}
            <rect
              x="54"
              y="147"
              width="98"
              height="11"
              rx="5.5"
              fill="var(--landing-leaf)"
              fillOpacity="0.18"
              stroke="var(--landing-leaf)"
              strokeWidth="1.6"
            />
            <circle cx="63" cy="152.5" r="2.5" fill="var(--landing-leaf)" />
            <rect
              x="71"
              y="150.5"
              width="64"
              height="4"
              rx="2"
              fill="var(--landing-leaf)"
            />
          </motion.g>
        </svg>
      </div>
    </div>
  );
}
