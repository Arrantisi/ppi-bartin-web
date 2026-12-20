"use client";

import Link from "next/link";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconBrandInstagram,
  IconCalendarEvent,
  IconHelp,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { ContactPostcardVector } from "@/components/sections/contact-illustration/contact-postcard-vector";

const contacts = [
  {
    title: "Instagram",
    description:
      "Kirim DM untuk pertanyaan cepat atau info seputar kegiatan PPI Bartın.",
    icon: IconBrandInstagram,
    href: "https://www.instagram.com/ppibartin/",
    label: "@ppibartin",
    external: true,
  },
  {
    title: "Bantuan Portal",
    description:
      "Ada kendala akun, profil, atau fitur portal? Kirim pesan lewat halaman bantuan.",
    icon: IconHelp,
    href: "/home/customer-service",
    label: "Buka Bantuan",
    external: false,
  },
  {
    title: "Ikut Kegiatan",
    description:
      "Cara paling mudah kenal komunitas adalah datang dan ikut kegiatan kami.",
    icon: IconCalendarEvent,
    href: "/acara",
    label: "Lihat agenda",
    external: false,
  },
];

export const ContactSection = () => {
  const reduced = Boolean(useReducedMotion());

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="landing-grain relative isolate flex min-h-[calc(100svh-3.5rem)] w-full scroll-mt-14 items-center overflow-hidden border-b border-landing-border bg-landing-bg py-12 sm:py-16"
    >
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 58% 50% at 78% 34%, color-mix(in srgb, var(--landing-burgundy-deep) 26%, transparent) 0%, transparent 72%), radial-gradient(ellipse 42% 40% at 18% 72%, color-mix(in srgb, var(--landing-lamp-glow) 7%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4">
        {/* Header Editorial + Aksen Vektor 2D */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/70 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-landing-lamp-glow"
              />
              Kontak
            </span>

            <h2
              id="contact-heading"
              className="mt-4 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-cream sm:text-4xl lg:text-[2.65rem]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              Hubungi <em className="italic text-landing-lamp-glow">kami</em>.
            </h2>

            <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
              Punya pertanyaan atau butuh bantuan? Kami siap membantu lewat
              kanal di bawah ini.
            </p>
          </div>

          <div className="w-44 shrink-0 self-center sm:w-48 sm:self-end">
            <ContactPostcardVector />
          </div>
        </motion.div>

        {/* Tiga Kanal Kontak Nyata */}
        <div className="grid gap-3.5 md:grid-cols-3">
          {contacts.map((item, idx) => {
            const Icon = item.icon;
            const linkProps = item.external
              ? { target: "_blank" as const, rel: "noopener noreferrer" }
              : {};
            const ArrowIcon = item.external ? IconArrowUpRight : IconArrowRight;

            return (
              <motion.article
                key={item.title}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-4 transition-colors duration-300 hover:border-landing-cream/30 hover:bg-landing-surface sm:p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75 text-landing-lamp-glow transition-colors group-hover:border-landing-cream/25">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[10px] font-semibold tracking-[0.16em] text-landing-cream-muted"
                  >
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-lg font-medium tracking-[-0.015em] text-landing-cream">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-landing-cream-muted">
                  {item.description}
                </p>

                <div className="mt-auto pt-4">
                  <Link
                    href={item.href}
                    {...linkProps}
                    className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-bg/60 py-1.5 pr-1.5 pl-3.5 text-xs font-medium text-landing-cream transition-colors hover:border-landing-cream/25 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
                  >
                    {item.label}
                    <span className="flex size-5 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
                      <ArrowIcon
                        aria-hidden
                        className="size-3 transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
