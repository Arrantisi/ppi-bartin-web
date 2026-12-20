"use client";

import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { TgetNews } from "@/server/data/news";
import { formattedDateNews } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";

export const FrameNews = memo(function FrameNews({
  hrefBase = "/berita",
  ...news
}: Pick<
  TgetNews,
  "slug" | "catagory" | "judul" | "fileKey" | "createdAt" | "environment"
> & { hrefBase?: string }) {
  return (
    <Link
      href={`${hrefBase}/${news.slug}`}
      className="group flex w-full items-start gap-3 rounded-xl border-2 border-landing-border bg-landing-surface/80 p-3 text-left transition-colors hover:border-landing-fg/25 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
    >
      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg border border-landing-border bg-landing-bg">
        {news.environment && news.environment !== "production" && (
          <div className="absolute top-1 left-1 z-10 rounded bg-landing-ink/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-landing-cream backdrop-blur-xs">
            {news.environment === "local" ? "LOCAL" : "PREVIEW"}
          </div>
        )}
        <Image
          src={imageUrl(news.fileKey)}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          fill
          sizes="80px"
          alt=""
        />
      </div>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-landing-lamp-glow">
            <span
              aria-hidden
              className="size-1.5 shrink-0 rounded-full bg-landing-burgundy"
            />
            {news.catagory}
          </div>
          <IconArrowUpRight
            aria-hidden
            className="size-3.5 shrink-0 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-landing-fg"
          />
        </div>

        <div className="line-clamp-2 text-sm font-medium leading-snug tracking-[-0.01em] text-landing-fg transition-colors group-hover:text-landing-lamp-glow">
          {news.judul}
        </div>

        <div className="font-mono text-[11px] text-landing-cream-muted">
          {formattedDateNews(news.createdAt)}
        </div>
      </div>
    </Link>
  );
});
