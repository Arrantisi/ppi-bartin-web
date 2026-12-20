"use client";

import { useEffect, useState } from "react";
import {
  IconExternalLink,
  IconFileText,
  IconReportMoney,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";

const LEDGER_ITEMS = [
  {
    key: "ledger",
    icon: IconReportMoney,
    title: "Pemasukan & pengeluaran",
    description: "Tercatat rapi dan diperbarui berkala oleh bendahara.",
  },
  {
    key: "sheets",
    icon: IconFileText,
    title: "Laporan via Google Sheets",
    description: "Format tabel terbuka yang nyaman dibaca di HP & laptop.",
  },
  {
    key: "oneclick",
    icon: IconExternalLink,
    title: "Akses satu klik",
    description: "Langsung membuka buku besar organisasi tanpa birokrasi.",
  },
] as const;

export function FinanceLedgerVector() {
  const reduced = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LEDGER_ITEMS.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="rounded-2xl border-[2.5px] border-landing-cream/22 bg-landing-surface/80 p-3 sm:p-4"
    >
      {/* Header Status */}
      <div className="mb-3 flex items-center justify-between gap-3 px-1">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-landing-cream-muted">
            Status Laporan
          </p>
          <h3 className="font-display text-base font-medium text-landing-cream">
            Buku Besar Organisasi
          </h3>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-landing-leaf/50 bg-landing-leaf/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-landing-leaf-light">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-landing-leaf-light"
          />
          Tersedia
        </span>
      </div>

      {/* Panggung Vektor 2D Beranimasi: Buku Besar Bendahara -> Spreadsheet Terbuka */}
      <div className="overflow-hidden rounded-xl border-2 border-landing-ink bg-landing-ink">
        <svg
          viewBox="0 0 460 196"
          fill="none"
          role="img"
          aria-label="Ilustrasi vektor buku besar bendahara tersinkron ke tabel spreadsheet terbuka"
          className="block h-auto w-full select-none"
        >
          {/* Cahaya latar */}
          <circle
            cx={activeIndex === 0 ? 112 : 332}
            cy="98"
            r="76"
            fill="var(--landing-lamp-glow)"
            fillOpacity="0.12"
            style={{ transition: "cx 450ms ease" }}
          />

          {/* === KIRI: Buku Catatan Bendahara Vektor 2D === */}
          <motion.g
            animate={
              !reduced && activeIndex === 0 ? { y: [-2.5, 2.5, -2.5] } : { y: 0 }
            }
            transition={
              !reduced && activeIndex === 0
                ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.3 }
            }
          >
            {/* Sampul buku burgundy */}
            <rect
              x="28"
              y="40"
              width="156"
              height="118"
              rx="12"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="2.6"
            />
            {/* Halaman kiri & kanan buku terbuka (butter cream) */}
            <rect
              x="36"
              y="46"
              width="68"
              height="104"
              rx="6"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
            />
            <rect
              x="108"
              y="46"
              width="68"
              height="104"
              rx="6"
              fill="var(--landing-cream-soft)"
              stroke="var(--landing-ink)"
              strokeWidth="2.2"
            />
            {/* Cincin jilid tengah */}
            {[64, 86, 108, 130].map((cy) => (
              <rect
                key={cy}
                x="100"
                y={cy}
                width="12"
                height="5"
                rx="2.5"
                fill="var(--landing-burgundy-deep)"
                stroke="var(--landing-ink)"
                strokeWidth="1.6"
              />
            ))}

            {/* Baris debit (hijau daun) di halaman kiri — tanpa angka palsu */}
            <rect
              x="46"
              y="60"
              width="16"
              height="7"
              rx="3.5"
              fill="var(--landing-leaf)"
            />
            <rect
              x="46"
              y="74"
              width="46"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.75"
            />
            <rect
              x="46"
              y="85"
              width="36"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.45"
            />
            <line
              x1="46"
              y1="100"
              x2="92"
              y2="100"
              stroke="var(--landing-ink)"
              strokeOpacity="0.2"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
            <rect
              x="46"
              y="110"
              width="16"
              height="7"
              rx="3.5"
              fill="var(--landing-leaf)"
            />
            <rect
              x="46"
              y="123"
              width="42"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.65"
            />

            {/* Baris kredit (burgundy) di halaman kanan */}
            <rect
              x="118"
              y="60"
              width="18"
              height="7"
              rx="3.5"
              fill="var(--landing-burgundy)"
            />
            <rect
              x="118"
              y="74"
              width="44"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.7"
            />
            <rect
              x="118"
              y="85"
              width="32"
              height="5.5"
              rx="2.75"
              fill="var(--landing-wood)"
              fillOpacity="0.5"
            />
            <rect
              x="118"
              y="108"
              width="46"
              height="26"
              rx="6"
              fill="var(--landing-leaf)"
              fillOpacity="0.16"
              stroke="var(--landing-leaf)"
              strokeWidth="1.8"
            />
            <path
              d="M135 121L139 125L147 117"
              stroke="var(--landing-leaf)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* === TENGAH: Jalur Sinkronisasi Putus-Putus === */}
          <motion.path
            d="M 190 98 Q 222 72 254 98"
            stroke="var(--landing-lamp-glow)"
            strokeOpacity="0.7"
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
                cx: [192, 222, 252],
                cy: [98, 84, 98],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {/* === KANAN: Jendela Tabel Google Sheets Vektor 2D === */}
          <g>
            <rect
              x="260"
              y="32"
              width="172"
              height="130"
              rx="13"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2.6"
            />
            {/* Bar kepala spreadsheet hijau daun */}
            <path
              d="M260 45C260 37.8203 265.82 32 273 32H419C426.18 32 432 37.8203 432 45V56H260V45Z"
              fill="var(--landing-leaf)"
              stroke="var(--landing-ink)"
              strokeWidth="2.6"
            />
            <circle cx="275" cy="44" r="3" fill="var(--landing-cream)" />
            <circle
              cx="285"
              cy="44"
              r="3"
              fill="var(--landing-cream)"
              fillOpacity="0.65"
            />
            <rect
              x="368"
              y="39"
              width="50"
              height="10"
              rx="5"
              fill="var(--landing-ink)"
              fillOpacity="0.28"
            />

            {/* Grid Kolom & Baris Spreadsheet (visual murni, tanpa angka palsu) */}
            {[74, 96, 118, 140].map((y) => (
              <line
                key={y}
                x1="270"
                y1={y}
                x2="422"
                y2={y}
                stroke="var(--landing-ink)"
                strokeOpacity="0.16"
                strokeWidth="1.6"
              />
            ))}
            <line
              x1="312"
              y1="58"
              x2="312"
              y2="154"
              stroke="var(--landing-ink)"
              strokeOpacity="0.16"
              strokeWidth="1.6"
            />
            <line
              x1="378"
              y1="58"
              x2="378"
              y2="154"
              stroke="var(--landing-ink)"
              strokeOpacity="0.16"
              strokeWidth="1.6"
            />

            {/* Isi sel-sel tabel */}
            <rect
              x="276"
              y="63"
              width="26"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.5"
            />
            <rect
              x="320"
              y="63"
              width="44"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
            />
            <rect
              x="386"
              y="62"
              width="26"
              height="7"
              rx="3.5"
              fill="var(--landing-leaf)"
            />

            <rect
              x="276"
              y="83"
              width="22"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.45"
            />
            <rect
              x="320"
              y="83"
              width="36"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.75"
            />
            <rect
              x="386"
              y="82"
              width="26"
              height="7"
              rx="3.5"
              fill="var(--landing-burgundy)"
            />

            <rect
              x="276"
              y="105"
              width="28"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.45"
            />
            <rect
              x="320"
              y="105"
              width="48"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.75"
            />
            <rect
              x="386"
              y="104"
              width="26"
              height="7"
              rx="3.5"
              fill="var(--landing-leaf)"
            />

            <rect
              x="276"
              y="127"
              width="24"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.45"
            />
            <rect
              x="320"
              y="127"
              width="40"
              height="5.5"
              rx="2.75"
              fill="var(--landing-ink)"
              fillOpacity="0.75"
            />
            <rect
              x="386"
              y="126"
              width="26"
              height="7"
              rx="3.5"
              fill="var(--landing-leaf)"
            />
          </g>

          {/* Kaca Pembesar Audit Anggota yang Bergeser Halus */}
          <motion.g
            animate={
              reduced
                ? undefined
                : activeIndex === 2
                  ? { x: [-24, 12, -24], y: [-12, 8, -12], scale: 1.05 }
                  : { x: [-8, 8, -8], y: [0, -6, 0], scale: 1 }
            }
            transition={
              reduced
                ? undefined
                : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
            }
            style={{ transformOrigin: "392px 124px" }}
          >
            <line
              x1="408"
              y1="140"
              x2="430"
              y2="162"
              stroke="var(--landing-burgundy)"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            <line
              x1="408"
              y1="140"
              x2="430"
              y2="162"
              stroke="var(--landing-ink)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle
              cx="392"
              cy="124"
              r="22"
              fill="var(--landing-lamp-glow)"
              fillOpacity="0.24"
              stroke="var(--landing-ink)"
              strokeWidth="2.8"
            />
            <circle
              cx="392"
              cy="124"
              r="18"
              stroke="var(--landing-cream)"
              strokeWidth="2"
            />
            <path
              d="M382 114C385 111 389 110 393 110.5"
              stroke="var(--landing-cream)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Bintang Sparkle */}
          <motion.path
            d="M222 36L224 41L229 43L224 45L222 50L220 45L215 43L220 41L222 36Z"
            fill="var(--landing-lamp-glow)"
            style={{ transformOrigin: "222px 43px" }}
            animate={
              reduced
                ? undefined
                : { scale: [0.85, 1.18, 0.85], opacity: [0.5, 1, 0.5] }
            }
            transition={
              reduced
                ? undefined
                : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
            }
          />
        </svg>
      </div>

      {/* 3 Baris Kapabilitas Interaktif */}
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {LEDGER_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          const isSelected = idx === activeIndex;

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              className={`flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow ${
                isSelected
                  ? "border-landing-cream/35 bg-landing-bg text-landing-cream"
                  : "border-landing-border bg-landing-bg/45 text-landing-cream-muted hover:border-landing-cream/20 hover:text-landing-cream"
              }`}
            >
              <span
                className={`inline-flex size-7 items-center justify-center rounded-lg border ${
                  isSelected
                    ? "border-landing-burgundy bg-landing-burgundy text-landing-cream"
                    : "border-landing-border bg-landing-surface text-landing-cream-muted"
                }`}
              >
                <Icon aria-hidden className="size-3.5" />
              </span>
              <p className="mt-2 text-xs font-semibold text-landing-cream">
                {item.title}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-landing-cream-muted">
                {item.description}
              </p>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
