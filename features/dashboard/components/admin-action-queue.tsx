"use client";

import {
  IconArrowUpRight,
  IconCircleCheck,
} from "@tabler/icons-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";
import type { TAdminActionQueues } from "@/types/admin-dashboard";
import { formatDateShort } from "@/utils/admin-dashboard";

type TQueueRow = {
  id: string;
  label: string;
  meta: string;
  href?: string;
};

type TQueueCategory = {
  key: string;
  shortLabel: string;
  title: string;
  toneClass: string;
  dotClass: string;
  viewAllHref?: string;
  rows: TQueueRow[];
};

type TAdminActionQueueProps = {
  queue: TAdminActionQueues;
};

/**
 * Smart Action Inbox: menyatukan 6 kategori antrean ke dalam satu panel fokus.
 * Hanya kategori yang punya antrean (> 0) yang muncul sebagai tab aktif;
 * kategori kosong diringkas menjadi satu baris status bersih di bawah.
 */
export function AdminActionQueue({ queue }: TAdminActionQueueProps) {
  const categories: TQueueCategory[] = useMemo(
    () => [
      {
        key: "tickets",
        shortLabel: "Tiket",
        title: "Tiket belum dibaca",
        toneClass: "text-danger",
        dotClass: "bg-danger",
        viewAllHref: "/dashboard/tickets",
        rows: queue.unreadTickets.map((ticket) => ({
          id: ticket.id,
          label: ticket.subject,
          meta: `${ticket.category} · ${formatDateShort(ticket.createdAt)}`,
          href: `/dashboard/tickets/${ticket.id}`,
        })),
      },
      {
        key: "news",
        shortLabel: "Berita",
        title: "Berita menunggu tayang",
        toneClass: "text-info",
        dotClass: "bg-info",
        viewAllHref: "/dashboard/news",
        rows: queue.pendingNews.map((news) => ({
          id: news.id,
          label: news.judul,
          meta: `${news.environment} · ${formatDateShort(news.updatedAt)}`,
          href: "/dashboard/news",
        })),
      },
      {
        key: "events",
        shortLabel: "Kuota event",
        title: "Event kuota rendah",
        toneClass: "text-warning",
        dotClass: "bg-warning",
        viewAllHref: "/dashboard/events",
        rows: queue.lowCapacityEvents.map((event) => ({
          id: event.id,
          label: event.title,
          meta: `${event.joined}/${event.capacity} (${event.percent}%) · ${formatDateShort(event.date)}`,
          href: "/dashboard/events",
        })),
      },
      {
        key: "profiles",
        shortLabel: "Profil",
        title: "Profil belum lengkap",
        toneClass: "text-warning",
        dotClass: "bg-warning",
        viewAllHref: "/dashboard/users",
        rows: queue.incompleteProfiles.map((user) => ({
          id: user.id,
          label: user.name ?? "Tanpa nama",
          meta: `Kurang: ${user.missingFields.join(", ")}`,
          href: "/dashboard/users",
        })),
      },
      {
        key: "unverified",
        shortLabel: "Verifikasi",
        title: "Email belum verifikasi (>7h)",
        toneClass: "text-warning",
        dotClass: "bg-warning",
        viewAllHref: "/dashboard/users",
        rows: queue.unverifiedUsers.map((user) => ({
          id: user.id,
          label: user.name ?? user.email,
          meta: `${user.email} · ${formatDateShort(user.createdAt)}`,
          href: "/dashboard/users",
        })),
      },
      {
        key: "bans",
        shortLabel: "Blokir",
        title: "Blokir segera berakhir",
        toneClass: "text-danger",
        dotClass: "bg-danger",
        viewAllHref: "/dashboard/users",
        rows: queue.expiringBans.map((user) => ({
          id: user.id,
          label: user.name ?? "Tanpa nama",
          meta: `Berakhir ${formatDateShort(user.banExpires)}`,
          href: "/dashboard/users",
        })),
      },
    ],
    [queue],
  );

  const activeCategories = categories.filter((c) => c.rows.length > 0);
  const clearCategories = categories.filter((c) => c.rows.length === 0);
  const totalAttention = activeCategories.reduce(
    (sum, c) => sum + c.rows.length,
    0,
  );

  const [selectedKey, setSelectedKey] = useState<string>("ALL");

  const effectiveKey =
    selectedKey !== "ALL" &&
    activeCategories.some((c) => c.key === selectedKey)
      ? selectedKey
      : (activeCategories[0]?.key ?? "ALL");

  const currentCategory = activeCategories.find((c) => c.key === effectiveKey);

  return (
    <section
      aria-label="Antrean perlu tindakan"
      className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-landing-border bg-landing-surface/70 p-5"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-normal tracking-[-0.015em] text-landing-fg">
              Kotak Tindakan
            </h2>
            <p className="text-xs text-landing-cream-muted">
              {totalAttention > 0
                ? `${totalAttention} item dari ${activeCategories.length} area butuh perhatian`
                : "Seluruh antrean operasional bersih"}
            </p>
          </div>
          <span
            className={cn(
              "shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium",
              totalAttention > 0
                ? "border-warning/35 bg-landing-bg/70 text-warning"
                : "border-success/35 bg-landing-bg/70 text-success",
            )}
          >
            {totalAttention}
          </span>
        </div>

        {activeCategories.length > 1 ? (
          <div
            role="tablist"
            aria-label="Kategori antrean aktif"
            className="flex flex-wrap gap-1.5"
          >
            {activeCategories.map((cat) => {
              const isSelected = cat.key === effectiveKey;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedKey(cat.key)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                    isSelected
                      ? "border-landing-burgundy bg-landing-burgundy text-landing-cream"
                      : "border-landing-border bg-landing-bg/60 text-landing-cream-muted hover:text-landing-fg",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 rounded-full",
                      isSelected ? "bg-landing-cream" : cat.dotClass,
                    )}
                  />
                  {cat.shortLabel}
                  <span className="font-mono text-[11px] opacity-85">
                    {cat.rows.length}
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {currentCategory ? (
        <div className="flex flex-1 flex-col justify-between gap-3">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-landing-cream-muted">
                {currentCategory.title}
              </span>
              {currentCategory.viewAllHref ? (
                <Link
                  href={currentCategory.viewAllHref}
                  className="text-xs text-landing-fg-soft underline decoration-landing-border underline-offset-4 hover:text-landing-lamp-glow"
                >
                  Buka halaman
                </Link>
              ) : null}
            </div>

            <ul className="divide-y divide-landing-border">
              {currentCategory.rows.slice(0, 5).map((row) => {
                const inner = (
                  <>
                    <span className="min-w-0 flex-1 space-y-0.5">
                      <span className="block truncate text-sm font-medium text-landing-fg">
                        {row.label}
                      </span>
                      <span className="block truncate font-mono text-[11px] text-landing-cream-muted">
                        {row.meta}
                      </span>
                    </span>
                    {row.href ? (
                      <IconArrowUpRight
                        aria-hidden
                        className="size-4 shrink-0 text-landing-cream-muted"
                      />
                    ) : null}
                  </>
                );

                return (
                  <li key={row.id}>
                    {row.href ? (
                      <Link
                        href={row.href}
                        className="flex w-full items-center gap-2 py-2.5 text-left transition-colors hover:text-landing-lamp-glow focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:outline-none"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <div className="flex w-full items-center gap-2 py-2.5">
                        {inner}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {clearCategories.length > 0 ? (
            <p className="flex items-center gap-1.5 border-t border-landing-border pt-3 text-xs text-landing-cream-muted">
              <IconCircleCheck
                className="size-3.5 shrink-0 text-success"
                aria-hidden
              />
              <span className="truncate">
                Aman ({clearCategories.length}):{" "}
                {clearCategories.map((c) => c.shortLabel).join(", ")}
              </span>
            </p>
          ) : null}
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-landing-border bg-landing-bg/45 px-4 py-10 text-center">
          <IconCircleCheck className="size-6 text-success" aria-hidden />
          <p className="text-sm font-medium text-landing-fg">
            Tidak ada antrean tertunda
          </p>
          <p className="max-w-xs text-xs text-landing-cream-muted">
            Tiket bantuan, verifikasi email, kelengkapan profil, kuota acara,
            dan draf berita semuanya terkendali.
          </p>
        </div>
      )}
    </section>
  );
}
