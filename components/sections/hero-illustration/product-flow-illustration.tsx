"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  IconArrowUpRight,
  IconCalendarEvent,
  IconChartBar,
  IconCheck,
  IconSpeakerphone,
} from "@tabler/icons-react";
import { AnimatePresence, motion } from "motion/react";

type StreamKey = "berita" | "acara" | "kas";

type StreamConfig = {
  key: StreamKey;
  shortTab: string;
  chaosSource: string;
  chaosBadge: string;
  chaosSnippet: string;
  chaosRotate: string;
  yAnchor: number;
  portalCategory: string;
  portalTitle: string;
  portalSummary: string;
  chips: [string, string];
  ctaLabel: string;
  ctaHref: string;
  icon: typeof IconSpeakerphone;
};

const STREAMS: StreamConfig[] = [
  {
    key: "berita",
    shortTab: "Berita",
    chaosSource: "Grup Chat Angkatan",
    chaosBadge: "128+",
    chaosSnippet: "“Link daftar beasiswa tadi ketimbun di mana?”",
    chaosRotate: "-rotate-[1.5deg]",
    yAnchor: 36,
    portalCategory: "Arsip Pengumuman & Akademik",
    portalTitle: "Info Beasiswa & Kabar Kampus",
    portalSummary: "Tersusun rapi per kategori, mudah dicari kapan saja.",
    chips: ["Resmi Pengurus", "Arsip Permanen"],
    ctaLabel: "Jelajahi Berita",
    ctaHref: "/berita",
    icon: IconSpeakerphone,
  },
  {
    key: "acara",
    shortTab: "Acara",
    chaosSource: "Poster & Story 24 Jam",
    chaosBadge: "Hilang",
    chaosSnippet: "“Kumpul Sabtu jadi jam berapa & di mana?”",
    chaosRotate: "rotate-[1.2deg]",
    yAnchor: 106,
    portalCategory: "Kalender Kegiatan Bartın",
    portalTitle: "Agenda, Lokasi & Pendaftaran",
    portalSummary: "Jadwal jelas lengkap dengan titik kumpul & kuota.",
    chips: ["Jadwal Terpusat", "Daftar 1-Klik"],
    ctaLabel: "Lihat Agenda",
    ctaHref: "/acara",
    icon: IconCalendarEvent,
  },
  {
    key: "kas",
    shortTab: "Kas",
    chaosSource: "File Lama di Chat",
    chaosBadge: "v3_final",
    chaosSnippet: "“Rekap kas terbaru yang file mana ya?”",
    chaosRotate: "-rotate-[1deg]",
    yAnchor: 176,
    portalCategory: "Transparansi Organisasi",
    portalTitle: "Buku Besar & Status Wajib Kas",
    portalSummary: "Catatan pemasukan, pengeluaran, dan rekap terbuka.",
    chips: ["Terbuka Anggota", "Sinkron Berkala"],
    ctaLabel: "Buka Portal",
    ctaHref: "/home",
    icon: IconChartBar,
  },
];

function PortalMicroGraphic({ streamKey }: { streamKey: StreamKey }) {
  if (streamKey === "berita") {
    return (
      <svg
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
        aria-hidden="true"
        className="size-13 shrink-0"
      >
        <rect
          x="3"
          y="3"
          width="50"
          height="50"
          rx="13"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />
        {/* Pita bookmark burgundy di kanan atas kartu */}
        <path
          d="M36 4H45V21L40.5 17.5L36 21V4Z"
          fill="var(--landing-burgundy)"
          stroke="var(--landing-ink)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Ilustrasi baris artikel rapi */}
        <rect
          x="11"
          y="14"
          width="18"
          height="6"
          rx="3"
          fill="var(--landing-burgundy)"
        />
        <rect
          x="11"
          y="25"
          width="32"
          height="4.5"
          rx="2.25"
          fill="var(--landing-ink)"
        />
        <rect
          x="11"
          y="33"
          width="26"
          height="4.5"
          rx="2.25"
          fill="var(--landing-ink)"
          fillOpacity="0.65"
        />
        <rect
          x="11"
          y="41"
          width="16"
          height="4.5"
          rx="2.25"
          fill="var(--landing-leaf)"
        />
      </svg>
    );
  }

  if (streamKey === "acara") {
    return (
      <svg
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
        aria-hidden="true"
        className="size-13 shrink-0"
      >
        <rect
          x="4"
          y="7"
          width="48"
          height="45"
          rx="12"
          fill="var(--landing-cream-soft)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />
        {/* Kepala kalender sobek burgundy */}
        <path
          d="M4 19C4 12.3726 9.37258 7 16 7H40C46.6274 7 52 12.3726 52 19V21H4V19Z"
          fill="var(--landing-burgundy)"
          stroke="var(--landing-ink)"
          strokeWidth="2.2"
        />
        {/* Ring penjepit kalender */}
        <line
          x1="18"
          y1="3"
          x2="18"
          y2="11"
          stroke="var(--landing-ink)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="38"
          y1="3"
          x2="38"
          y2="11"
          stroke="var(--landing-ink)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Grid tanggal & tanda acara */}
        <rect
          x="13"
          y="28"
          width="8"
          height="7"
          rx="2"
          fill="var(--landing-ink)"
          fillOpacity="0.22"
        />
        <rect
          x="24"
          y="28"
          width="8"
          height="7"
          rx="2"
          fill="var(--landing-leaf)"
        />
        <rect
          x="35"
          y="28"
          width="8"
          height="7"
          rx="2"
          fill="var(--landing-ink)"
          fillOpacity="0.22"
        />
        <rect
          x="13"
          y="39"
          width="19"
          height="5"
          rx="2.5"
          fill="var(--landing-ink)"
          fillOpacity="0.55"
        />
      </svg>
    );
  }

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className="size-13 shrink-0"
    >
      <rect
        x="3"
        y="3"
        width="50"
        height="50"
        rx="13"
        fill="var(--landing-cream-soft)"
        stroke="var(--landing-ink)"
        strokeWidth="2.2"
      />
      {/* Grafik batang buku besar visual (tanpa angka palsu) */}
      <rect
        x="12"
        y="30"
        width="6.5"
        height="13"
        rx="2.5"
        fill="var(--landing-ink)"
        fillOpacity="0.3"
      />
      <rect
        x="21.5"
        y="23"
        width="6.5"
        height="20"
        rx="2.5"
        fill="var(--landing-burgundy)"
      />
      <rect
        x="31"
        y="26"
        width="6.5"
        height="17"
        rx="2.5"
        fill="var(--landing-ink)"
        fillOpacity="0.3"
      />
      <rect
        x="40.5"
        y="16"
        width="6.5"
        height="27"
        rx="2.5"
        fill="var(--landing-leaf)"
      />
      <line
        x1="10"
        y1="43.5"
        x2="49"
        y2="43.5"
        stroke="var(--landing-ink)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

type ProductFlowIllustrationProps = {
  reduced: boolean;
};

export function ProductFlowIllustration({
  reduced,
}: ProductFlowIllustrationProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = STREAMS[activeIndex];

  useEffect(() => {
    if (reduced || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STREAMS.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative z-10 mx-auto mt-7 w-full max-w-[760px] px-4 sm:mt-8 sm:px-6"
    >
      {/* Panggung Meja Komunitas Terpadu (rapat, tanpa celah jauh) */}
      <div className="relative mx-auto flex flex-col items-center justify-center md:flex-row md:items-center md:gap-0">
        {/* Dekorasi kiri bawah meja: Mug hangat dengan uap halus (desktop/tablet) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 -left-4 z-20 hidden sm:block"
        >
          <svg width="46" height="54" viewBox="0 0 46 54" fill="none">
            <motion.path
              d="M16 17C14 13 18 10 16 6"
              stroke="var(--landing-cream)"
              strokeOpacity="0.4"
              strokeWidth="2"
              strokeLinecap="round"
              animate={
                reduced
                  ? undefined
                  : { y: [0, -3, 0], opacity: [0.25, 0.6, 0.25] }
              }
              transition={
                reduced
                  ? undefined
                  : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
              }
            />
            <motion.path
              d="M24 15C22 11 26 8 24 4"
              stroke="var(--landing-lamp-glow)"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
              animate={
                reduced
                  ? undefined
                  : { y: [-2, 1, -2], opacity: [0.55, 0.2, 0.55] }
              }
              transition={
                reduced
                  ? undefined
                  : { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }
            />
            {/* Gagang mug */}
            <path
              d="M32 27H36C39.3137 27 42 29.6863 42 33C42 36.3137 39.3137 39 36 39H32"
              stroke="var(--landing-cream)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Badan mug burgundy & bibir cream */}
            <rect
              x="8"
              y="22"
              width="25"
              height="24"
              rx="6"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-ink)"
              strokeWidth="2.5"
            />
            <rect
              x="8"
              y="22"
              width="25"
              height="5"
              rx="2.5"
              fill="var(--landing-cream)"
              stroke="var(--landing-ink)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* SISI KIRI: 3 Kartu Info Tercecer yang Bertumpuk & Bisa Diklik */}
        <div
          role="tablist"
          aria-label="Sumber informasi mahasiswa sebelum masuk portal"
          className="relative z-10 flex w-full max-w-[260px] shrink-0 flex-col gap-2.5 md:w-[234px]"
        >
          {STREAMS.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = idx === activeIndex;

            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex w-full cursor-pointer items-start gap-2.5 rounded-xl border-2 px-3 py-2.5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow ${item.chaosRotate} ${
                  isSelected
                    ? "z-10 translate-x-1 border-landing-cream bg-landing-cream text-landing-ink"
                    : "border-landing-cream/16 bg-landing-surface/90 text-landing-cream hover:border-landing-cream/35"
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg border ${
                    isSelected
                      ? "border-landing-ink bg-landing-burgundy text-landing-cream"
                      : "border-landing-cream/15 bg-landing-bg text-landing-cream-muted"
                  }`}
                >
                  <Icon aria-hidden className="size-3.5" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`truncate text-[11px] font-bold ${
                        isSelected ? "text-landing-ink" : "text-landing-cream"
                      }`}
                    >
                      {item.chaosSource}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                        isSelected
                          ? "bg-landing-burgundy text-landing-cream"
                          : "bg-landing-burgundy/45 text-landing-cream"
                      }`}
                    >
                      {item.chaosBadge}
                    </span>
                  </div>
                  <p
                    className={`mt-0.5 line-clamp-1 text-[10.5px] leading-snug ${
                      isSelected
                        ? "font-medium text-landing-ink/80"
                        : "text-landing-cream-muted"
                    }`}
                  >
                    {item.chaosSnippet}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* TENGAH (Desktop): Jalur Konvergensi Vektor 3-ke-1 + Node Hub PPI (rapat 116px) */}
        <div
          aria-hidden="true"
          className="relative z-0 hidden shrink-0 items-center justify-center md:flex"
        >
          <svg
            width="118"
            height="212"
            viewBox="0 0 118 212"
            fill="none"
            className="w-[106px] lg:w-[118px]"
          >
            {/* 3 Jalur Konvergensi dari 3 Kartu Kiri ke Node Hub (62, 106) */}
            {STREAMS.map((stream, idx) => {
              const isSelected = idx === activeIndex;
              const y0 = stream.yAnchor;
              const pathD = `M 0 ${y0} C 32 ${y0}, 32 106, 62 106`;

              return (
                <g key={stream.key}>
                  <motion.path
                    d={pathD}
                    stroke={
                      isSelected
                        ? "var(--landing-lamp-glow)"
                        : "var(--landing-cream)"
                    }
                    strokeOpacity={isSelected ? 0.9 : 0.2}
                    strokeWidth={isSelected ? 2.6 : 1.8}
                    strokeDasharray={isSelected ? "6 5" : "4 5"}
                    strokeLinecap="round"
                    animate={
                      isSelected && !reduced
                        ? { strokeDashoffset: [0, -44] }
                        : undefined
                    }
                    transition={
                      isSelected && !reduced
                        ? { duration: 1.4, repeat: Infinity, ease: "linear" }
                        : undefined
                    }
                  />
                  {/* Titik jangkar kiri tiap kartu */}
                  <circle
                    cx="3"
                    cy={y0}
                    r={isSelected ? 4 : 2.5}
                    fill={
                      isSelected
                        ? "var(--landing-lamp-glow)"
                        : "var(--landing-cream)"
                    }
                    fillOpacity={isSelected ? 1 : 0.35}
                  />
                </g>
              );
            })}

            {/* Jalur Keluaran Tunggal dari Hub (62, 106) ke Jendela Portal (118, 106) */}
            <motion.line
              x1="62"
              y1="106"
              x2="116"
              y2="106"
              stroke="var(--landing-lamp-glow)"
              strokeWidth="2.8"
              strokeDasharray="6 5"
              strokeLinecap="round"
              animate={reduced ? undefined : { strokeDashoffset: [0, -44] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 1.2, repeat: Infinity, ease: "linear" }
              }
            />

            {/* Paket data bercahaya yang meluncur dari kartu aktif -> Hub -> Jendela Portal */}
            {!reduced && (
              <motion.circle
                key={active.key}
                r="4.5"
                fill="var(--landing-cream)"
                stroke="var(--landing-burgundy)"
                strokeWidth="2"
                animate={{
                  cx: [4, 32, 62, 92, 114],
                  cy: [
                    active.yAnchor,
                    (active.yAnchor + 106) * 0.5,
                    106,
                    106,
                    106,
                  ],
                  opacity: [0, 1, 1, 1, 0],
                }}
                transition={{
                  duration: 1.7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}

            {/* Lingkaran Orbit Putus-Putus di sekeliling Hub Tengah */}
            <motion.circle
              cx="62"
              cy="106"
              r="23"
              fill="var(--landing-bg)"
              fillOpacity="0.85"
              stroke="var(--landing-cream)"
              strokeOpacity="0.32"
              strokeWidth="1.8"
              strokeDasharray="4 4"
              style={{ transformOrigin: "62px 106px" }}
              animate={reduced ? undefined : { rotate: 360 }}
              transition={
                reduced
                  ? undefined
                  : { duration: 24, repeat: Infinity, ease: "linear" }
              }
            />

            {/* Medali Hub Tengah Burgundy */}
            <motion.circle
              cx="62"
              cy="106"
              r="15"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-cream)"
              strokeWidth="2.4"
              style={{ transformOrigin: "62px 106px" }}
              animate={reduced ? undefined : { scale: [0.96, 1.06, 0.96] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
              }
            />
            {/* Simbol Bintang Konvergensi 4-Sudut di dalam Hub */}
            <path
              d="M62 98L64.3 103.7L70 106L64.3 108.3L62 114L59.7 108.3L54 106L59.7 103.7L62 98Z"
              fill="var(--landing-lamp-glow)"
            />
          </svg>
        </div>

        {/* TENGAH (Mobile): Konektor Vertikal Rapat */}
        <div
          aria-hidden="true"
          className="my-1 flex items-center justify-center md:hidden"
        >
          <svg width="56" height="44" viewBox="0 0 56 44" fill="none">
            <motion.line
              x1="28"
              y1="2"
              x2="28"
              y2="42"
              stroke="var(--landing-lamp-glow)"
              strokeWidth="2.5"
              strokeDasharray="5 5"
              animate={reduced ? undefined : { strokeDashoffset: [0, -30] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 1.4, repeat: Infinity, ease: "linear" }
              }
            />
            <circle
              cx="28"
              cy="22"
              r="10"
              fill="var(--landing-burgundy)"
              stroke="var(--landing-cream)"
              strokeWidth="2"
            />
            <circle cx="28" cy="22" r="3.5" fill="var(--landing-lamp-glow)" />
          </svg>
        </div>

        {/* SISI KANAN: Jendela Aplikasi 2D Flat Vector `ppi-bartin.org` */}
        <div className="relative z-10 w-full max-w-[364px] flex-1">
          <div className="rounded-2xl border-[2.5px] border-landing-cream/30 bg-landing-ink p-2">
            {/* Bar Atas Jendela Web/Portal */}
            <div className="mb-2 flex items-center justify-between gap-2 px-1.5 pt-0.5">
              {/* 3 titik jendela */}
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-landing-burgundy-hover" />
                <span className="size-2.5 rounded-full bg-landing-lamp-glow" />
                <span className="size-2.5 rounded-full bg-landing-leaf-light" />
              </div>

              {/* Pill domain */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-landing-cream/15 bg-landing-surface px-2.5 py-0.5 font-mono text-[10px] text-landing-cream-muted">
                <span className="size-1.5 rounded-full bg-landing-leaf-light" />
                portal.ppibartin
              </div>

              {/* Mini-tab switcher terintegrasi di toolbar jendela */}
              <div className="flex items-center gap-0.5">
                {STREAMS.map((s, idx) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer rounded-md px-1.5 py-0.5 font-mono text-[9.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-landing-lamp-glow ${
                      idx === activeIndex
                        ? "bg-landing-burgundy text-landing-cream"
                        : "text-landing-cream-muted hover:text-landing-cream"
                    }`}
                  >
                    {s.shortTab}
                  </button>
                ))}
              </div>
            </div>

            {/* Kanvas Dalam Jendela Butter Cream */}
            <div className="rounded-xl border-2 border-landing-ink bg-landing-cream p-3.5 text-left text-landing-ink">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.key}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                >
                  <div className="flex items-start gap-3">
                    <PortalMicroGraphic streamKey={active.key} />

                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-landing-burgundy">
                        {active.portalCategory}
                      </p>
                      <p className="mt-0.5 font-display text-[1.15rem] font-semibold leading-snug tracking-tight text-landing-ink">
                        {active.portalTitle}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-landing-ink/75">
                        {active.portalSummary}
                      </p>
                    </div>
                  </div>

                  {/* Baris Chip Terverifikasi + Tombol Aksi Rapat */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-landing-ink/15 pt-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {active.chips.map((chip) => (
                        <span
                          key={chip}
                          className="inline-flex items-center gap-1 rounded-md border border-landing-leaf/50 bg-landing-leaf/12 px-2 py-0.5 font-mono text-[9.5px] font-bold text-landing-leaf"
                        >
                          <IconCheck
                            aria-hidden
                            className="size-2.5 stroke-[3]"
                          />
                          {chip}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={active.ctaHref}
                      className="inline-flex h-7 items-center gap-1 rounded-lg border-2 border-landing-ink bg-landing-burgundy px-2.5 text-[11px] font-bold text-landing-cream transition-colors hover:bg-landing-burgundy-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-burgundy"
                    >
                      {active.ctaLabel}
                      <IconArrowUpRight aria-hidden className="size-3" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Tanaman Pot Vektor 2D di Sudut Kanan Meja (membuat suasana sejuk & hangat) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -bottom-2.5 z-20 hidden sm:block"
          >
            <svg width="64" height="78" viewBox="0 0 64 78" fill="none">
              <motion.g
                style={{ transformOrigin: "32px 52px" }}
                animate={reduced ? undefined : { rotate: [-2.2, 2.2, -2.2] }}
                transition={
                  reduced
                    ? undefined
                    : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
                }
              >
                {/* Daun kiri & kanan vektor 2D */}
                <path
                  d="M31 50C18 46 10 35 12 23C22 25 30 35 31 50Z"
                  fill="var(--landing-leaf)"
                  stroke="var(--landing-ink)"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M33 50C46 45 54 34 52 21C42 24 34 35 33 50Z"
                  fill="var(--landing-leaf-light)"
                  stroke="var(--landing-ink)"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                {/* Daun tengah tegak */}
                <path
                  d="M32 51C24 37 25 19 32 9C39 19 40 37 32 51Z"
                  fill="var(--landing-leaf-light)"
                  stroke="var(--landing-ink)"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                {/* Tulang daun tengah */}
                <line
                  x1="32"
                  y1="17"
                  x2="32"
                  y2="49"
                  stroke="var(--landing-ink)"
                  strokeOpacity="0.45"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Bibir & badan pot keramik butter cream + pita burgundy */}
              <path
                d="M20 53H44L41 74H23L20 53Z"
                fill="var(--landing-cream)"
                stroke="var(--landing-ink)"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <rect
                x="18"
                y="49"
                width="28"
                height="6"
                rx="3"
                fill="var(--landing-burgundy)"
                stroke="var(--landing-ink)"
                strokeWidth="2.3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Garis Lantai / Meja Tipis Pemersatu Panggung */}
      <div
        aria-hidden="true"
        className="mx-auto mt-2.5 h-px w-full max-w-[680px]"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--landing-border) 20%, var(--landing-border) 80%, transparent)",
        }}
      />
    </motion.div>
  );
}
