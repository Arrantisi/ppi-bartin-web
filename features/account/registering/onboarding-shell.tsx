"use client";

import Image from "next/image";
import Link from "next/link";
import { IconBrandInstagram, IconCheck } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import ButtonUser from "@/components/button-user";
import { ThemeToggle } from "@/components/buttons";
import { DecorIcon } from "@/components/efferd/decor-icon";
import { RegisterProfileVector } from "@/features/account/registering/register-profile-vector";
import { cn } from "@/lib/utils";

type OnboardingShellProps = {
  title: string;
  description: string;
  children: React.ReactNode;
  step?: 1 | 2 | 3;
  eyebrow?: string;
  layout?: "split" | "wide";
  formClassName?: string;
};

const ONBOARDING_STEPS = [
  { step: 1 as const, code: "01", label: "Verifikasi" },
  { step: 2 as const, code: "02", label: "Username" },
  { step: 3 as const, code: "03", label: "Profil" },
];

export const OnboardingShell = ({
  title,
  description,
  children,
  step = 1,
  eyebrow,
  layout = "split",
  formClassName,
}: OnboardingShellProps) => {
  const reduced = Boolean(useReducedMotion());
  const defaultEyebrow =
    step === 1
      ? "Langkah 01 dari 03 · Verifikasi Anggota"
      : step === 2
        ? "Langkah 02 dari 03 · Identitas Akun"
        : "Langkah 03 dari 03 · Data Lengkap";

  return (
    <div className="landing-grain relative isolate flex min-h-svh w-full flex-col overflow-x-hidden bg-landing-bg text-landing-fg">
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 56% 48% at 18% 36%, color-mix(in srgb, var(--landing-burgundy-deep) 24%, transparent) 0%, transparent 72%), radial-gradient(ellipse 46% 42% at 84% 62%, color-mix(in srgb, var(--landing-lamp-glow) 9%, transparent) 0%, transparent 70%)",
        }}
      />

      {/* Top Bar Onboarding */}
      <header className="w-full border-b border-landing-border bg-landing-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-3 px-4">
          <Link
            href="/"
            aria-label="Beranda PPI Bartın"
            className="inline-flex items-center gap-2.5 rounded-xl p-1 transition-colors hover:bg-landing-surface/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
          >
            <span className="flex size-8 items-center justify-center rounded-lg border border-landing-border bg-landing-surface">
              <Image
                src="/logo-ppi-webp.webp"
                alt=""
                width={18}
                height={18}
                className="size-[18px] object-contain"
              />
            </span>
            <span
              className="font-display text-[1.05rem] font-medium tracking-[-0.02em] text-landing-fg"
              style={{ fontVariationSettings: '"opsz" 72, "SOFT" 40' }}
            >
              PPI Bartın
            </span>
          </Link>

          {/* Indikator Progres 3 Langkah */}
          <ol
            aria-label="Tahapan registrasi profil"
            className="hidden items-center gap-1 rounded-full border border-landing-border bg-landing-surface/70 p-1 sm:flex"
          >
            {ONBOARDING_STEPS.map((item) => {
              const isCurrent = item.step === step;
              const isDone = item.step < step;

              return (
                <li
                  key={item.step}
                  aria-current={isCurrent ? "step" : undefined}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-medium tracking-wider transition-colors",
                    isCurrent
                      ? "bg-landing-burgundy text-landing-cream"
                      : isDone
                        ? "text-landing-leaf-light"
                        : "text-landing-cream-muted",
                  )}
                >
                  {isDone ? (
                    <IconCheck aria-hidden className="size-3 stroke-[2.8]" />
                  ) : (
                    <span>{item.code}</span>
                  )}
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ol>

          {/* Kontrol Tema & Akun */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle className="size-8 rounded-full border-landing-border bg-landing-surface/65 text-landing-cream-muted hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg" />
            <ButtonUser />
          </div>
        </div>
      </header>

      {/* Konten Utama Onboarding */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 items-center px-4 py-8 sm:py-12">
        {layout === "split" ? (
          <div className="grid w-full items-center gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
            {/* Kolom Kiri: Judul Fraunces + Ilustrasi Vektor 2D */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-landing-cream-muted">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-landing-lamp-glow"
                />
                {eyebrow ?? defaultEyebrow}
              </span>

              <h1
                className="mt-4 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-fg sm:text-4xl lg:text-[2.65rem]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
              >
                {title}
              </h1>

              <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
                {description}
              </p>

              <div className="mt-6">
                <RegisterProfileVector
                  step={step === 2 ? 2 : 1}
                  reduced={reduced}
                />
              </div>
            </motion.div>

            {/* Kolom Kanan: Panel Form Berbingkai DecorIcon */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "relative w-full border-2 border-landing-border bg-landing-surface/85 p-6 sm:p-8",
                formClassName,
              )}
            >
              <DecorIcon
                className="size-3.5 stroke-landing-lamp-glow"
                position="top-left"
              />
              <DecorIcon
                className="size-3.5 stroke-landing-lamp-glow"
                position="top-right"
              />
              <DecorIcon
                className="size-3.5 stroke-landing-lamp-glow"
                position="bottom-left"
              />
              <DecorIcon
                className="size-3.5 stroke-landing-lamp-glow"
                position="bottom-right"
              />

              <div className="w-full">{children}</div>

              <div className="mt-6 border-t border-landing-border pt-4">
                <p className="text-center text-xs leading-relaxed text-landing-cream-muted">
                  Mengalami kendala saat verifikasi data diri? Hubungi Admin di{" "}
                  <a
                    href="https://www.instagram.com/ppibartin/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-landing-fg underline decoration-landing-border underline-offset-4 transition-colors hover:decoration-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
                  >
                    <IconBrandInstagram aria-hidden className="size-3.5" />
                    @ppibartin
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={cn("mx-auto w-full max-w-2xl", formClassName)}
          >
            <div className="mb-6 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/75 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-landing-cream-muted">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-landing-lamp-glow"
                />
                {eyebrow ?? defaultEyebrow}
              </span>
              <h1
                className="mt-3 text-balance font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
              >
                {title}
              </h1>
              <p className="mx-auto mt-2.5 max-w-lg text-pretty text-sm leading-relaxed text-landing-cream-muted">
                {description}
              </p>
            </div>

            <div className="relative w-full border-2 border-landing-border bg-landing-surface/85 p-6 sm:p-8">
              <DecorIcon
                className="size-3.5 stroke-landing-lamp-glow"
                position="top-left"
              />
              <DecorIcon
                className="size-3.5 stroke-landing-lamp-glow"
                position="top-right"
              />
              <DecorIcon
                className="size-3.5 stroke-landing-lamp-glow"
                position="bottom-left"
              />
              <DecorIcon
                className="size-3.5 stroke-landing-lamp-glow"
                position="bottom-right"
              />

              <div className="w-full">{children}</div>

              <div className="mt-6 border-t border-landing-border pt-4">
                <p className="text-center text-xs leading-relaxed text-landing-cream-muted">
                  Mengalami kendala saat melengkapi profil? Hubungi Admin di{" "}
                  <a
                    href="https://www.instagram.com/ppibartin/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-landing-fg underline decoration-landing-border underline-offset-4 transition-colors hover:decoration-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
                  >
                    <IconBrandInstagram aria-hidden className="size-3.5" />
                    @ppibartin
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
