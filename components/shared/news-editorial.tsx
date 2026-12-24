import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { FrameNews } from "@/components/cards/card-news";
import { cn } from "@/lib/utils";
import type { TgetNews } from "@/server/data/news";
import { formattedDateNews } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";
import { toMetaDescription } from "@/utils/meta-description";

function CategoryTag({ category }: { category: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-landing-lamp-glow">
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-landing-burgundy"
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
    <span className="absolute top-2.5 left-2.5 z-10 rounded-md border border-landing-cream/20 bg-landing-ink/85 px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-landing-cream backdrop-blur-xs">
      {environment === "local" ? "LOCAL" : "PREVIEW"}
    </span>
  );
}

function NewsHero({ news, hrefBase }: { news: TgetNews; hrefBase: string }) {
  const excerpt = toMetaDescription(news.desckripsi, 168);

  return (
    <Link
      href={`${hrefBase}/${news.slug}`}
      className="group grid h-full overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/80 transition-colors duration-300 hover:border-landing-fg/25 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow lg:grid-cols-[1.12fr_0.88fr]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-landing-bg lg:aspect-auto lg:min-h-[296px]">
        <EnvironmentBadge environment={news.environment} />
        <Image
          src={imageUrl(news.fileKey)}
          alt=""
          fill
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
          className="text-balance font-display text-2xl font-normal leading-[1.08] tracking-[-0.02em] text-landing-fg transition-colors group-hover:text-landing-lamp-glow sm:text-[1.85rem]"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
        >
          {news.judul}
        </h2>

        {excerpt && (
          <p className="line-clamp-3 text-pretty text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
            {excerpt}
          </p>
        )}

        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-xs font-medium text-landing-fg">
          Baca selengkapnya
          <span className="flex size-7 items-center justify-center rounded-full bg-landing-burgundy text-landing-cream transition-transform duration-300 group-hover:translate-x-0.5">
            <IconArrowUpRight aria-hidden className="size-3.5" />
          </span>
        </span>
      </div>
    </Link>
  );
}

function NewsLatestList({
  items,
  hrefBase,
}: {
  items: TgetNews[];
  hrefBase: string;
}) {
  return (
    <aside className="flex h-full flex-col rounded-2xl border-2 border-landing-border bg-landing-surface/80 p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-2 border-b border-landing-border pb-3">
        <h2 className="font-display text-lg font-medium tracking-[-0.015em] text-landing-fg">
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
              href={`${hrefBase}/${news.slug}`}
              className="group flex items-start gap-3 rounded-lg py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-landing-lamp-glow"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <CategoryTag category={news.catagory} />
                <h3 className="line-clamp-2 text-sm font-medium leading-snug text-landing-fg transition-colors group-hover:text-landing-lamp-glow">
                  {news.judul}
                </h3>
                <span className="block font-mono text-[11px] text-landing-cream-muted">
                  {formattedDateNews(news.createdAt)}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}

/** Layout editorial daftar berita: satu sorotan utama, daftar terbaru, lalu grid sisanya. */
export function NewsEditorial({
  items,
  hrefBase,
  sidebarCount = 3,
}: {
  items: TgetNews[];
  hrefBase: string;
  sidebarCount?: number;
}) {
  const [hero, ...rest] = items;

  if (!hero) return null;

  const sidebar = rest.slice(0, sidebarCount);
  const grid = rest.slice(sidebarCount);

  return (
    <div className="space-y-5">
      <div
        className={cn(
          "grid grid-cols-1 gap-5",
          sidebar.length > 0
            ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)]"
            : "lg:grid-cols-1",
        )}
      >
        <NewsHero news={hero} hrefBase={hrefBase} />
        {sidebar.length > 0 && (
          <NewsLatestList items={sidebar} hrefBase={hrefBase} />
        )}
      </div>

      {grid.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {grid.map((news) => (
            <FrameNews key={news.slug} {...news} hrefBase={hrefBase} />
          ))}
        </div>
      )}
    </div>
  );
}
