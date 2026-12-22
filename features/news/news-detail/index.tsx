"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import parse from "html-react-parser";
import linkifyHtml from "linkify-html";
import { sanitizeArticleHtml } from "@/utils/sanitize-rich-text";
import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconChevronRight,
  IconClock,
  IconDots,
} from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { SharePopover } from "@/components/shared/share-popover";
import { AlertDEelete } from "@/components/shared/confirm-delete-dialog";
import { DrawerOpsi } from "@/components/shared/content-actions-drawer";
import { NewsMissingVector } from "@/components/sections/news-detail-illustration/news-missing-vector";
import { RelatedNews } from "./related-news";
import { useNewsBySlug } from "@/hooks/use-news";
import type { TgetNewsBySlug } from "@/server/data/news";
import { authClient } from "@/lib/auth/client";
import { cn } from "@/lib/utils";
import { formattedDate } from "@/utils/date-format";
import { imageUrl } from "@/utils/image-url";
import { getTwoWords } from "@/utils/get-twowords";

const landingShellClass =
  "landing-grain relative isolate min-h-[calc(100svh-3.5rem)] w-full overflow-hidden border-b border-landing-border bg-landing-bg";

const landingAmbientStyle: CSSProperties = {
  background:
    "radial-gradient(ellipse 54% 42% at 80% 8%, color-mix(in srgb, var(--landing-burgundy-deep) 26%, transparent) 0%, transparent 72%), radial-gradient(ellipse 44% 38% at 12% 58%, color-mix(in srgb, var(--landing-lamp-glow) 6%, transparent) 0%, transparent 70%)",
};

const landingProseStyle = {
  color: "var(--landing-cream-muted)",
  "--tw-prose-body": "var(--landing-cream-muted)",
  "--tw-prose-headings": "var(--landing-fg)",
  "--tw-prose-lead": "var(--landing-cream-muted)",
  "--tw-prose-links": "var(--landing-lamp-glow)",
  "--tw-prose-bold": "var(--landing-fg)",
  "--tw-prose-counters": "var(--landing-lamp-glow)",
  "--tw-prose-bullets": "var(--landing-lamp-glow)",
  "--tw-prose-hr": "var(--landing-border)",
  "--tw-prose-quotes": "var(--landing-fg-soft)",
  "--tw-prose-quote-borders": "var(--landing-lamp-glow)",
  "--tw-prose-captions": "var(--landing-cream-muted)",
  "--tw-prose-code": "var(--landing-lamp-glow)",
  "--tw-prose-pre-code": "var(--landing-fg)",
  "--tw-prose-pre-bg": "var(--landing-surface)",
  "--tw-prose-th-borders": "var(--landing-border)",
  "--tw-prose-td-borders": "var(--landing-border)",
} as CSSProperties;

const shareTriggerClass =
  "border-landing-border bg-landing-surface/65 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg";

const shareContentClass =
  "border-landing-border bg-landing-surface text-landing-fg";

const shareItemClass =
  "bg-landing-surface text-landing-fg hover:bg-landing-bg hover:text-landing-lamp-glow focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-surface";

function LandingAmbient() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
      style={landingAmbientStyle}
    />
  );
}

export const NewsDetailComponent = ({
  slug,
  readOnly = false,
  embedded = false,
  initialData,
}: {
  slug: string;
  readOnly?: boolean;
  embedded?: boolean;
  initialData?: TgetNewsBySlug;
}) => {
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const [isOpenDrawer, setIsOpenDrawer] = useState(false);

  const { data: session } = authClient.useSession();
  const isPublicVisitor = readOnly || !session;
  const hrefBase = isPublicVisitor ? "/berita" : "/home/berita";
  const shellClass = embedded ? "relative w-full" : landingShellClass;
  const containerClass = embedded
    ? "relative z-10 mx-auto w-full max-w-5xl py-2 sm:py-4"
    : "relative z-10 mx-auto w-full max-w-5xl px-4 py-10 sm:py-14";
  const emptyHeightClass = embedded
    ? "min-h-[calc(100svh-14rem)] py-10"
    : "min-h-[calc(100svh-3.5rem)] px-4 py-14";

  const { data, isLoading } = useNewsBySlug({ slug, initialData });
  const reduced = Boolean(useReducedMotion());

  const clean = useMemo(() => {
    const htmlWithLinks = linkifyHtml(data?.desckripsi || "", {
      target: "_blank",
      attributes: {
        rel: "noopener noreferrer",
      },
      validate: {
        url: (value) => /^(http|https):\/\//.test(value) || value.includes("."),
      },
    });

    return sanitizeArticleHtml(htmlWithLinks);
  }, [data?.desckripsi]);

  if (isLoading) {
    return (
      <div className={shellClass}>
        {!embedded && <LandingAmbient />}
        <div
          role="status"
          aria-live="polite"
          className={containerClass}
        >
          <span className="sr-only">Memuat berita…</span>
          <div aria-hidden="true">
            <div className="h-8 w-28 rounded-full border border-landing-border bg-landing-surface/70 motion-safe:animate-pulse" />
            <div className="mt-6 h-11 w-11/12 rounded-xl bg-landing-surface/80 motion-safe:animate-pulse" />
            <div className="mt-3 h-11 w-2/3 rounded-xl bg-landing-surface/65 motion-safe:animate-pulse" />
            <div className="mt-4 flex items-center gap-2">
              <div className="h-6 w-24 rounded-full bg-landing-surface/70 motion-safe:animate-pulse" />
              <div className="h-6 w-28 rounded-full bg-landing-surface/70 motion-safe:animate-pulse" />
            </div>
            <div className="mt-6 flex items-center justify-between gap-4 border-y border-landing-border py-4">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-landing-surface motion-safe:animate-pulse" />
                <div className="space-y-2">
                  <div className="h-3 w-32 rounded bg-landing-surface motion-safe:animate-pulse" />
                  <div className="h-2.5 w-24 rounded bg-landing-surface/70 motion-safe:animate-pulse" />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="size-10 rounded-full bg-landing-surface/70 motion-safe:animate-pulse" />
                <div className="h-10 w-20 rounded-full bg-landing-surface/70 motion-safe:animate-pulse" />
              </div>
            </div>
            <div className="mt-8 aspect-[16/9] w-full rounded-3xl border-2 border-landing-border bg-landing-surface/70 motion-safe:animate-pulse" />
            <div className="mx-auto mt-10 max-w-3xl space-y-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className={cn(
                    "h-3.5 rounded bg-landing-surface/70 motion-safe:animate-pulse",
                    index === 5 ? "w-2/3" : "w-full",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className={shellClass}>
        {!embedded && <LandingAmbient />}
        <div
          className={cn(
            "relative z-10 mx-auto flex w-full max-w-xl flex-col items-center justify-center text-center",
            emptyHeightClass,
          )}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/70 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-landing-cream-muted">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-landing-lamp-glow"
            />
            Berita
          </span>

          <div className="mt-6">
            <NewsMissingVector />
          </div>

          <h1
            className="mt-5 text-balance font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Berita <em className="italic text-landing-lamp-glow">tidak</em>{" "}
            ditemukan
          </h1>
          <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-landing-cream-muted">
            Berita dengan tautan ini mungkin sudah dihapus atau tidak tersedia.
          </p>

          <Button
            render={<Link href={hrefBase} />}
            className="group mt-6 h-10 rounded-full border-landing-burgundy bg-landing-burgundy pr-5 pl-1.5 text-sm font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-10"
          >
            <span className="mr-0.5 flex size-7 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
              <IconArrowLeft
                aria-hidden
                className="size-4 transition-transform group-hover:-translate-x-0.5"
              />
            </span>
            Kembali ke berita
          </Button>
        </div>
      </div>
    );
  }

  const wordCount = data.desckripsi
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200));

  const handleOpenDelete = () => {
    setIsOpenDrawer(false);
    setTimeout(() => setIsOpenAlert(true), 300);
  };

  return (
    <>
      <div className={shellClass}>
        {!embedded && <LandingAmbient />}
        <article className={containerClass}>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-landing-cream-muted"
            >
              <Link
                href={hrefBase}
                className="group inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/65 px-3 py-1.5 text-landing-fg transition-colors hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
              >
                <IconArrowLeft
                  aria-hidden
                  className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                />
                Berita
              </Link>
              <IconChevronRight
                aria-hidden
                className="size-3.5 shrink-0 text-landing-cream-muted/60"
              />
              <span className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-landing-cream-muted">
                {data.catagory}
              </span>
            </nav>

            <header className="mt-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/70 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-landing-lamp-glow">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-landing-burgundy-hover"
                  />
                  {data.catagory}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-bg/55 px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-landing-cream-muted">
                  <IconClock aria-hidden className="size-3.5" />
                  {readingMinutes} menit baca
                </span>
              </div>

              <h1
                className="mt-4 max-w-4xl text-balance wrap-anywhere font-display text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-landing-fg sm:text-4xl lg:text-[2.85rem]"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
              >
                {data.judul}
              </h1>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-landing-border py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar className="size-10 shrink-0 ring-2 ring-landing-border ring-offset-2 ring-offset-landing-bg">
                    <AvatarImage src={data.creator.image || ""} />
                    <AvatarFallback className="border border-landing-border bg-landing-surface text-xs font-medium text-landing-fg">
                      {getTwoWords(data.creator.name || "PP").slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium capitalize text-landing-fg">
                      {getTwoWords(data.creator.name!)}
                    </p>
                    <p className="font-mono text-[11px] text-landing-cream-muted">
                      {formattedDate(data.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <SharePopover
                    title={data.judul}
                    sharePath={`/berita/${data.slug}`}
                    triggerClassName={shareTriggerClass}
                    contentClassName={shareContentClass}
                    itemClassName={shareItemClass}
                  />
                  {!isPublicVisitor && (
                    <Drawer open={isOpenDrawer} onOpenChange={setIsOpenDrawer}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsOpenDrawer(true)}
                        className="h-10 rounded-full border-landing-border bg-landing-surface/65 px-4 text-xs font-medium text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-10"
                      >
                        <IconDots aria-hidden />
                        Opsi
                      </Button>
                      <DrawerOpsi
                        userId={session?.user.id || ""}
                        creatorId={data.creator.id}
                        slug={data.slug}
                        title="berita"
                        onDelete={handleOpenDelete}
                      />
                    </Drawer>
                  )}
                </div>
              </div>
            </header>
          </motion.div>

          <motion.figure
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 overflow-hidden rounded-3xl border-2 border-landing-border bg-landing-surface"
          >
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={imageUrl(data.fileKey)}
                alt={data.judul}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </motion.figure>

          <div className="mx-auto mt-10 w-full max-w-3xl sm:mt-12">
            <div
              className={cn(
                "prose prose-sm max-w-none wrap-anywhere text-landing-cream-muted sm:prose-base",
                "prose-headings:font-display prose-headings:font-normal prose-headings:tracking-[-0.02em] prose-headings:text-landing-fg",
                "prose-strong:text-landing-fg",
                "prose-a:text-landing-lamp-glow prose-a:underline-offset-4 prose-a:decoration-landing-lamp-glow/40 hover:prose-a:decoration-landing-lamp-glow",
                "prose-img:rounded-2xl prose-img:border prose-img:border-landing-border",
                "prose-pre:border prose-pre:border-landing-border prose-pre:bg-landing-surface",
                "prose-code:text-landing-lamp-glow",
                "prose-th:text-landing-fg",
                "prose-hr:border-landing-border",
                "prose-blockquote:border-landing-lamp-glow/50 prose-blockquote:text-landing-fg-soft",
              )}
              style={landingProseStyle}
            >
              {parse(clean)}
            </div>
          </div>

          {isPublicVisitor && (
            <motion.aside
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-12 flex max-w-3xl flex-col gap-4 rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75 text-landing-lamp-glow">
                  <IconArrowUpRight aria-hidden className="size-4" />
                </span>
                <div className="space-y-1">
                  <p className="font-display text-lg font-medium leading-snug tracking-[-0.01em] text-landing-fg">
                    Lanjutkan di portal PPI Bartın
                  </p>
                  <p className="text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
                    Masuk untuk mengakses fitur portal dan melihat berita
                    lainnya.
                  </p>
                </div>
              </div>
              <Button
                render={<Link href="/login" />}
                size="sm"
                className="group h-9 shrink-0 self-start rounded-full border-landing-burgundy bg-landing-burgundy pr-1.5 pl-4 text-xs font-medium text-landing-cream hover:bg-landing-burgundy-hover focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg sm:h-9 sm:self-auto"
              >
                Masuk
                <span className="ml-0.5 flex size-6 items-center justify-center rounded-full bg-landing-cream text-landing-burgundy">
                  <IconArrowRight
                    aria-hidden
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Button>
            </motion.aside>
          )}

          <RelatedNews
            currentSlug={data.slug}
            category={data.catagory}
            hrefBase={hrefBase}
          />
        </article>
      </div>

      {!isPublicVisitor && (
        <AlertDEelete
          href={hrefBase}
          type="berita"
          id={data.id}
          open={isOpenAlert}
          onOpenChange={setIsOpenAlert}
          onClick={() => setIsOpenAlert(false)}
        />
      )}
    </>
  );
};
