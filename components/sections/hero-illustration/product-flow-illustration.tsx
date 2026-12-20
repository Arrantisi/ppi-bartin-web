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

type FlowKey = "pengumuman" | "agenda" | "keuangan";

type FlowItem = {
  key: FlowKey;
  tabLabel: string;
  slipStamp: string;
  slipCount: string;
  phoneTitle: string;
  phoneCode: string;
  categoryMeta: string;
  headline: string;
  badgeText: string;
  badgeMeta: string;
  ctaLabel: string;
  ctaHref: string;
  icon: typeof IconSpeakerphone;
};

const FLOW_ITEMS: FlowItem[] = [
  {
    key: "pengumuman",
    tabLabel: "Pengumuman",
    slipStamp: "TENGGELAM",
    slipCount: "99+ chat grup",
    phoneTitle: "Pengumuman Resmi",
    phoneCode: "PPI-BARTIN · INFO",
    categoryMeta: "Berita & Beasiswa Mahasiswa",
    headline: "Info Akademik & Beasiswa",
    badgeText: "TERVERIFIKASI",
    badgeMeta: "Pengurus PPI · Tersimpan rapi",
    ctaLabel: "Lihat Berita",
    ctaHref: "/berita",
    icon: IconSpeakerphone,
  },
  {
    key: "agenda",
    tabLabel: "Agenda",
    slipStamp: "KELEWAT",
    slipCount: "Tersebar di story",
    phoneTitle: "Agenda Kegiatan",
    phoneCode: "PPI-BARTIN · ACARA",
    categoryMeta: "Kalender Komunitas Bartın",
    headline: "Kumpul & Diskusi Anggota",
    badgeText: "TERJADWAL",
    badgeMeta: "Pengingat & lokasi jelas",
    ctaLabel: "Cek Agenda",
    ctaHref: "/acara",
    icon: IconCalendarEvent,
  },
  {
    key: "keuangan",
    tabLabel: "Keuangan",
    slipStamp: "TERCECER",
    slipCount: "File lama di grup",
    phoneTitle: "Transparansi Kas",
    phoneCode: "PPI-BARTIN · REKAP",
    categoryMeta: "Laporan Terbuka Anggota",
    headline: "Buku Besar & Wajib Kas",
    badgeText: "TRANSPARAN",
    badgeMeta: "Sinkron berkala · Terbuka",
    ctaLabel: "Masuk Portal",
    ctaHref: "/home",
    icon: IconChartBar,
  },
];

type ProductFlowIllustrationProps = {
  reduced: boolean;
};

function CategorySwitcher({
  activeIndex,
  onSelect,
  className = "",
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label="Pilih contoh alur informasi Portal PPI Bartın"
      className={`inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-landing-border bg-landing-surface/90 p-1 backdrop-blur-xs ${className}`}
    >
      {FLOW_ITEMS.map((item, idx) => {
        const Icon = item.icon;
        const isSelected = idx === activeIndex;

        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(idx)}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow ${
              isSelected
                ? "bg-landing-burgundy text-landing-cream"
                : "text-landing-cream-muted hover:bg-landing-bg/60 hover:text-landing-cream"
            }`}
          >
            <Icon aria-hidden className="size-3" />
            {item.tabLabel}
          </button>
        );
      })}
    </div>
  );
}

export function ProductFlowIllustration({
  reduced,
}: ProductFlowIllustrationProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = FLOW_ITEMS[activeIndex];
  const ActiveIcon = active.icon;

  useEffect(() => {
    if (reduced || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FLOW_ITEMS.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative z-10 mx-auto mt-5 flex w-full max-w-[920px] flex-col items-center px-4 sm:mt-6 sm:px-6"
    >
      {/* Pemilih kategori di atas khusus layar mobile */}
      <CategorySwitcher
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
        className="mb-5 md:hidden"
      />

      {/* Panggung Ilustrasi Vektor 2D Seimbang: Kiri (Dispenser Chat) -> Tengah (Jembatan & Tab) -> Kanan (Mockup HP) */}
      <div className="flex w-full flex-col items-center justify-center gap-2 md:flex-row md:items-end md:justify-between md:gap-3">
        {/* KIRI: Dispenser Chat Grup & Lembaran Info Tercecer */}
        <div className="relative flex shrink-0 flex-col items-center">
          <svg
            viewBox="0 0 340 318"
            fill="none"
            aria-hidden="true"
            className="h-auto w-[240px] select-none sm:w-[254px] lg:w-[268px]"
          >
            {/* Bayangan oval datar di lantai */}
            <ellipse
              cx="166"
              cy="304"
              rx="114"
              ry="9"
              fill="var(--landing-cream)"
              fillOpacity="0.1"
            />

            {/* Orbit lingkaran putus-putus berputar pelan */}
            <motion.circle
              cx="166"
              cy="156"
              r="124"
              stroke="var(--landing-cream)"
              strokeOpacity="0.22"
              strokeWidth="2"
              strokeDasharray="7 7"
              style={{ transformOrigin: "166px 156px" }}
              animate={reduced ? undefined : { rotate: 360 }}
              transition={
                reduced
                  ? undefined
                  : { duration: 54, repeat: Infinity, ease: "linear" }
              }
            />

            {/* Lingkaran latar panggung kiri */}
            <circle
              cx="166"
              cy="156"
              r="104"
              fill="var(--landing-surface)"
              stroke="var(--landing-cream)"
              strokeOpacity="0.14"
              strokeWidth="2"
            />

            {/* Mesin / Header Slot Notifikasi Grup Chat */}
            <rect
              x="56"
              y="44"
              width="200"
              height="58"
              rx="16"
              fill="var(--landing-ink)"
              stroke="var(--landing-cream)"
              strokeOpacity="0.32"
              strokeWidth="2.8"
            />
            {/* Pill badge 99+ */}
            <rect
              x="72"
              y="55"
              width="40"
              height="16"
              rx="8"
              fill="var(--landing-burgundy)"
            />
            <text
              x="92"
              y="66.5"
              textAnchor="middle"
              fill="var(--landing-cream)"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              99+
            </text>

            {/* Dua lampu indikator mesin */}
            <motion.circle
              cx="218"
              cy="62"
              r="4.5"
              fill="var(--landing-lamp-glow)"
              animate={reduced ? undefined : { opacity: [0.45, 1, 0.45] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
              }
            />
            <circle cx="233" cy="62" r="4.5" fill="var(--landing-leaf-light)" />

            {/* Celah slot keluarnya kertas chat */}
            <rect
              x="76"
              y="77"
              width="160"
              height="12"
              rx="6"
              fill="var(--landing-bg)"
            />

            {/* Lembaran Kertas Chat Bergerigi yang keluar dari slot */}
            <motion.g
              key={active.key}
              initial={reduced ? false : { y: -10, opacity: 0.85 }}
              animate={
                reduced
                  ? undefined
                  : {
                      y: [0, 3.5, 0],
                      opacity: 1,
                    }
              }
              transition={{
                y: {
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                opacity: { duration: 0.28 },
              }}
            >
              <path
                d="M90 83H222V266L210 256L198 266L186 256L174 266L162 256L150 266L138 256L126 266L114 256L102 266L90 256V83Z"
                fill="var(--landing-cream)"
                stroke="var(--landing-ink)"
                strokeWidth="3"
                strokeLinejoin="round"
              />

              {/* Baris kepala pesan */}
              <rect
                x="104"
                y="100"
                width="25"
                height="25"
                rx="7"
                fill="var(--landing-burgundy)"
              />
              <path
                d="M111 112.5C113.5 109 119.5 109 122 112.5"
                stroke="var(--landing-cream)"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <rect
                x="138"
                y="103"
                width="66"
                height="8"
                rx="4"
                fill="var(--landing-ink)"
              />
              <rect
                x="138"
                y="116"
                width="46"
                height="6"
                rx="3"
                fill="var(--landing-wood)"
                fillOpacity="0.55"
              />

              {/* Garis putus-putus pembatas 1 */}
              <line
                x1="104"
                y1="139"
                x2="207"
                y2="139"
                stroke="var(--landing-ink)"
                strokeOpacity="0.28"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              {/* Baris-baris chat menumpuk */}
              <rect
                x="104"
                y="151"
                width="60"
                height="8"
                rx="4"
                fill="var(--landing-ink)"
                fillOpacity="0.78"
              />
              <rect
                x="173"
                y="151"
                width="34"
                height="8"
                rx="4"
                fill="var(--landing-ink)"
              />
              <rect
                x="104"
                y="167"
                width="45"
                height="7"
                rx="3.5"
                fill="var(--landing-wood)"
                fillOpacity="0.55"
              />
              <rect
                x="180"
                y="167"
                width="27"
                height="7"
                rx="3.5"
                fill="var(--landing-wood)"
                fillOpacity="0.55"
              />

              {/* Garis putus-putus pembatas 2 */}
              <line
                x1="104"
                y1="186"
                x2="207"
                y2="186"
                stroke="var(--landing-ink)"
                strokeOpacity="0.28"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              <rect
                x="104"
                y="198"
                width="40"
                height="8"
                rx="4"
                fill="var(--landing-ink)"
                fillOpacity="0.65"
              />
              <rect
                x="160"
                y="198"
                width="47"
                height="8"
                rx="4"
                fill="var(--landing-burgundy)"
              />

              {/* Kotak cap miring di bagian bawah kertas */}
              <g transform="rotate(-2.5 156 232)">
                <rect
                  x="110"
                  y="217"
                  width="92"
                  height="27"
                  rx="7"
                  fill="var(--landing-burgundy)"
                  fillOpacity="0.12"
                  stroke="var(--landing-burgundy)"
                  strokeWidth="2.2"
                />
                <text
                  x="156"
                  y="234.5"
                  textAnchor="middle"
                  fill="var(--landing-burgundy)"
                  fontSize="10.5"
                  fontWeight="800"
                  letterSpacing="0.08em"
                  fontFamily="var(--font-mono)"
                >
                  {active.slipStamp}
                </text>
              </g>
            </motion.g>

            {/* Stempel Vektor 2D di kanan kertas */}
            <motion.g
              key={`stamp-${active.key}`}
              initial={reduced ? false : { y: -8, rotate: 6 }}
              animate={
                reduced
                  ? undefined
                  : {
                      y: [0, -5, 0],
                      rotate: [0, 2.5, 0],
                    }
              }
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "266px 218px" }}
            >
              <circle
                cx="266"
                cy="176"
                r="13.5"
                fill="var(--landing-cream)"
                stroke="var(--landing-ink)"
                strokeWidth="3"
              />
              <path
                d="M259 188H273L278 212H254L259 188Z"
                fill="var(--landing-cream)"
                stroke="var(--landing-ink)"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <rect
                x="236"
                y="212"
                width="60"
                height="15"
                rx="7"
                fill="var(--landing-burgundy)"
                stroke="var(--landing-ink)"
                strokeWidth="3"
              />
              <rect
                x="242"
                y="227"
                width="48"
                height="8"
                rx="3.5"
                fill="var(--landing-leaf)"
                stroke="var(--landing-ink)"
                strokeWidth="2.8"
              />
            </motion.g>

            {/* Bintang Sparkle 4-sudut */}
            <motion.path
              d="M62 208L66 218L76 222L66 226L62 236L58 226L48 222L58 218L62 208Z"
              fill="var(--landing-leaf-light)"
              style={{ transformOrigin: "62px 222px" }}
              animate={
                reduced
                  ? undefined
                  : { scale: [0.85, 1.15, 0.85], opacity: [0.7, 1, 0.7] }
              }
              transition={
                reduced
                  ? undefined
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
            />
            <motion.path
              d="M282 90L284.8 97.2L292 100L284.8 102.8L282 110L279.2 102.8L272 100L279.2 97.2L282 90Z"
              fill="var(--landing-lamp-glow)"
              style={{ transformOrigin: "282px 100px" }}
              animate={
                reduced
                  ? undefined
                  : { scale: [1.1, 0.82, 1.1], opacity: [0.95, 0.55, 0.95] }
              }
              transition={
                reduced
                  ? undefined
                  : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
              }
            />
          </svg>

          <span className="mt-0.5 font-mono text-[10px] text-landing-cream-muted">
            Grup chat · {active.slipCount}
          </span>
        </div>

        {/* TENGAH (Desktop): Jembatan Garis Lengkung Putus-Putus + Pemilih Kategori Terintegrasi */}
        <div className="mb-7 hidden flex-1 flex-col items-center justify-center gap-3 md:flex">
          <svg
            aria-hidden="true"
            width="216"
            height="96"
            viewBox="0 0 216 96"
            fill="none"
            className="w-[176px] lg:w-[216px]"
          >
            {/* Jalur lengkung putus-putus */}
            <motion.path
              d="M 10 74 Q 108 12 206 58"
              stroke="var(--landing-cream)"
              strokeOpacity="0.55"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="7 8"
              animate={reduced ? undefined : { strokeDashoffset: [0, -60] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 2.2, repeat: Infinity, ease: "linear" }
              }
            />

            {/* Halo luar node tengah */}
            <motion.circle
              cx="108"
              cy="40"
              r="20"
              fill="var(--landing-surface)"
              fillOpacity="0.78"
              stroke="var(--landing-cream)"
              strokeOpacity="0.3"
              strokeWidth="2.4"
              style={{ transformOrigin: "108px 40px" }}
              animate={reduced ? undefined : { scale: [0.95, 1.08, 0.95] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
              }
            />

            {/* Titik inti node tengah */}
            <circle cx="108" cy="40" r="6" fill="var(--landing-lamp-glow)" />

            {/* Titik paket data yang meluncur dari kiri ke kanan */}
            {!reduced && (
              <motion.circle
                r="4.5"
                fill="var(--landing-burgundy-hover)"
                stroke="var(--landing-cream)"
                strokeWidth="1.5"
                animate={{
                  cx: [10, 58, 108, 158, 206],
                  cy: [74, 49, 40, 44, 58],
                  opacity: [0, 1, 1, 1, 0],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
          </svg>

          {/* Pemilih kategori tepat di bawah lengkungan jembatan */}
          <CategorySwitcher
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
          />
        </div>

        {/* TENGAH (Mobile): Konektor Vertikal Putus-Putus */}
        <div
          aria-hidden="true"
          className="my-0.5 flex items-center justify-center md:hidden"
        >
          <svg width="68" height="64" viewBox="0 0 68 64" fill="none">
            <motion.line
              x1="34"
              y1="5"
              x2="34"
              y2="59"
              stroke="var(--landing-cream)"
              strokeOpacity="0.55"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="6 7"
              animate={reduced ? undefined : { strokeDashoffset: [0, -52] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 2, repeat: Infinity, ease: "linear" }
              }
            />
            <circle
              cx="34"
              cy="32"
              r="15"
              fill="var(--landing-surface)"
              stroke="var(--landing-cream)"
              strokeOpacity="0.28"
              strokeWidth="2"
            />
            <circle cx="34" cy="32" r="5" fill="var(--landing-lamp-glow)" />
          </svg>
        </div>

        {/* KANAN: Mockup Smartphone 2D Flat Vector (proporsi seimbang dengan sisi kiri) */}
        <div className="relative flex shrink-0 flex-col items-center">
          <div className="w-[258px] rounded-[32px] border-[3px] border-landing-cream/25 bg-landing-ink p-2.5 sm:w-[272px]">
            {/* Speaker atas */}
            <div className="mx-auto mb-2 h-1 w-12 rounded-full bg-landing-surface" />

            {/* Layar dalam Butter Cream */}
            <div className="rounded-[20px] border-2 border-landing-ink bg-landing-cream p-3 text-left text-landing-ink">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.key}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                >
                  {/* Header kartu dalam HP */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold tracking-tight text-landing-ink">
                        {active.phoneTitle}
                      </p>
                      <p className="mt-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-landing-burgundy">
                        {active.phoneCode}
                      </p>
                    </div>
                    <span className="inline-flex size-6.5 shrink-0 items-center justify-center rounded-lg bg-landing-burgundy text-landing-cream">
                      <ActiveIcon aria-hidden className="size-3.5" />
                    </span>
                  </div>

                  <div className="my-2 h-px w-full bg-landing-ink/15" />

                  {/* Judul konten utama (tanpa nominal uang palsu) */}
                  <p className="text-[10.5px] font-medium text-landing-ink/65">
                    {active.categoryMeta}
                  </p>
                  <p className="mt-0.5 font-display text-[1.1rem] font-semibold leading-snug tracking-tight text-landing-ink">
                    {active.headline}
                  </p>

                  {/* Garis putus-putus ala referensi */}
                  <div className="my-2 border-t-2 border-dashed border-landing-ink/20" />

                  {/* Kartu Status Miring Bercentang */}
                  <div className="-rotate-[1.6deg] rounded-xl border-2 border-landing-leaf bg-landing-leaf/14 px-3 py-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-landing-leaf text-landing-cream">
                        <IconCheck aria-hidden className="size-3 stroke-[3]" />
                      </span>
                      <span className="font-mono text-[11px] font-extrabold tracking-wider text-landing-leaf">
                        {active.badgeText}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10.5px] font-medium text-landing-ink/75">
                      {active.badgeMeta}
                    </p>
                  </div>

                  {/* Tombol bawah layar HP */}
                  <Link
                    href={active.ctaHref}
                    className="mt-2.5 flex h-8 w-full items-center justify-center gap-1 rounded-lg border-2 border-landing-ink/20 bg-landing-cream-soft text-[11px] font-bold text-landing-ink transition-colors hover:border-landing-burgundy hover:bg-landing-burgundy hover:text-landing-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-burgundy"
                  >
                    {active.ctaLabel}
                    <IconArrowUpRight aria-hidden className="size-3.5" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Home bar bawah */}
            <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-landing-surface" />
          </div>

          {/* Bayangan oval datar di bawah HP (sejajar lantai kiri) */}
          <div
            aria-hidden="true"
            className="mt-2 h-2 w-48 rounded-full bg-landing-cream/10"
          />
          <span className="mt-1 font-mono text-[10px] text-landing-cream-muted">
            Portal PPI Bartın · Satu pintu
          </span>
        </div>
      </div>
    </motion.div>
  );
}
