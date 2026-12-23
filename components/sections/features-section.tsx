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
        {/* Header Editorial Terpusat (Gaya Section Kabinet) */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
        >
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-landing-cream-muted">
            Fitur Utama
          </p>

          <h2
            id="features-heading"
            className="mt-2.5 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-fg sm:text-4xl lg:text-[2.75rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Semuanya di satu tempat.
          </h2>

          <p className="mx-auto mt-3 max-w-md text-pretty text-xs leading-relaxed text-landing-cream-muted sm:text-[15px]">
            Dibangun untuk kebutuhan organisasi sehari-hari, bukan cuma untuk
            dipamerkan.
          </p>
        </motion.div>

        {/* Panggung 4 Vektor 2D Mengambang Tanpa Border Kotak */}
        <div className="relative">
          {/* Garis penghubung putus-putus halus antar ilustrasi di desktop */}
          <svg
            viewBox="0 0 1000 120"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-8 left-8 hidden h-28 w-[calc(100%-4rem)] lg:block"
          >
            <motion.path
              d="M 40 68 C 190 24, 310 98, 500 58 C 690 18, 810 92, 960 54"
              stroke="var(--landing-fg)"
              strokeOpacity="0.16"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="4 8"
              animate={reduced ? undefined : { strokeDashoffset: [0, -48] }}
              transition={
                reduced
                  ? undefined
                  : { duration: 7, repeat: Infinity, ease: "linear" }
              }
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              const isActive = idx === activeIndex;

              return (
                <motion.button
                  key={feature.key}
                  type="button"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className="group flex cursor-pointer flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-4 focus-visible:ring-offset-landing-bg rounded-2xl px-2 py-2"
                >
                  {/* Ilustrasi Vektor 2D Mengambang Langsung di Kanvas */}
                  <motion.div
                    animate={
                      reduced
                        ? undefined
                        : isActive
                          ? { y: -3, scale: 1.03 }
                          : { y: 0, scale: 1 }
                    }
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="w-full max-w-56"
                  >
                    <FeatureVectorScene
                      scene={feature.key}
                      isActive={isActive}
                      reduced={reduced}
                    />
                  </motion.div>

                  {/* Baris Nomor & Ikon */}
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <span
                      className={`font-mono text-[10.5px] font-medium tracking-[0.16em] transition-colors ${
                        isActive
                          ? "text-landing-lamp-glow"
                          : "text-landing-cream-muted"
                      }`}
                    >
                      {feature.number}
                    </span>
                    <Icon
                      aria-hidden
                      className={`size-4 transition-colors ${
                        isActive
                          ? "text-landing-lamp-glow"
                          : "text-landing-cream-muted"
                      }`}
                    />
                  </div>

                  {/* Garis Penanda Aktif Minimalis */}
                  <div className="relative mt-2 h-0.5 w-10 overflow-hidden rounded-full bg-landing-border/60">
                    {isActive && (
                      <motion.span
                        layoutId={reduced ? undefined : "features-active-bar"}
                        className="absolute inset-0 rounded-full bg-landing-burgundy"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                      />
                    )}
                  </div>

                  {/* Judul & Deskripsi Terbuka */}
                  <h3 className="mt-3 font-display text-lg font-medium tracking-[-0.015em] text-landing-fg">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 max-w-60 text-pretty text-xs leading-relaxed text-landing-cream-muted">
                    {feature.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
