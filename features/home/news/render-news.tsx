"use client";

import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { HomeEmptyVector } from "@/features/home/home-empty-vector";
import { useNews } from "@/hooks/use-news";
import { formattedDateNews } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";

function HomeNewsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat berita terbaru"
      className="grid grid-cols-1 gap-2.5"
    >
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={idx}
          className="flex items-start gap-3 rounded-xl border border-landing-border bg-landing-bg/70 p-3"
        >
          <div className="size-18 shrink-0 animate-pulse rounded-lg bg-landing-border" />
          <div className="flex-1 space-y-2 py-0.5">
            <div className="h-3 w-20 animate-pulse rounded bg-landing-border" />
            <div className="h-4 w-full animate-pulse rounded bg-landing-border" />
            <div className="h-3 w-24 animate-pulse rounded bg-landing-border" />
          </div>
        </div>
      ))}
      <span className="sr-only">Memuat berita terbaru…</span>
    </div>
  );
}

export const RenderNews = () => {
  const { data, isLoading } = useNews();

  if (isLoading) {
    return <HomeNewsSkeleton />;
  }

  if (!data || data.length === 0) {
    return <HomeEmptyVector kind="Berita" />;
  }

  return (
    <div className="grid grid-cols-1 gap-2.5">
      {data.slice(0, 4).map((news) => (
        <Link
          key={news.slug}
          href={`/home/berita/${news.slug}`}
          className="group flex items-start gap-3 rounded-xl border border-landing-border bg-landing-bg/75 p-2.5 transition-colors hover:border-landing-fg/25 hover:bg-landing-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
        >
          <div className="relative size-18 shrink-0 overflow-hidden rounded-lg border border-landing-border bg-landing-surface">
            {news.environment && news.environment !== "production" && (
              <span className="absolute top-1 left-1 z-10 rounded bg-landing-ink/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-landing-cream">
                {news.environment === "local" ? "LOCAL" : "PREVIEW"}
              </span>
            )}
            <Image
              src={imageUrl(news.fileKey)}
              alt=""
              fill
              sizes="72px"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-landing-lamp-glow">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-landing-burgundy"
                />
                {news.catagory}
              </span>
              <IconArrowUpRight
                aria-hidden
                className="size-3.5 shrink-0 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-landing-fg"
              />
            </div>

            <h3 className="line-clamp-2 text-sm font-medium leading-snug tracking-[-0.01em] text-landing-fg transition-colors group-hover:text-landing-lamp-glow">
              {news.judul}
            </h3>

            <p className="font-mono text-[11px] text-landing-cream-muted">
              {formattedDateNews(news.createdAt)}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};
