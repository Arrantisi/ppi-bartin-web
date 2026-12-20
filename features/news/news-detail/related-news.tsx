"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";

import { useNews } from "@/hooks/use-news";
import { formattedDateNews } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";

export function RelatedNews({
  currentSlug,
  category,
  hrefBase,
}: {
  currentSlug: string;
  category: string;
  hrefBase: string;
}) {
  const reduced = Boolean(useReducedMotion());
  const { data } = useNews();

  const related = useMemo(() => {
    if (!data) return [];
    const others = data.filter((news) => news.slug !== currentSlug);
    const sameCategory = others.filter((news) => news.catagory === category);
    return (sameCategory.length > 0 ? sameCategory : others).slice(0, 3);
  }, [data, currentSlug, category]);

  if (related.length === 0) return null;

  return (
    <section
      aria-labelledby="related-news-heading"
      className="mx-auto mt-14 max-w-5xl border-t border-landing-border pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-landing-cream-muted">
            Baca juga
          </span>
          <h2
            id="related-news-heading"
            className="mt-1.5 font-display text-2xl font-normal leading-[1.1] tracking-[-0.02em] text-landing-cream sm:text-[1.75rem]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Berita <em className="italic text-landing-lamp-glow">lainnya</em>
          </h2>
        </div>
        <Link
          href={hrefBase}
          className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/65 px-3 py-1.5 text-xs font-medium text-landing-cream transition-colors hover:border-landing-cream/25 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
        >
          Lihat semua
          <IconArrowRight
            aria-hidden
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        {related.map((news, idx) => {
          return (
            <motion.div
              key={news.slug}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <Link
                href={`${hrefBase}/${news.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/65 transition-colors duration-300 hover:border-landing-cream/30 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-landing-surface">
                  <Image
                    src={imageUrl(news.fileKey)}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-landing-lamp-glow">
                      <span
                        aria-hidden="true"
                        className="size-1.5 shrink-0 rounded-full bg-landing-burgundy-hover"
                      />
                      {news.catagory}
                    </span>
                    <span className="font-mono text-[10px] text-landing-cream-muted">
                      {formattedDateNews(news.createdAt)}
                    </span>
                  </div>
                  <p className="line-clamp-2 font-display text-lg font-medium leading-[1.2] tracking-[-0.015em] text-landing-cream transition-colors group-hover:text-landing-lamp-glow">
                    {news.judul}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[11px] font-medium text-landing-cream-muted transition-colors group-hover:text-landing-cream">
                    Baca berita
                    <IconArrowUpRight
                      aria-hidden
                      className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
