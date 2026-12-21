"use client";

import { AnimatePresence, motion } from "motion/react";

export type JourneyStep = {
  number: string;
  title: string;
  shortLabel: string;
  caption: string;
  coords: { x: number; y: number };
};

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: "01",
    title: "Baru Tiba di Bartın",
    shortLabel: "Tiba di Bartın",
    caption:
      "Datang membawa koper & semangat baru, tapi info kampus dan acara masih tercecer.",
    coords: { x: 86, y: 248 },
  },
  {
    number: "02",
    title: "Terhubung Lewat Komunitas",
    shortLabel: "Jembatan PPI",
    caption:
      "Bertemu kakak tingkat & sesama pelajar Indonesia — mulai saling berbagi kabar.",
    coords: { x: 238, y: 186 },
  },
  {
    number: "03",
    title: "Satu Rumah Informasi",
    shortLabel: "Portal PPI",
    caption:
      "Berita, agenda, pendaftaran acara, dan notifikasi kini menyala rapi di satu tempat.",
    coords: { x: 386, y: 124 },
  },
];

type BartinJourneyVectorProps = {
  activeStep: number;
  onSelectStep: (index: number) => void;
  reduced: boolean;
};

export function BartinJourneyVector({
  activeStep,
  onSelectStep,
  reduced,
}: BartinJourneyVectorProps) {
  const current = JOURNEY_STEPS[activeStep];

  return (
    <div className="rounded-2xl border-[2.5px] border-landing-fg/22 bg-landing-surface/85 p-2.5 sm:p-3">
      {/* Kanvas Peta Vektor 2D Perjalanan Bartın */}
      <div className="overflow-hidden rounded-xl border-2 border-landing-ink bg-landing-ink">
        <svg
          viewBox="0 0 480 316"
          fill="none"
          role="img"
          aria-label="Ilustrasi vektor perjalanan mahasiswa baru di Bartın menuju komunitas PPI"
          className="block h-auto w-full select-none"
        >
          {/* Halo cahaya hangat di belakang Rumah PPI kanan atas */}
          <motion.circle
            cx="388"
            cy="92"
            r="64"
            fill="var(--landing-lamp-bright)"
            fillOpacity={activeStep === 2 ? 0.17 : 0.09}
            animate={
              reduced
                ? undefined
                : {
                    scale: activeStep === 2 ? [0.96, 1.07, 0.96] : 1,
                  }
            }
            transition={
              reduced
                ? undefined
                : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
            }
            style={{ transformOrigin: "388px 92px" }}
          />

          {/* Bulan sabit vektor 2D di langit kiri atas */}
          <path
            d="M84 40C74.5 42.2 68.5 51.6 70.8 61.2C73 70.8 82.5 76.7 92 74.5C83.5 79.4 72.5 76.8 67.3 68.2C62 59.6 64.7 48.4 73.3 43.2C76.6 41.2 80.3 40.2 84 40Z"
            fill="var(--landing-cream)"
            fillOpacity="0.85"
          />

          {/* Bintang 4-sudut berkelip di langit Bartın */}
          <motion.path
            d="M148 36L150.2 41.8L156 44L150.2 46.2L148 52L145.8 46.2L140 44L145.8 41.8L148 36Z"
            fill="var(--landing-lamp-bright)"
            style={{ transformOrigin: "148px 44px" }}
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
            d="M276 30L277.8 34.5L282.5 36.2L277.8 38L276 42.5L274.2 38L269.5 36.2L274.2 34.5L276 30Z"
            fill="var(--landing-cream)"
            style={{ transformOrigin: "276px 36px" }}
            animate={
              reduced
                ? undefined
                : { scale: [1.1, 0.8, 1.1], opacity: [0.9, 0.45, 0.9] }
            }
            transition={
              reduced
                ? undefined
                : { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <motion.path
            d="M214 68L215.5 71.8L219.2 73.2L215.5 74.8L214 78.5L212.5 74.8L208.8 73.2L212.5 71.8L214 68Z"
            fill="var(--landing-lamp-bright)"
            style={{ transformOrigin: "214px 73px" }}
            animate={
              reduced
                ? undefined
                : { opacity: [0.4, 0.95, 0.4] }
            }
            transition={
              reduced
                ? undefined
                : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
            }
          />

          {/* Siluet perbukitan belakang Bartın */}
          <path
            d="M0 218C62 184 128 192 188 212C258 235 322 146 410 138C440 135 462 142 480 152V316H0V218Z"
            fill="var(--landing-stage-surface)"
          />
          <path
            d="M0 258C76 238 148 258 228 242C312 225 384 176 480 184V316H0V258Z"
            fill="var(--landing-stage-bg)"
            stroke="var(--landing-cream)"
            strokeOpacity="0.12"
            strokeWidth="1.8"
          />

          {/* Aliran Sungai Bartın (Bartın Çayı) di bawah jembatan tengah */}
          <path
            d="M178 316C196 274 218 236 244 206L274 208C252 240 236 276 226 316H178Z"
            fill="var(--landing-stage-surface)"
          />
          <motion.path
            d="M204 308C214 276 228 244 248 214"
            stroke="var(--landing-cream)"
            strokeOpacity="0.26"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="8 8"
            animate={reduced ? undefined : { strokeDashoffset: [0, 32] }}
            transition={
              reduced
                ? undefined
                : { duration: 2.8, repeat: Infinity, ease: "linear" }
            }
          />
          <motion.path
            d="M220 310C229 280 242 250 260 218"
            stroke="var(--landing-lamp-bright)"
            strokeOpacity="0.22"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="6 9"
            animate={reduced ? undefined : { strokeDashoffset: [0, 30] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.2, repeat: Infinity, ease: "linear" }
            }
          />

          {/* Pohon Pinus Vektor 2D yang bergoyang lembut */}
          <motion.g
            style={{ transformOrigin: "318px 184px" }}
            animate={reduced ? undefined : { rotate: [-1.8, 1.8, -1.8] }}
            transition={
              reduced
                ? undefined
                : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <rect
              x="315"
              y="172"
              width="6"
              height="14"
              rx="2"
              fill="var(--landing-wood)"
              stroke="var(--landing-ink)"
              strokeWidth="1.8"
            />
            <path
              d="M318 134L333 158H325L336 174H300L311 158H303L318 134Z"
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </motion.g>

          <motion.g
            style={{ transformOrigin: "446px 158px" }}
            animate={reduced ? undefined : { rotate: [1.6, -1.6, 1.6] }}
            transition={
              reduced
                ? undefined
                : { duration: 5.2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <rect
              x="443.5"
              y="146"
              width="5"
              height="12"
              rx="2"
              fill="var(--landing-wood)"
              stroke="var(--landing-ink)"
              strokeWidth="1.8"
            />
            <path
              d="M446 114L459 135H452L461 149H431L440 135H433L446 114Z"
              fill="var(--landing-leaf-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Jalur Dasar Perjalanan (Putus-Putus Redup) */}
          <path
            d="M 86 248 C 148 248, 176 186, 238 186 C 300 186, 326 124, 386 124"
            stroke="var(--landing-cream)"
            strokeOpacity="0.22"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeDasharray="7 7"
          />

          {/* Jalur Aktif Segmen 1 -> 2 */}
          {activeStep >= 1 && (
            <motion.path
              d="M 86 248 C 148 248, 176 186, 238 186"
              stroke="var(--landing-lamp-bright)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="7 7"
              animate={reduced ? undefined : { strokeDashoffset: [0, -42] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 1.6, repeat: Infinity, ease: "linear" }
              }
            />
          )}

          {/* Jalur Aktif Segmen 2 -> 3 */}
          {activeStep >= 2 && (
            <motion.path
              d="M 238 186 C 300 186, 326 124, 386 124"
              stroke="var(--landing-lamp-bright)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="7 7"
              animate={reduced ? undefined : { strokeDashoffset: [0, -42] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 1.6, repeat: Infinity, ease: "linear" }
              }
            />
          )}

          {/* === TITIK 01 (KIRI BAWAH): Koper Perantau & Kompas Mencari Arah === */}
          <g
            onClick={() => onSelectStep(0)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Tahap 1: Baru tiba di Bartın"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectStep(0);
              }
            }}
          >
            {/* Bayangan lantai koper */}
            <ellipse
              cx="66"
              cy="272"
              rx="34"
              ry="6"
              fill="var(--landing-cream)"
              fillOpacity="0.1"
            />
            {/* Pegangan atas koper */}
            <path
              d="M57 228V221C57 218.791 58.7909 217 61 217H71C73.2091 217 75 218.791 75 221V228"
              stroke="var(--landing-cream)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Badan koper burgundy */}
            <rect
              x="40"
              y="227"
              width="52"
              height="40"
              rx="9"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="2.6"
            />
            {/* Sabuk vertikal koper butter cream */}
            <rect
              x="51"
              y="228"
              width="6"
              height="38"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="1.8"
            />
            <rect
              x="75"
              y="228"
              width="6"
              height="38"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="1.8"
            />
            {/* Stiker tag koper TR */}
            <rect
              x="59"
              y="241"
              width="14"
              height="10"
              rx="2.5"
              fill="var(--landing-lamp-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="1.6"
            />

            {/* Gelembung Kompas Vektor di atas koper */}
            <circle
              cx="66"
              cy="192"
              r="16"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.5"
            />
            <motion.g
              style={{ transformOrigin: "66px 192px" }}
              animate={
                reduced
                  ? undefined
                  : activeStep === 0
                    ? { rotate: [-32, 26, -18, 30, -32] }
                    : { rotate: 42 }
              }
              transition={
                reduced
                  ? undefined
                  : activeStep === 0
                    ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.6, ease: "easeOut" }
              }
            >
              <polygon
                points="66,181 70,192 66,195 62,192"
                fill="var(--landing-burgundy)"
              />
              <polygon
                points="66,203 70,192 66,189 62,192"
                fill="var(--landing-ink)"
                fillOpacity="0.45"
              />
            </motion.g>
          </g>

          {/* === TITIK 02 (TENGAH): Jembatan Batu Bartın & Sapaan Komunitas === */}
          <g
            onClick={() => onSelectStep(1)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Tahap 2: Terhubung lewat komunitas"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectStep(1);
              }
            }}
          >
            {/* Jembatan Lengkung Batu Bartın (Kemerli Köprü) */}
            <path
              d="M196 214L204 192H272L280 214H261C258 201 249 195 238 195C227 195 218 201 215 214H196Z"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Pagar parapet jembatan */}
            <rect
              x="202"
              y="186"
              width="72"
              height="7"
              rx="3.5"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.3"
            />

            {/* Dua Pin Chat Sapaan Kakak Tingkat yang Terhubung */}
            <motion.g
              animate={
                reduced
                  ? undefined
                  : activeStep === 1
                    ? { y: [0, -4, 0] }
                    : { y: 0 }
              }
              transition={
                reduced
                  ? undefined
                  : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
              }
            >
              {/* Bubble kiri (butter cream) */}
              <rect
                x="206"
                y="142"
                width="34"
                height="24"
                rx="8"
                fill="var(--landing-cream)"
                stroke="var(--landing-ink)"
                strokeWidth="2.3"
              />
              <circle cx="217" cy="154" r="2.2" fill="var(--landing-burgundy)" />
              <circle cx="223" cy="154" r="2.2" fill="var(--landing-burgundy)" />
              <circle cx="229" cy="154" r="2.2" fill="var(--landing-burgundy)" />

              {/* Bubble kanan (burgundy) */}
              <rect
                x="234"
                y="150"
                width="36"
                height="24"
                rx="8"
                fill="var(--landing-burgundy)"
                stroke="var(--landing-ink)"
                strokeWidth="2.3"
              />
              <path
                d="M246 162L250 166L258 158"
                stroke="var(--landing-cream)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
          </g>

          {/* === TITIK 03 (KANAN ATAS): Rumah Komunitas & Mercusuar Info PPI Bartın === */}
          <g
            onClick={() => onSelectStep(2)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label="Tahap 3: Satu rumah informasi Portal PPI Bartın"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectStep(2);
              }
            }}
          >
            {/* Gelombang Sinyal Notifikasi dari Atap Rumah PPI */}
            <motion.path
              d="M376 42C382 36 394 36 400 42"
              stroke="var(--landing-lamp-bright)"
              strokeWidth="2.4"
              strokeLinecap="round"
              animate={
                reduced
                  ? undefined
                  : { opacity: [0.25, 1, 0.25], y: [1, -2, 1] }
              }
              transition={
                reduced
                  ? undefined
                  : { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }
            />
            <motion.path
              d="M369 34C379 25 397 25 407 34"
              stroke="var(--landing-lamp-bright)"
              strokeOpacity="0.7"
              strokeWidth="2.2"
              strokeLinecap="round"
              animate={
                reduced
                  ? undefined
                  : { opacity: [0.15, 0.8, 0.15], y: [2, -3, 2] }
              }
              transition={
                reduced
                  ? undefined
                  : {
                      duration: 2,
                      delay: 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            />

            {/* Cerobong kecil */}
            <rect
              x="408"
              y="56"
              width="11"
              height="18"
              rx="2"
              fill="var(--landing-burgundy-deep)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
            />

            {/* Dinding Rumah Komunitas Anatolian/Bartın (butter cream) */}
            <rect
              x="352"
              y="78"
              width="72"
              height="56"
              rx="6"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.6"
            />

            {/* Atap pelana burgundy khas Turki */}
            <path
              d="M343 81L388 50L433 81H343Z"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />

            {/* Jendela lengkung menyala hangat */}
            <path
              d="M363 97C363 92.5817 366.582 89 371 89C375.418 89 379 92.5817 379 97V108H363V97Z"
              fill="var(--landing-lamp-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
            />
            <path
              d="M397 97C397 92.5817 400.582 89 405 89C409.418 89 413 92.5817 413 97V108H397V97Z"
              fill="var(--landing-lamp-bright)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
            />

            {/* Pintu kayu hangat di tengah */}
            <path
              d="M382 118C382 114.686 384.686 112 388 112C391.314 112 394 114.686 394 118V134H382V118Z"
              fill="var(--landing-wood)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
            />
          </g>

          {/* Titik Stasiun pada Jalur Peta */}
          {JOURNEY_STEPS.map((step, idx) => {
            const isPassed = idx <= activeStep;
            return (
              <circle
                key={step.number}
                cx={step.coords.x}
                cy={step.coords.y}
                r="6"
                fill={
                  isPassed
                    ? "var(--landing-lamp-bright)"
                    : "var(--landing-stage-surface)"
                }
                stroke="var(--landing-ink)"
                strokeWidth="2.2"
                onClick={() => onSelectStep(idx)}
                className="cursor-pointer"
              />
            );
          })}

          {/* Penanda Pelajar (Beacon Beranimasi) yang Meluncur antar 3 Titik */}
          <motion.g
            initial={false}
            animate={{
              x: current.coords.x,
              y: current.coords.y,
            }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 115, damping: 18 }
            }
          >
            {/* Halo berdenyut */}
            <motion.circle
              r="18"
              fill="var(--landing-lamp-bright)"
              fillOpacity="0.24"
              animate={reduced ? undefined : { scale: [0.88, 1.2, 0.88] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }
            />
            {/* Lingkaran pin aktif */}
            <circle
              r="10.5"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-cream)"
              strokeWidth="2.5"
            />
            {/* Bintang inti di tengah pin */}
            <path
              d="M0 -4.8L1.4 -1.4L4.8 0L1.4 1.4L0 4.8L-1.4 1.4L-4.8 0L-1.4 -1.4L0 -4.8Z"
              fill="var(--landing-lamp-bright)"
            />
          </motion.g>
        </svg>
      </div>

      {/* Kartu Caption Butter Cream di Bawah Peta Vektor */}
      <div className="mt-2.5 rounded-xl border-2 border-landing-ink bg-landing-cream px-3.5 py-2.5 text-landing-ink">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.number}
            initial={reduced ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex items-start justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="rounded bg-landing-burgundy px-1.5 py-0.5 font-mono text-[9.5px] font-bold tracking-wider text-landing-cream">
                  BAB {current.number}
                </span>
                <p className="truncate font-display text-sm font-semibold tracking-tight text-landing-ink sm:text-[15px]">
                  {current.title}
                </p>
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-landing-ink/80">
                {current.caption}
              </p>
            </div>

            {/* Indikator titik halaman mini */}
            <div className="mt-1 flex shrink-0 items-center gap-1.5">
              {JOURNEY_STEPS.map((s, idx) => (
                <button
                  key={s.number}
                  type="button"
                  aria-label={`Pilih tahap ${s.number}: ${s.title}`}
                  onClick={() => onSelectStep(idx)}
                  className={`h-2 cursor-pointer rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-burgundy ${
                    idx === activeStep
                      ? "w-5 bg-landing-burgundy"
                      : "w-2 bg-landing-ink/25 hover:bg-landing-ink/45"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
