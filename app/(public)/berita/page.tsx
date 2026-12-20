import { NewsBulletinVector } from "@/components/sections/public-news-illustration/news-bulletin-vector";
import { NewsEmptyVector } from "@/components/sections/public-news-illustration/news-empty-vector";
import { PublicNewsEditorial } from "@/components/sections/public-news-illustration/public-news-editorial";
import { safeDb } from "@/lib/db/safe";
import { getNews } from "@/server/data/news";

export const revalidate = 60;

export default async function PublicNewsPage() {
  const news = await safeDb(() => getNews(), [], "berita list");
  const items = news.slice(0, 10);

  return (
    <div className="landing-grain relative isolate min-h-[calc(100svh-3.5rem)] w-full overflow-hidden border-b border-landing-border bg-landing-bg py-10 sm:py-14">
      {/* Cahaya ambient hangat di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 56% 44% at 82% 14%, color-mix(in srgb, var(--landing-burgundy-deep) 26%, transparent) 0%, transparent 72%), radial-gradient(ellipse 44% 40% at 14% 62%, color-mix(in srgb, var(--landing-lamp-glow) 6%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4">
        <header className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/70 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-landing-lamp-glow"
              />
              PPI Bartın · Berita
            </span>

            <h1
              className="mt-4 text-balance font-display text-3xl font-normal leading-[1.06] tracking-[-0.025em] text-landing-cream sm:text-4xl lg:text-[2.75rem]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              Kabar terbaru dari{" "}
              <em className="italic text-landing-lamp-glow">Bartın</em>.
            </h1>

            <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-landing-cream-muted sm:text-[15px]">
              Artikel dan berita terbaru tentang PPI Bartın — pengumuman,
              kegiatan, prestasi, dan kabar kampus dalam satu tempat.
            </p>

            {items.length > 0 && (
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-bg/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-landing-cream-muted">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-landing-leaf-light"
                />
                {`${items.length.toString().padStart(2, "0")} artikel terbaru`}
              </p>
            )}
          </div>

          <div className="w-48 shrink-0 self-center sm:w-56 sm:self-end">
            <NewsBulletinVector />
          </div>
        </header>

        {items.length === 0 ? (
          <NewsEmptyVector />
        ) : (
          <PublicNewsEditorial items={items} />
        )}
      </div>
    </div>
  );
}
