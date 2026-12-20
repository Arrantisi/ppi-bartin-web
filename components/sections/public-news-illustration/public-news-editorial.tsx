"use client";

import Image from "next/image";
import Link from "next/link";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCalendarEvent,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import type { TgetNews } from "@/server/data/news";
import { formattedDateNews } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";
import { toMetaDescription } from "@/utils/meta-description";

function CategoryTag({ category }: { category: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-landing-lamp-glow">
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-landing-burgundy-hover"
      />
      {category}
    </span>
  );
}

function EnvironmentBadge({
  environment,
}: {
  environment: TgetNews["environment"];
}) {
  if (!environment || environment === "production") return null;

  return (
    <span className="absolute top-2.5 left-2.5 z-10 rounded-md bg-landing-ink/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.06em] text-landing-cream backdrop-blur-sm">
      {environment === "local" ? "LOCAL" : "PREVIEW"}
    </span>
  );
}

function NewsHero({ news }: { news: TgetNews }) {
  const excerpt = toMetaDescription(news.desckripsi, 168);

  return (
    <Link
      href={`/berita/${news.slug}`}
      className="group grid h-full overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/65 transition-colors duration-300 hover:border-landing-cream/30 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow lg:grid-cols-[1.12fr_0.88fr]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-landing-surface lg:aspect-auto lg:min-h-[300px]">
        <EnvironmentBadge environment={news.environment} />
        <Image
          src={imageUrl(news.fileKey)}
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 620px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <CategoryTag category={news.catagory} />
          <span className="font-mono text-[11px] text-landing-cream-muted">
            {formattedDateNews(news.createdAt)}
          </span>
        </div>

        <h2
          className="text-balance font-display text-2xl font-normal leading-[1.08] tracking-[-0.02em] text-landing-cream transition-colors group-hover:text-landing-lamp-glow sm:text-[2rem]"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
        >
          {news.judul}
        </h2>

        {excerpt && (
          <p className="line-clamp-3 text-pretty text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
            {excerpt}
          </p>
        )}

        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-xs font-medium text-landing-cream">
          Baca selengkapnya
          <span className="flex size-7 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy transition-transform duration-300 group-hover:translate-x-0.5">
            <IconArrowUpRight aria-hidden className="size-3.5" />
          </span>
        </span>
      </div>
    </Link>
  );
}

function NewsLatestList({ items }: { items: TgetNews[] }) {
  return (
    <aside className="flex h-full flex-col rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-2 border-b border-landing-border pb-3">
        <h2 className="font-display text-lg font-medium tracking-[-0.015em] text-landing-cream">
          Terbaru
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-landing-cream-muted">
          {items.length} artikel
        </span>
      </div>

      <ol className="flex flex-1 flex-col justify-between">
        {items.map((news, index) => (
          <li
            key={news.slug}
            className="border-b border-landing-border last:border-b-0"
          >
            <Link
              href={`/berita/${news.slug}`}
              className="group flex items-start gap-3 rounded-lg py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-surface"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-landing-lamp-glow/75"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <CategoryTag category={news.catagory} />
                <h3 className="line-clamp-2 text-[13px] font-medium leading-snug text-landing-cream transition-colors group-hover:text-landing-lamp-glow">
                  {news.judul}
                </h3>
                <span className="block font-mono text-[10px] text-landing-cream-muted">
                  {formattedDateNews(news.createdAt)}
                </span>
              </div>
              <IconArrowUpRight
                aria-hidden
                className="mt-0.5 size-3.5 shrink-0 text-landing-cream-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-landing-cream"
              />
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}

function NewsCard({ news }: { news: TgetNews }) {
  return (
    <Link
      href={`/berita/${news.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/65 transition-colors duration-300 hover:border-landing-cream/30 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-landing-surface">
        <EnvironmentBadge environment={news.environment} />
        <Image
          src={imageUrl(news.fileKey)}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 320px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <CategoryTag category={news.catagory} />
          <span className="font-mono text-[10px] text-landing-cream-muted">
            {formattedDateNews(news.createdAt)}
          </span>
        </div>

        <h3 className="mt-2 line-clamp-2 font-display text-lg font-medium leading-[1.2] tracking-[-0.015em] text-landing-cream transition-colors group-hover:text-landing-lamp-glow">
          {news.judul}
        </h3>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[11px] font-medium text-landing-cream-muted transition-colors group-hover:text-landing-cream">
          Baca berita
          <IconArrowRight
            aria-hidden
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}

export function PublicNewsEditorial({ items }: { items: TgetNews[] }) {
  const reduced = Boolean(useReducedMotion());

  const [hero, ...rest] = items;
  if (!hero) return null;

  const sidebar = rest.slice(0, 3);
  const grid = rest.slice(3);

  return (
    <div className="space-y-5">
      <div
        className={
          sidebar.length > 0
            ? "grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)]"
            : "grid grid-cols-1 gap-4"
        }
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <NewsHero news={hero} />
        </motion.div>

        {sidebar.length > 0 && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full min-w-0"
          >
            <NewsLatestList items={sidebar} />
          </motion.div>
        )}
      </div>

      {grid.length > 0 && (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {grid.map((news, idx) => (
            <motion.div
              key={news.slug}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <NewsCard news={news} />
            </motion.div>
          ))}
        </div>
      )}

      <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 pt-1 text-center text-xs text-landing-cream-muted">
        <Link
          href="/acara"
          className="inline-flex items-center gap-1.5 font-medium text-landing-lamp-glow underline decoration-landing-lamp-glow/35 underline-offset-4 transition-colors hover:decoration-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
        >
          <IconCalendarEvent aria-hidden className="size-3.5" />
          Lihat agenda kegiatan
        </Link>
        <span>untuk tahu acara terdekat PPI Bartın.</span>
      </p>
    </div>
  );
}
