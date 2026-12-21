"use client";

import { motion } from "motion/react";

type RegisterProfileVectorProps = {
  step: 1 | 2;
  reduced: boolean;
};

export function RegisterProfileVector({
  step,
  reduced,
}: RegisterProfileVectorProps) {
  const isUsernameStep = step === 2;

  return (
    <div className="rounded-2xl border-2 border-landing-border bg-landing-surface/80 p-2.5 sm:p-3">
      <div className="overflow-hidden rounded-xl border-2 border-landing-ink bg-landing-stage-bg">
        <svg
          viewBox="0 0 420 216"
          fill="none"
          role="img"
          aria-label="Ilustrasi vektor 2D pencocokan kartu öğrenci dengan database keanggotaan PPI Bartın"
          className="block h-auto w-full select-none"
        >
          {/* Halo cahaya hangat */}
          <motion.circle
            cx="210"
            cy="108"
            r="84"
            fill="var(--landing-lamp-bright)"
            fillOpacity={0.11}
            animate={reduced ? undefined : { scale: [0.95, 1.05, 0.95] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
            }
            style={{ transformOrigin: "210px 108px" }}
          />

          {/* Bintang berkelip */}
          <motion.path
            d="M48 34L50 39L55 41L50 43L48 48L46 43L41 41L46 39L48 34Z"
            fill="var(--landing-lamp-bright)"
            style={{ transformOrigin: "48px 41px" }}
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
            d="M376 28L377.8 32.5L382.5 34.2L377.8 36L376 40.5L374.2 36L369.5 34.2L374.2 32.5L376 28Z"
            fill="var(--landing-cream)"
            style={{ transformOrigin: "376px 34px" }}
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

          {/* Garis meja panggung */}
          <line
            x1="24"
            y1="188"
            x2="396"
            y2="188"
            stroke="var(--landing-cream)"
            strokeOpacity="0.18"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* === KIRI: Kartu Öğrenci Mahasiswa === */}
          <motion.g
            animate={reduced ? undefined : { y: [-2.5, 2.5, -2.5] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <ellipse
              cx="96"
              cy="188"
              rx="52"
              ry="4.5"
              fill="var(--landing-cream)"
              fillOpacity="0.1"
            />
            <rect
              x="32"
              y="62"
              width="128"
              height="96"
              rx="13"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.5"
            />
            <path
              d="M32 75C32 67.8203 37.8203 62 45 62H147C154.18 62 160 67.8203 160 75V86H32V75Z"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="2.5"
            />
            <text
              x="44"
              y="78"
              fill="var(--landing-cream)"
              fontSize="8"
              fontWeight="800"
              letterSpacing="0.1em"
              fontFamily="var(--font-mono)"
            >
              OGRENCI KARTI
            </text>

            {/* Foto kartu + topi toga mini */}
            <rect
              x="44"
              y="98"
              width="30"
              height="34"
              rx="7"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
            />
            <circle cx="59" cy="111" r="5" fill="var(--landing-burgundy)" />
            <path
              d="M50 124C52 119.5 66 119.5 68 124"
              stroke="var(--landing-burgundy)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Baris nomor siswa & nama */}
            <rect
              x="84"
              y="100"
              width="62"
              height="7"
              rx="3.5"
              fill="var(--landing-burgundy)"
            />
            <rect
              x="84"
              y="113"
              width="52"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.8"
            />
            <rect
              x="84"
              y="124"
              width="38"
              height="5"
              rx="2.5"
              fill="var(--landing-wood)"
              fillOpacity="0.55"
            />

            {/* Barcode / nomor bawah */}
            <line
              x1="46"
              y1="144"
              x2="144"
              y2="144"
              stroke="var(--landing-ink)"
              strokeOpacity="0.28"
              strokeWidth="4"
              strokeDasharray="3 3"
            />
          </motion.g>

          {/* === TENGAH: Jembatan Sinkronisasi & Node Verifikasi === */}
          <motion.path
            d="M 166 110 Q 210 86 254 110"
            stroke="var(--landing-lamp-bright)"
            strokeOpacity="0.82"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 6"
            animate={reduced ? undefined : { strokeDashoffset: [0, -36] }}
            transition={
              reduced
                ? undefined
                : { duration: 1.4, repeat: Infinity, ease: "linear" }
            }
          />
          {!reduced && (
            <motion.circle
              r="4"
              fill="var(--landing-cream)"
              stroke="var(--landing-burgundy)"
              strokeWidth="1.8"
              animate={{
                cx: [168, 210, 252],
                cy: [110, 98, 110],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {/* Medali Tengah */}
          <circle
            cx="210"
            cy="99"
            r="16"
            fill="var(--landing-burgundy)"
            stroke="var(--landing-cream)"
            strokeWidth="2.2"
          />
          {isUsernameStep ? (
            <text
              x="210"
              y="103.5"
              textAnchor="middle"
              fill="var(--landing-lamp-bright)"
              fontSize="13"
              fontWeight="800"
              fontFamily="var(--font-mono)"
            >
              @
            </text>
          ) : (
            <path
              d="M204.5 99L208.5 103L216 95.5"
              stroke="var(--landing-lamp-bright)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* === KANAN: Arsip Keanggotaan Resmi PPI Bartın === */}
          <g>
            {/* Tab belakang map arsip */}
            <path
              d="M260 54C260 49.5817 263.582 46 268 46H312L322 56H376C380.418 56 384 59.5817 384 64V164C384 168.418 380.418 172 376 172H268C263.582 172 260 168.418 260 164V54Z"
              fill="var(--landing-stage-surface)"
              stroke="var(--landing-cream)"
              strokeOpacity="0.28"
              strokeWidth="2.4"
            />

            {/* Lembar profil anggota di dalam map */}
            <rect
              x="272"
              y="66"
              width="100"
              height="94"
              rx="10"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.4"
            />

            {/* Header lembar anggota */}
            <rect
              x="284"
              y="78"
              width="48"
              height="7"
              rx="3.5"
              fill="var(--landing-ink)"
            />
            <circle cx="354" cy="81.5" r="5" fill="var(--landing-leaf)" />

            <line
              x1="284"
              y1="94"
              x2="360"
              y2="94"
              stroke="var(--landing-ink)"
              strokeOpacity="0.16"
              strokeWidth="1.6"
            />

            {/* Badge Username / Status Cocok */}
            <motion.g
              animate={reduced ? undefined : { scale: [0.98, 1.03, 0.98] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
              }
              style={{ transformOrigin: "322px 114px" }}
            >
              <rect
                x="284"
                y="102"
                width="76"
                height="24"
                rx="7"
                fill={
                  isUsernameStep
                    ? "var(--landing-burgundy)"
                    : "var(--landing-leaf)"
                }
                stroke="var(--landing-ink)"
                strokeWidth="2"
              />
              <text
                x="322"
                y="117.5"
                textAnchor="middle"
                fill="var(--landing-cream)"
                fontSize="8.5"
                fontWeight="800"
                letterSpacing="0.06em"
                fontFamily="var(--font-mono)"
              >
                {isUsernameStep ? "@USERNAME" : "DATA COCOK"}
              </text>
            </motion.g>

            <rect
              x="284"
              y="136"
              width="58"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.55"
            />
            <rect
              x="284"
              y="146"
              width="40"
              height="5"
              rx="2.5"
              fill="var(--landing-wood)"
              fillOpacity="0.45"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
