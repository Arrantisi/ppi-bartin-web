"use client";

import Link from "next/link";
import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBriefcase,
  IconChevronRight,
  IconMapPin,
  IconSchool,
  IconSparkles,
  IconWorld,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import type {
  TKabinetMemberDetail,
  TKabinetSocialPlatform,
} from "@/types/kabinet";
import { isSafeHttpsUrl } from "@/utils/kabinet";
import { KabinetMemberButton } from "./kabinet-member-button";
import { MemberGenderAvatar } from "./member-gender-avatar";
import { MemberMissingVector } from "./member-missing-vector";
import { MemberPortfolioPdfButton } from "./member-portfolio-pdf-button";

type MemberPortfolioPageProps = {
  detail: TKabinetMemberDetail | null;
  cabinetName: string;
};

function SocialIcon({ platform }: { platform: TKabinetSocialPlatform }) {
  switch (platform) {
    case "instagram":
      return <IconBrandInstagram aria-hidden className="size-4" />;
    case "linkedin":
      return <IconBrandLinkedin aria-hidden className="size-4" />;
    case "github":
      return <IconBrandGithub aria-hidden className="size-4" />;
    default:
      return <IconWorld aria-hidden className="size-4" />;
  }
}

function getPlatformName(platform: TKabinetSocialPlatform): string {
  switch (platform) {
    case "instagram":
      return "Instagram";
    case "linkedin":
      return "LinkedIn";
    case "github":
      return "GitHub";
    default:
      return "Website";
  }
}

export function MemberPortfolioPage({
  detail,
  cabinetName,
}: MemberPortfolioPageProps) {
  const reduced = Boolean(useReducedMotion());

  if (!detail) {
    return (
      <div className="landing-grain relative isolate flex min-h-[calc(100svh-3.5rem)] w-full items-center overflow-hidden border-b border-landing-border bg-landing-bg px-4 py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 54% 42% at 50% 35%, color-mix(in srgb, var(--landing-burgundy-deep) 24%, transparent) 0%, transparent 72%), radial-gradient(ellipse 42% 36% at 50% 60%, color-mix(in srgb, var(--landing-lamp-glow) 6%, transparent) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-md text-center">
          <MemberMissingVector />
          <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-lamp-glow">
            Kabinet · PPI Bartın
          </p>
          <h1
            className="mt-2 font-display text-3xl font-normal tracking-[-0.02em] text-landing-fg sm:text-4xl"
            style={{ fontVariationSettings: '"opsz" 96, "SOFT" 45' }}
          >
            Pengurus tidak ditemukan.
          </h1>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-landing-cream-muted">
            Tautan portofolio yang kamu buka tidak cocok dengan data anggota
            kabinet aktif PPI Bartın.
          </p>
          <div className="mt-7 flex justify-center">
            <Button
              size="lg"
              className="group h-10 rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-5 text-sm font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg"
              render={<Link href="/kabinet" />}
            >
              Kembali ke Daftar Kabinet
              <span className="ml-1.5 flex size-7 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
                <IconArrowRight
                  aria-hidden
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const { member, division, peers, period } = detail;
  const safeSocials = member.socials.filter((item) => isSafeHttpsUrl(item.url));

  const formatSectionNumber = (n: number) => String(n).padStart(2, "0");
  const eduSectionNo = 2;
  const contribSectionNo = eduSectionNo + (member.education.length > 0 ? 1 : 0);
  const expSectionNo =
    contribSectionNo + (member.contributions.length > 0 ? 1 : 0);

  return (
    <div className="landing-grain relative isolate min-h-[calc(100svh-3.5rem)] w-full overflow-hidden border-b border-landing-border bg-landing-bg py-8 sm:py-12">
      {/* Cahaya ambient hangat */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 54% 42% at 82% 8%, color-mix(in srgb, var(--landing-burgundy-deep) 24%, transparent) 0%, transparent 72%), radial-gradient(ellipse 44% 38% at 12% 58%, color-mix(in srgb, var(--landing-lamp-glow) 6%, transparent) 0%, transparent 70%)",
        }}
      />

      <article className="relative z-10 mx-auto w-full max-w-5xl px-4">
        {/* Breadcrumb + tombol kembali */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-landing-cream-muted"
          >
            <Link
              href="/"
              className="transition-colors hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
            >
              Beranda
            </Link>
            <IconChevronRight aria-hidden className="size-3.5 opacity-60" />
            <Link
              href="/kabinet"
              className="transition-colors hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
            >
              Kabinet
            </Link>
            <IconChevronRight aria-hidden className="size-3.5 opacity-60" />
            <Link
              href={`/kabinet#${division.slug}`}
              className="transition-colors hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
            >
              {division.shortName}
            </Link>
            <IconChevronRight aria-hidden className="size-3.5 opacity-60" />
            <span aria-current="page" className="text-landing-fg">
              {member.name}
            </span>
          </nav>

          <Link
            href="/kabinet"
            className="inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/65 px-3 py-1 text-xs font-medium text-landing-cream-muted transition-colors hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
          >
            <IconArrowLeft aria-hidden className="size-3.5" />
            Daftar Kabinet
          </Link>
        </div>

        {/* Header Identitas Pengurus */}
        <motion.header
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-landing-border pb-8"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <MemberGenderAvatar
                slug={member.slug}
                name={member.name}
                gender={member.gender}
                avatarUrl={member.avatarUrl}
                size="lg"
                className="border-landing-fg/20"
              />

              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-lamp-glow">
                  {division.code} · {division.name}
                </p>

                <h1
                  className="mt-1.5 text-balance font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl lg:text-[2.65rem]"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
                >
                  {member.name}
                </h1>

                <p className="mt-1.5 text-base font-medium text-landing-fg-soft sm:text-lg">
                  {member.role}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[11px] text-landing-cream-muted">
                  <span className="rounded-full border border-landing-border bg-landing-surface/65 px-2.5 py-0.5 text-landing-fg">
                    {member.studyLevel} · {member.major}
                  </span>
                  {member.origin && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-landing-border bg-landing-surface/65 px-2.5 py-0.5">
                      <IconMapPin aria-hidden className="size-3 text-landing-lamp-glow" />
                      {member.origin}
                    </span>
                  )}
                  {member.batch && (
                    <span className="rounded-full border border-landing-border bg-landing-surface/65 px-2.5 py-0.5">
                      {member.batch}
                    </span>
                  )}
                  <span className="rounded-full border border-landing-border bg-landing-surface/65 px-2.5 py-0.5">
                    {cabinetName} · {period}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:pt-1">
              <MemberPortfolioPdfButton
                detail={detail}
                cabinetName={cabinetName}
              />
            </div>
          </div>
        </motion.header>

        {/* Konten Portofolio: 2 Kolom Editorial */}
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.65fr_1fr] lg:items-start lg:gap-12">
          {/* Kolom Utama */}
          <div className="space-y-10">
            {/* 1. Bio Singkat */}
            <section aria-labelledby="section-bio">
              <h2
                id="section-bio"
                className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-landing-lamp-glow"
              >
                01 · Tentang
              </h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-landing-fg-soft sm:text-[15px] sm:leading-7">
                {member.bio}
              </p>
            </section>

            {/* 2. Jenjang Pendidikan (SD -> SMP -> SMA -> Universitas) */}
            {member.education.length > 0 && (
              <section
                aria-labelledby="section-education"
                className="border-t border-landing-border pt-8"
              >
                <div className="flex items-center gap-2">
                  <IconSchool
                    aria-hidden
                    className="size-4 text-landing-lamp-glow"
                  />
                  <h2
                    id="section-education"
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-landing-lamp-glow"
                  >
                    {formatSectionNumber(eduSectionNo)} · Jenjang Pendidikan
                  </h2>
                </div>

                <ol className="relative mt-5 space-y-6 border-l border-landing-border pl-6">
                  {member.education.map((edu, index) => {
                    const isLatest = index === member.education.length - 1;
                    return (
                      <li
                        key={`${edu.level}-${edu.institution}-${edu.period}`}
                        className="relative"
                      >
                        <span
                          aria-hidden="true"
                          className={
                            isLatest
                              ? "absolute top-1.5 -left-[29px] size-2.5 rounded-full border-2 border-landing-bg bg-landing-burgundy ring-2 ring-landing-lamp-glow/50"
                              : "absolute top-1.5 -left-[28.5px] size-2 rounded-full border border-landing-bg bg-landing-lamp-glow"
                          }
                        />

                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="inline-flex items-center rounded border border-landing-border bg-landing-surface/75 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-landing-fg">
                            {edu.level}
                          </span>
                          <span className="font-mono text-[11px] text-landing-cream-muted">
                            {edu.period}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-normal leading-snug text-landing-fg">
                          {edu.institution}
                        </h3>

                        {edu.detail && (
                          <p className="mt-0.5 text-xs text-landing-cream-muted sm:text-[13px]">
                            {edu.detail}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}

            {/* 3. Program Kerja & Kontribusi di PPI */}
            {member.contributions.length > 0 && (
              <section
                aria-labelledby="section-contributions"
                className="border-t border-landing-border pt-8"
              >
                <div className="flex items-center gap-2">
                  <IconSparkles
                    aria-hidden
                    className="size-4 text-landing-lamp-glow"
                  />
                  <h2
                    id="section-contributions"
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-landing-lamp-glow"
                  >
                    {formatSectionNumber(contribSectionNo)} · Program Kerja &amp;
                    Kontribusi di PPI
                  </h2>
                </div>

                <ul className="mt-4 divide-y divide-landing-border border-y border-landing-border">
                  {member.contributions.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 py-3.5 text-sm leading-relaxed text-landing-fg-soft"
                    >
                      <span className="mt-0.5 font-mono text-[11px] font-medium text-landing-lamp-glow">
                        0{idx + 1}
                      </span>
                      <span className="text-pretty">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 4. Pengalaman & Proyek */}
            {member.experiences.length > 0 && (
              <section
                aria-labelledby="section-experiences"
                className="border-t border-landing-border pt-8"
              >
                <div className="flex items-center gap-2">
                  <IconBriefcase
                    aria-hidden
                    className="size-4 text-landing-lamp-glow"
                  />
                  <h2
                    id="section-experiences"
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-landing-lamp-glow"
                  >
                    {formatSectionNumber(expSectionNo)} · Pengalaman &amp;
                    Amanah Organisasi
                  </h2>
                </div>

                <div className="mt-4 divide-y divide-landing-border border-y border-landing-border">
                  {member.experiences.map((exp) => (
                    <div
                      key={`${exp.title}-${exp.organization}-${exp.period}`}
                      className="py-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-lg font-normal text-landing-fg">
                          {exp.title}
                        </h3>
                        <span className="font-mono text-[11px] text-landing-cream-muted">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-landing-lamp-glow">
                        {exp.organization}
                      </p>
                      <p className="mt-2 text-pretty text-sm leading-relaxed text-landing-cream-muted">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar Metadata */}
          <aside className="space-y-6 lg:sticky lg:top-20">
            {/* Profil Akademik & Asal */}
            <section
              aria-labelledby="section-academic-profile"
              className="rounded-2xl border border-landing-border bg-landing-surface/55 p-5"
            >
              <h2
                id="section-academic-profile"
                className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-landing-lamp-glow"
              >
                Profil Akademik
              </h2>
              <dl className="mt-3.5 divide-y divide-landing-border text-xs">
                <div className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-landing-cream-muted">
                    Jenjang
                  </dt>
                  <dd className="text-right font-medium text-landing-fg">
                    {member.studyLevel}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-landing-cream-muted">
                    Jurusan
                  </dt>
                  <dd className="text-right font-medium text-landing-fg">
                    {member.major}
                  </dd>
                </div>
                {member.origin && (
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-landing-cream-muted">
                      Asal Daerah
                    </dt>
                    <dd className="text-right font-medium text-landing-fg">
                      {member.origin}
                    </dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-4 py-2.5 last:pb-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-landing-cream-muted">
                    Periode
                  </dt>
                  <dd className="text-right font-mono text-[11px] text-landing-fg">
                    {period}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Keahlian */}
            {member.skills.length > 0 && (
              <section
                aria-labelledby="section-skills"
                className="rounded-2xl border border-landing-border bg-landing-surface/55 p-5"
              >
                <h2
                  id="section-skills"
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-landing-lamp-glow"
                >
                  Keahlian
                </h2>
                <ul className="mt-3.5 flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-landing-border bg-landing-bg/75 px-2.5 py-1 text-xs font-medium text-landing-fg"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Tautan Sosial (hanya https://) */}
            {safeSocials.length > 0 && (
              <section
                aria-labelledby="section-socials"
                className="rounded-2xl border border-landing-border bg-landing-surface/55 p-5"
              >
                <h2
                  id="section-socials"
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-landing-lamp-glow"
                >
                  Tautan Sosial
                </h2>
                <ul className="mt-3.5 space-y-2">
                  {safeSocials.map((social) => (
                    <li key={`${social.platform}-${social.url}`}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${getPlatformName(social.platform)} ${social.label} (buka di tab baru)`}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-landing-border bg-landing-bg/65 px-3 py-2 text-xs transition-colors hover:border-landing-fg/25 hover:bg-landing-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-surface"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-landing-border bg-landing-surface text-landing-lamp-glow">
                            <SocialIcon platform={social.platform} />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate font-medium text-landing-fg">
                              {social.label}
                            </span>
                            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-landing-cream-muted">
                              {getPlatformName(social.platform)}
                            </span>
                          </span>
                        </span>
                        <IconArrowUpRight
                          aria-hidden
                          className="size-3.5 shrink-0 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-landing-fg"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Info Departemen */}
            <section
              aria-labelledby="section-division-info"
              className="rounded-2xl border border-landing-border bg-landing-surface/55 p-5"
            >
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-landing-lamp-glow">
                Departemen {division.code}
              </p>
              <h2
                id="section-division-info"
                className="mt-1 font-display text-xl font-normal text-landing-fg"
              >
                {division.name}
              </h2>
              <p className="mt-2 text-pretty text-xs leading-relaxed text-landing-cream-muted">
                {division.description}
              </p>
              <Link
                href={`/kabinet#${division.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-landing-fg transition-colors hover:text-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
              >
                <span>Lihat departemen di daftar</span>
                <IconArrowRight aria-hidden className="size-3.5" />
              </Link>
            </section>
          </aside>
        </div>

        {/* Rekan Satu Departemen */}
        {peers.length > 0 && (
          <section
            aria-labelledby="section-peers"
            className="mt-12 border-t border-landing-border pt-8"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-lamp-glow">
                  {division.code} · {division.name}
                </p>
                <h2
                  id="section-peers"
                  className="mt-1 font-display text-2xl font-normal tracking-[-0.02em] text-landing-fg"
                  style={{ fontVariationSettings: '"opsz" 72, "SOFT" 45' }}
                >
                  Rekan satu departemen
                </h2>
              </div>

              <Link
                href="/kabinet"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-landing-cream-muted transition-colors hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
              >
                <span>Semua departemen</span>
                <IconArrowRight aria-hidden className="size-3.5" />
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {peers.map((peer) => (
                <KabinetMemberButton key={peer.slug} member={peer} />
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
