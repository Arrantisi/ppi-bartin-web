"use client";

import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { FaqGuideVector } from "@/components/sections/faq-illustration/faq-guide-vector";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const answerLinkClass =
  "font-medium text-landing-lamp-glow underline decoration-landing-lamp-glow/40 underline-offset-4 transition-colors hover:decoration-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg";

const faqs = [
  {
    id: "apa-itu-portal",
    question: "Apa itu Portal PPI Bartın?",
    answer:
      "Portal PPI Bartın adalah ruang digital resmi untuk anggota Persatuan Pelajar Indonesia di Bartın. Di sini kamu bisa membaca berita, melihat agenda, mendaftar kegiatan, dan mengakses informasi organisasi dalam satu tempat.",
  },
  {
    id: "siapa-yang-bisa-masuk",
    question: "Siapa yang bisa masuk ke portal?",
    answer:
      "Portal ini diperuntukkan bagi mahasiswa dan anggota PPI Bartın. Untuk masuk, gunakan akun Google kamu lalu lengkapi profil saat pertama kali daftar.",
  },
  {
    id: "cara-daftar-acara",
    question: "Bagaimana cara mendaftar acara?",
    answer:
      "Masuk ke portal, buka menu Acara, lalu pilih kegiatan yang ingin kamu ikuti. Jika pendaftaran dibuka, kamu bisa langsung mengisi form pendaftaran dari halaman acara tersebut.",
  },
  {
    id: "apakah-gratis",
    question: "Apakah portal ini gratis?",
    answer:
      "Ya. Portal ini gratis digunakan oleh anggota PPI Bartın untuk mengakses informasi dan mengikuti kegiatan organisasi.",
  },
  {
    id: "laporan-keuangan",
    question: "Di mana saya bisa melihat laporan keuangan?",
    answer:
      "Laporan keuangan bisa dibuka lewat bagian Transparansi Keuangan di halaman ini. Setelah masuk portal, kamu juga bisa mengakses ringkasan keuangan dari menu yang tersedia.",
  },
  {
    id: "kendala-akun",
    question: "Saya mengalami kendala saat masuk. Ke mana harus menghubungi?",
    answer: (
      <>
        Kamu bisa menghubungi admin melalui Instagram{" "}
        <a
          className={answerLinkClass}
          href="https://www.instagram.com/ppibartin/"
          rel="noopener noreferrer"
          target="_blank"
        >
          @ppibartin
        </a>{" "}
        atau kirim pesan lewat halaman{" "}
        <Link className={answerLinkClass} href="/home/customer-service">
          Bantuan
        </Link>{" "}
        setelah masuk ke portal.
      </>
    ),
  },
];

export const FaqSection = () => {
  const reduced = Boolean(useReducedMotion());

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="landing-grain relative isolate flex min-h-[calc(100svh-3.5rem)] w-full scroll-mt-14 items-center overflow-hidden border-b border-landing-border bg-landing-bg py-12 sm:py-16"
    >
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 56% 50% at 22% 46%, color-mix(in srgb, var(--landing-burgundy-deep) 26%, transparent) 0%, transparent 72%), radial-gradient(ellipse 42% 40% at 84% 28%, color-mix(in srgb, var(--landing-lamp-glow) 7%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-8 px-4 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
        {/* Kolom Kiri: Judul Fraunces + Ilustrasi Vektor 2D */}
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
            Tanya Jawab
          </span>

          <h2
            id="faq-heading"
            className="mt-4 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-cream sm:text-4xl lg:text-[2.65rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Pertanyaan yang <em className="italic text-landing-lamp-glow">sering</em>{" "}
            diajukan.
          </h2>

          <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
            Beberapa hal yang biasanya ditanyakan anggota soal portal dan cara
            menggunakannya.
          </p>

          <div className="mt-6 max-w-90 lg:mt-7">
            <FaqGuideVector />
          </div>
        </motion.div>

        {/* Kolom Kanan: Accordion Base UI Bergaya Landing */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            delay: 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-2 sm:p-3"
        >
          <Accordion className="w-full">
            {faqs.map((item, idx) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-landing-border"
              >
                <AccordionTrigger className="group items-center gap-3 rounded-xl px-3 py-3.5 text-left text-[13.5px] font-medium leading-snug text-landing-cream transition-colors hover:bg-landing-bg/45 hover:text-landing-lamp-glow focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg sm:py-4 [&>svg]:text-landing-cream-muted">
                  <span className="flex items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-landing-lamp-glow/75"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item.question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pr-3 pb-4 pl-9 text-[13px] leading-relaxed text-landing-cream-muted">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-1.5 flex flex-col gap-2 border-t border-landing-border px-3 pt-3.5 pb-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-landing-cream-muted">
              Belum menemukan jawabanmu?
            </p>
            <Link
              href="/#contact"
              className="group inline-flex w-fit items-center gap-1.5 text-xs font-medium text-landing-lamp-glow underline decoration-landing-lamp-glow/35 underline-offset-4 transition-colors hover:decoration-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
            >
              Hubungi kami
              <IconArrowRight
                aria-hidden
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
