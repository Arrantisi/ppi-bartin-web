"use client";

import Image from "next/image";
import Link from "next/link";
import { HomeEmptyVector } from "@/features/home/home-empty-vector";
import { useNews } from "@/hooks/use-news";
import { formattedDateNews } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";

function HomeNewsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat berita terbaru"
      className="divide-y divide-landing-border"
    >
      {Array.from({ length: 3 }).map((_, idx) => (
        <div key={idx} className="flex items-start gap-3.5 py-3.5 first:pt-0">
          <div className="size-16 shrink-0 animate-pulse rounded-lg bg-landing-border" />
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
    <div className="divide-y divide-landing-border">
      {data.slice(0, 4).map((news) => (
        <Link
          key={news.slug}
          href={`/home/berita/${news.slug}`}
          className="group flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
        >
          <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-landing-surface">
            {news.environment && news.environment !== "production" && (
              <span className="absolute top-1 left-1 z-10 rounded bg-landing-ink/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-landing-cream">
                {news.environment === "local" ? "LOCAL" : "PREVIEW"}
              </span>
            )}
            <Image
              src={imageUrl(news.fileKey)}
              alt=""
              fill
              sizes="64px"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-landing-cream-muted">
              {news.catagory} · {formattedDateNews(news.createdAt)}
            </p>

            <h3 className="line-clamp-2 text-sm font-medium leading-snug text-landing-fg transition-colors group-hover:text-landing-lamp-glow">
              {news.judul}
            </h3>
          </div>
        </Link>
      ))}
    </div>
  );
};
