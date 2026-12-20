"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  BartinJourneyVector,
  JOURNEY_STEPS,
} from "@/components/sections/story-illustration/bartin-journey-vector";

export const StorySection = () => {
  const reduced = Boolean(useReducedMotion());
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % JOURNEY_STEPS.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return (
    <section
      id="about"
      aria-labelledby="story-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="landing-grain relative isolate flex min-h-[calc(100svh-3.5rem)] w-full scroll-mt-14 items-center overflow-hidden border-b border-landing-border bg-landing-bg py-10 sm:py-12"
    >
      {/* Cahaya ambient hangat halus di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 58% 52% at 74% 48%, color-mix(in srgb, var(--landing-burgundy-deep) 28%, transparent) 0%, transparent 72%), radial-gradient(ellipse 42% 38% at 22% 30%, color-mix(in srgb, var(--landing-lamp-glow) 8%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-8 px-4 lg:grid-cols-[0.94fr_1.06fr] lg:gap-12">
        {/* Kolom Kiri: Cerita Editorial */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/70 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-landing-lamp-glow"
            />
            Cerita Singkat
          </span>

          <h2
            id="story-heading"
            className="mt-4 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-cream sm:text-4xl lg:text-[2.75rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Dibuat oleh mahasiswa, untuk{" "}
            <em className="italic text-landing-lamp-glow">mahasiswa</em>.
          </h2>

          <div className="mt-4 space-y-3.5 text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
            <p>
              Setiap tahun, mahasiswa baru datang ke Bartın dan harus mencari
              tahu sendiri: di mana info acara, siapa yang harus dihubungi,
              kegiatan apa yang sedang berjalan. Informasinya sebenarnya ada,
              tapi tersebar — dan sering baru ketahuan setelah acaranya lewat.
            </p>
            <p>
              Portal ini dibuat untuk menjawab itu. Satu tempat di mana seluruh
              anggota PPI Bartın bisa membaca berita organisasi, melihat agenda
              kegiatan, mendaftar acara, dan mendapat notifikasi langsung saat
              ada hal baru — tanpa harus scroll ulang chat grup.
            </p>
          </div>

          {/* Stepper 3 Bab Perjalanan yang Terhubung Langsung dengan Peta Vektor */}
          <div
            role="tablist"
            aria-label="Tahapan cerita perjalanan mahasiswa PPI Bartın"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {JOURNEY_STEPS.map((step, idx) => {
              const isSelected = idx === activeStep;

              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStep(idx)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow ${
                    isSelected
                      ? "border-landing-burgundy bg-landing-burgundy text-landing-cream"
                      : "border-landing-border bg-landing-surface/65 text-landing-cream-muted hover:border-landing-cream/25 hover:text-landing-cream"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isSelected
                        ? "text-landing-lamp-glow"
                        : "text-landing-cream-muted"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span>{step.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Kolom Kanan: Ilustrasi Vektor 2D Beranimasi Peta Perjalanan Bartın */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 22 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            delay: 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <BartinJourneyVector
            activeStep={activeStep}
            onSelectStep={setActiveStep}
            reduced={reduced}
          />
        </motion.div>
      </div>
    </section>
  );
};
