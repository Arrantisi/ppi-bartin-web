"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  IconArrowUpRight,
  IconCalendarEvent,
  IconCheck,
  IconChartBar,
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
      initial={reduced ? false : { opacity: 0, y: 28 }}
      animate={reduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative z-10 mx-auto mt-12 flex w-full max-w-4xl flex-col items-center px-4 sm:mt-14 sm:px-6"
    >
      {/* Tab pemilih alur interaktif */}
      <div
        role="tablist"
        aria-label="Pilih contoh alur informasi Portal PPI Bartın"
        className="mb-8 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/85 p-1.5 backdrop-blur-xs"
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
              onClick={() => setActiveIndex(idx)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow ${
                isSelected
                  ? "bg-landing-burgundy text-landing-cream"
                  : "text-landing-cream-muted hover:bg-landing-bg/60 hover:text-landing-cream"
              }`}
            >
              <Icon aria-hidden className="size-3.5" />
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Panggung Ilustrasi Vektor 2D: Kiri (Chat Tercecer) -> Tengah (Garis Alur) -> Kanan (Mockup HP) */}
      <div className="flex w-full flex-col items-center justify-center gap-2 md:flex-row md:items-center md:justify-between md:gap-3 lg:px-4">
        {/* KIRI: Dispenser Chat Grup & Lembaran Info Tercecer (gaya flat vector 2D) */}
        <div className="relative flex flex-col items-center">
          <svg
            viewBox="0 0 340 330"
            fill="none"
            aria-hidden="true"
            className="h-auto w-[280px] select-none sm:w-[320px]"
          >
            {/* Bayangan oval datar di lantai */}
            <ellipse
              cx="166"
              cy="314"
              rx="114"
              ry="10"
              fill="var(--landing-cream)"
              fillOpacity="0.08"
            />

            {/* Orbit lingkaran putus-putus berputar pelan */}
            <motion.circle
              cx="166"
              cy="164"
              r="128"
              stroke="var(--landing-cream)"
              strokeOpacity="0.22"
              strokeWidth="2"
              strokeDasharray="7 7"
              style={{ transformOrigin: "166px 164px" }}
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
              cy="164"
              r="108"
              fill="var(--landing-surface)"
              stroke="var(--landing-cream)"
              strokeOpacity="0.14"
              strokeWidth="2"
            />

            {/* Mesin / Header Slot Notifikasi Grup Chat */}
            <rect
              x="54"
              y="50"
              width="204"
              height="60"
              rx="16"
              fill="var(--landing-ink)"
              stroke="var(--landing-cream)"
              strokeOpacity="0.32"
              strokeWidth="2.8"
            />
            {/* Pill badge 99+ di kiri mesin */}
            <rect
              x="70"
              y="62"
              width="40"
              height="16"
              rx="8"
              fill="var(--landing-burgundy)"
            />
            <text
              x="90"
              y="73.5"
              textAnchor="middle"
              fill="var(--landing-cream)"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              99+
            </text>

            {/* Dua lampu indikator mesin (seperti gambar referensi) */}
            <motion.circle
              cx="220"
              cy="69"
              r="4.5"
              fill="var(--landing-lamp-glow)"
              animate={reduced ? undefined : { opacity: [0.45, 1, 0.45] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
              }
            />
            <circle cx="235" cy="69" r="4.5" fill="var(--landing-leaf-light)" />

            {/* Celah slot keluarnya kertas chat */}
            <rect
              x="74"
              y="84"
              width="164"
              height="12"
              rx="6"
              fill="var(--landing-bg)"
            />

            {/* Lembaran Kertas Chat Bergerigi yang keluar dari slot */}
            <motion.g
              key={active.key}
              initial={reduced ? false : { y: -12, opacity: 0.85 }}
              animate={
                reduced
                  ? undefined
                  : {
                      y: [0, 4, 0],
                      opacity: 1,
                    }
              }
              transition={{
                y: {
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                opacity: { duration: 0.3 },
              }}
            >
              <path
                d="M88 90H224V276L212 266L200 276L188 266L176 276L164 266L152 276L140 266L128 276L116 266L104 276L88 266V90Z"
                fill="var(--landing-cream)"
                stroke="var(--landing-ink)"
                strokeWidth="3"
                strokeLinejoin="round"
              />

              {/* Baris kepala pesan di dalam kertas */}
              <rect
                x="103"
                y="108"
                width="26"
                height="26"
                rx="7"
                fill="var(--landing-burgundy)"
              />
              <path
                d="M110 121C112.5 117.5 119.5 117.5 122 121"
                stroke="var(--landing-cream)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <rect
                x="138"
                y="111"
                width="68"
                height="8"
                rx="4"
                fill="var(--landing-ink)"
              />
              <rect
                x="138"
                y="124"
                width="48"
                height="6"
                rx="3"
                fill="var(--landing-wood)"
                fillOpacity="0.55"
              />

              {/* Garis putus-putus pembatas 1 */}
              <line
                x1="103"
                y1="148"
                x2="209"
                y2="148"
                stroke="var(--landing-ink)"
                strokeOpacity="0.28"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              {/* Baris-baris chat menumpuk */}
              <rect
                x="103"
                y="160"
                width="62"
                height="8"
                rx="4"
                fill="var(--landing-ink)"
                fillOpacity="0.78"
              />
              <rect
                x="175"
                y="160"
                width="34"
                height="8"
                rx="4"
                fill="var(--landing-ink)"
              />
              <rect
                x="103"
                y="176"
                width="46"
                height="7"
                rx="3.5"
                fill="var(--landing-wood)"
                fillOpacity="0.55"
              />
              <rect
                x="182"
                y="176"
                width="27"
                height="7"
                rx="3.5"
                fill="var(--landing-wood)"
                fillOpacity="0.55"
              />

              {/* Garis putus-putus pembatas 2 */}
              <line
                x1="103"
                y1="196"
                x2="209"
                y2="196"
                stroke="var(--landing-ink)"
                strokeOpacity="0.28"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              <rect
                x="103"
                y="208"
                width="42"
                height="8"
                rx="4"
                fill="var(--landing-ink)"
                fillOpacity="0.65"
              />
              <rect
                x="162"
                y="208"
                width="47"
                height="8"
                rx="4"
                fill="var(--landing-burgundy)"
              />

              {/* Kotak cap miring di bagian bawah kertas */}
              <g transform="rotate(-2.5 156 242)">
                <rect
                  x="110"
                  y="227"
                  width="92"
                  height="28"
                  rx="7"
                  fill="var(--landing-burgundy)"
                  fillOpacity="0.12"
                  stroke="var(--landing-burgundy)"
                  strokeWidth="2.2"
                />
                <text
                  x="156"
                  y="245"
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

            {/* Stempel Vektor 2D di kanan kertas (persis gaya referensi) */}
            <motion.g
              key={`stamp-${active.key}`}
              initial={reduced ? false : { y: -10, rotate: 6 }}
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
              style={{ transformOrigin: "268px 226px" }}
            >
              {/* Gagang bulat stempel */}
              <circle
                cx="268"
                cy="184"
                r="14"
                fill="var(--landing-cream)"
                stroke="var(--landing-ink)"
                strokeWidth="3"
              />
              {/* Leher stempel */}
              <path
                d="M261 196H275L280 220H256L261 196Z"
                fill="var(--landing-cream)"
                stroke="var(--landing-ink)"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Bantalan atas stempel (burgundy) */}
              <rect
                x="238"
                y="220"
                width="60"
                height="15"
                rx="7"
                fill="var(--landing-burgundy)"
                stroke="var(--landing-ink)"
                strokeWidth="3"
              />
              {/* Alas karet stempel (hijau daun) */}
              <rect
                x="244"
                y="235"
                width="48"
                height="8"
                rx="3.5"
                fill="var(--landing-leaf)"
                stroke="var(--landing-ink)"
                strokeWidth="2.8"
              />
            </motion.g>

            {/* Bintang Sparkle 4-sudut kiri bawah & kanan atas */}
            <motion.path
              d="M62 216L66 226L76 230L66 234L62 244L58 234L48 230L58 226L62 216Z"
              fill="var(--landing-leaf-light)"
              style={{ transformOrigin: "62px 230px" }}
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
              d="M284 96L286.8 103.2L294 106L286.8 108.8L284 116L281.2 108.8L274 106L281.2 103.2L284 96Z"
              fill="var(--landing-lamp-glow)"
              style={{ transformOrigin: "284px 106px" }}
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

          <span className="-mt-1 font-mono text-[11px] text-landing-cream-muted">
            Grup chat · {active.slipCount}
          </span>
        </div>

        {/* TENGAH (Desktop): Garis Lengkung Putus-Putus + Node Berhalo + Paket Mengalir */}
        <div
          aria-hidden="true"
          className="hidden shrink-0 items-center justify-center md:flex"
        >
          <svg
            width="176"
            height="120"
            viewBox="0 0 176 120"
            fill="none"
            className="w-[140px] lg:w-[176px]"
          >
            {/* Jalur lengkung putus-putus */}
            <motion.path
              d="M 8 88 Q 88 16 168 68"
              stroke="var(--landing-cream)"
              strokeOpacity="0.55"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray="7 8"
              animate={reduced ? undefined : { strokeDashoffset: [0, -60] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 2.2, repeat: Infinity, ease: "linear" }
              }
            />

            {/* Halo luar node tengah (persis referensi) */}
            <motion.circle
              cx="88"
              cy="47"
              r="22"
              fill="var(--landing-surface)"
              fillOpacity="0.7"
              stroke="var(--landing-cream)"
              strokeOpacity="0.28"
              strokeWidth="2.5"
              style={{ transformOrigin: "88px 47px" }}
              animate={reduced ? undefined : { scale: [0.95, 1.08, 0.95] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
              }
            />

            {/* Titik inti node tengah */}
            <circle cx="88" cy="47" r="6.5" fill="var(--landing-lamp-glow)" />

            {/* Titik paket data yang meluncur dari kiri ke kanan */}
            {!reduced && (
              <motion.circle
                r="4.5"
                fill="var(--landing-burgundy-hover)"
                stroke="var(--landing-cream)"
                strokeWidth="1.5"
                animate={{
                  cx: [8, 48, 88, 128, 168],
                  cy: [88, 56, 47, 52, 68],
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
        </div>

        {/* TENGAH (Mobile): Konektor Vertikal Putus-Putus + Node Berhalo */}
        <div
          aria-hidden="true"
          className="my-1 flex items-center justify-center md:hidden"
        >
          <svg width="72" height="76" viewBox="0 0 72 76" fill="none">
            <motion.line
              x1="36"
              y1="6"
              x2="36"
              y2="70"
              stroke="var(--landing-cream)"
              strokeOpacity="0.55"
              strokeWidth="2.8"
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
              cx="36"
              cy="38"
              r="17"
              fill="var(--landing-surface)"
              stroke="var(--landing-cream)"
              strokeOpacity="0.28"
              strokeWidth="2.2"
            />
            <circle cx="36" cy="38" r="5.5" fill="var(--landing-lamp-glow)" />
          </svg>
        </div>

        {/* KANAN: Mockup Smartphone 2D Flat Vector Portal PPI Bartın */}
        <div className="relative flex flex-col items-center">
          {/* Bingkai Smartphone 2D */}
          <div className="w-[274px] rounded-[38px] border-[3px] border-landing-cream/25 bg-landing-ink p-3.5 sm:w-[292px]">
            {/* Speaker atas */}
            <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-landing-surface" />

            {/* Layar dalam Butter Cream (persis kontras layar HP pada gambar referensi) */}
            <div className="rounded-[24px] border-2 border-landing-ink bg-landing-cream p-4 text-left text-landing-ink">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.key}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  {/* Header kartu dalam HP */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[13px] font-bold tracking-tight text-landing-ink">
                        {active.phoneTitle}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] font-semibold tracking-wider text-landing-burgundy">
                        {active.phoneCode}
                      </p>
                    </div>
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-landing-burgundy text-landing-cream">
                      <ActiveIcon aria-hidden className="size-4" />
                    </span>
                  </div>

                  <div className="my-3 h-px w-full bg-landing-ink/15" />

                  {/* Judul konten utama (tanpa nominal uang palsu) */}
                  <p className="text-[11px] font-medium text-landing-ink/65">
                    {active.categoryMeta}
                  </p>
                  <p className="mt-0.5 font-display text-[1.35rem] font-semibold leading-tight tracking-tight text-landing-ink">
                    {active.headline}
                  </p>

                  {/* Garis putus-putus ala struk/kartu referensi */}
                  <div className="my-3.5 border-t-2 border-dashed border-landing-ink/20" />

                  {/* Kartu Status Miring Bercentang (persis kartu miring "LUNAS" di referensi) */}
                  <div className="-rotate-[1.8deg] rounded-2xl border-2 border-landing-leaf bg-landing-leaf/14 px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-landing-leaf text-landing-cream">
                        <IconCheck aria-hidden className="size-3.5 stroke-[2.8]" />
                      </span>
                      <span className="font-mono text-xs font-extrabold tracking-wider text-landing-leaf">
                        {active.badgeText}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] font-medium text-landing-ink/75">
                      {active.badgeMeta}
                    </p>
                  </div>

                  {/* Tombol bawah layar HP (persis tombol bawah di referensi) */}
                  <Link
                    href={active.ctaHref}
                    className="mt-3.5 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border-2 border-landing-ink/20 bg-landing-cream-soft text-xs font-bold text-landing-ink transition-colors hover:border-landing-burgundy hover:bg-landing-burgundy hover:text-landing-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-burgundy"
                  >
                    {active.ctaLabel}
                    <IconArrowUpRight aria-hidden className="size-3.5" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Home bar bawah */}
            <div className="mx-auto mt-2.5 h-1.5 w-20 rounded-full bg-landing-surface" />
          </div>

          {/* Bayangan oval datar di bawah HP */}
          <div
            aria-hidden="true"
            className="mt-2.5 h-2.5 w-52 rounded-full bg-landing-cream/8"
          />
          <span className="mt-1 font-mono text-[11px] text-landing-cream-muted">
            Portal PPI Bartın · Satu pintu
          </span>
        </div>
      </div>
    </motion.div>
  );
}
