"use client";

import { useEffect, useState } from "react";
import {
  IconBellRinging,
  IconCalendarEvent,
  IconNews,
  IconReportMoney,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import {
  FeatureVectorScene,
  type FeatureSceneKey,
} from "@/components/sections/features-illustration/feature-vector-scenes";

type FeatureItem = {
  key: FeatureSceneKey;
  number: string;
  icon: typeof IconNews;
  title: string;
  description: string;
};

const FEATURES: FeatureItem[] = [
  {
    key: "news",
    number: "01",
    icon: IconNews,
    title: "Berita & pengumuman",
    description:
      "Update resmi dari organisasi, langsung dari sumbernya — bukan dari kabar berantai.",
  },
  {
    key: "events",
    number: "02",
    icon: IconCalendarEvent,
    title: "Agenda & pendaftaran",
    description:
      "Lihat kegiatan yang akan datang dan daftar langsung dari aplikasi, tanpa form terpisah.",
  },
  {
    key: "notifications",
    number: "03",
    icon: IconBellRinging,
    title: "Notifikasi langsung",
    description:
      "Ada berita atau acara baru? Notifikasi muncul di HP kamu, real time.",
  },
  {
    key: "finance",
    number: "04",
    icon: IconReportMoney,
    title: "Transparansi keuangan",
    description:
      "Laporan pemasukan dan pengeluaran organisasi bisa diakses anggota kapan saja.",
  },
];

export const FeaturesSection = () => {
  const reduced = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURES.length);
    }, 3400);

    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="landing-grain relative isolate flex min-h-[calc(100svh-3.5rem)] w-full scroll-mt-14 items-center overflow-hidden border-b border-landing-border bg-landing-bg py-10 sm:py-14"
    >
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 62% 48% at 50% 42%, color-mix(in srgb, var(--landing-burgundy-deep) 26%, transparent) 0%, transparent 74%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4">
        {/* Header Editorial Fitur */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/70 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-landing-lamp-glow"
              />
              Fitur Utama
            </span>

            <h2
              id="features-heading"
              className="mt-3 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-cream sm:text-4xl"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              Semuanya di{" "}
              <em className="italic text-landing-lamp-glow">satu tempat</em>.
            </h2>
          </div>

          <p className="max-w-xs text-pretty text-xs leading-relaxed text-landing-cream-muted sm:text-right sm:text-sm">
            Dibangun untuk kebutuhan organisasi sehari-hari, bukan cuma untuk
            dipamerkan.
          </p>
        </motion.div>

        {/* Grid 4 Kartu Fitur dengan Ilustrasi Vektor 2D Beranimasi */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            const isActive = idx === activeIndex;

            return (
              <motion.article
                key={feature.key}
                tabIndex={0}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                className={`group flex flex-col rounded-2xl border-2 p-3.5 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow ${
                  isActive
                    ? "border-landing-cream/35 bg-landing-surface"
                    : "border-landing-border bg-landing-surface/55 hover:border-landing-cream/25"
                }`}
              >
                {/* Jendela Ilustrasi Vektor 2D */}
                <div
                  className={`overflow-hidden rounded-xl border-2 transition-colors duration-300 ${
                    isActive
                      ? "border-landing-burgundy bg-landing-ink"
                      : "border-landing-ink bg-landing-ink/85"
                  }`}
                >
                  <FeatureVectorScene
                    scene={feature.key}
                    isActive={isActive}
                    reduced={reduced}
                  />
                </div>

                {/* Baris Nomor & Ikon */}
                <div className="mt-3.5 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-landing-lamp-glow/85">
                    {feature.number}
                  </span>
                  <span
                    className={`flex size-7 items-center justify-center rounded-lg border transition-colors ${
                      isActive
                        ? "border-landing-burgundy bg-landing-burgundy text-landing-cream"
                        : "border-landing-border bg-landing-bg text-landing-cream-muted"
                    }`}
                  >
                    <Icon aria-hidden className="size-3.5" />
                  </span>
                </div>

                {/* Judul & Deskripsi Kartu */}
                <h3 className="mt-2 font-display text-lg font-medium tracking-[-0.015em] text-landing-cream">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-landing-cream-muted">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
