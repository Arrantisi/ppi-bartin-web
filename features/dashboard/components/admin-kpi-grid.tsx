import Link from "next/link";
import {
  IconArrowUpRight,
  IconBan,
  IconBell,
  IconCalendarEvent,
  IconNews,
  IconTicket,
  IconUsers,
} from "@tabler/icons-react";

import { cn } from "@/lib/utils";
import type { TAdminKpis } from "@/types/admin-dashboard";
import {
  formatCompactNumber,
  formatDurationHours,
} from "@/utils/admin-dashboard";

type TAdminKpiGridProps = {
  kpis: TAdminKpis;
};

const clampPercent = (value: number): number =>
  Math.max(0, Math.min(100, Math.round(value)));

/**
 * Empat Kartu Pilar Domain menggantikan 12 kotak KPI seragam:
 * setiap pilar merangkum metrik utama, visualisasi proporsi mikro, dan sub-konteks.
 */
export function AdminKpiGrid({ kpis }: TAdminKpiGridProps) {
  const verifiedPercent =
    kpis.totalUsers > 0
      ? clampPercent((kpis.verifiedUsers / kpis.totalUsers) * 100)
      : 0;
  const completeProfilePercent = clampPercent(
    100 - kpis.incompleteProfilePercent,
  );

  const openEventsPercent =
    kpis.activeEvents > 0
      ? clampPercent((kpis.upcomingEvents / kpis.activeEvents) * 100)
      : 0;

  const totalNews = kpis.publishedNews + kpis.previewNews;
  const publishedNewsPercent =
    totalNews > 0 ? clampPercent((kpis.publishedNews / totalNews) * 100) : 100;

  const readTicketsCount = Math.max(0, kpis.openTickets - kpis.unreadTickets);
  const unreadSharePercent =
    kpis.openTickets > 0
      ? clampPercent((kpis.unreadTickets / kpis.openTickets) * 100)
      : 0;

  return (
    <section
      aria-label="Pilar ringkasan admin"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {/* Pilar 1: Anggota & Profil */}
      <Link
        href="/dashboard/users"
        className="group flex flex-col justify-between gap-4 rounded-2xl border border-landing-border bg-landing-surface/70 p-5 transition-colors hover:border-landing-fg/30 hover:bg-landing-surface focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:outline-none"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-landing-cream-muted">
              <IconUsers className="size-4 text-landing-lamp-glow" aria-hidden />
              Anggota
            </span>
            <IconArrowUpRight
              aria-hidden
              className="size-4 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-landing-fg"
            />
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <p className="font-mono text-3xl font-semibold tracking-tight text-landing-fg">
              {formatCompactNumber(kpis.totalUsers)}
            </p>
            <span className="font-mono text-xs text-success">
              +{formatCompactNumber(kpis.newUsers30d)} / 30h
            </span>
          </div>
        </div>

        <div className="space-y-2 border-t border-landing-border pt-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-landing-cream-muted">Terverifikasi</span>
              <span className="font-mono text-landing-fg">
                {verifiedPercent}% ({formatCompactNumber(kpis.verifiedUsers)})
              </span>
            </div>
            <div
              aria-hidden
              className="h-1.5 w-full overflow-hidden rounded-full bg-landing-bg"
            >
              <div
                className="h-full rounded-full bg-landing-burgundy"
                style={{ width: `${verifiedPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-landing-cream-muted">Profil lengkap</span>
            <span
              className={cn(
                "font-mono",
                completeProfilePercent < 75
                  ? "text-warning"
                  : "text-landing-fg-soft",
              )}
            >
              {completeProfilePercent}%
            </span>
          </div>
        </div>
      </Link>

      {/* Pilar 2: Kegiatan & Partisipasi */}
      <Link
        href="/dashboard/events"
        className="group flex flex-col justify-between gap-4 rounded-2xl border border-landing-border bg-landing-surface/70 p-5 transition-colors hover:border-landing-fg/30 hover:bg-landing-surface focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:outline-none"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-landing-cream-muted">
              <IconCalendarEvent
                className="size-4 text-landing-lamp-glow"
                aria-hidden
              />
              Kegiatan
            </span>
            <IconArrowUpRight
              aria-hidden
              className="size-4 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-landing-fg"
            />
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <p className="font-mono text-3xl font-semibold tracking-tight text-landing-fg">
              {formatCompactNumber(kpis.activeEvents)}
              <span className="ml-1.5 font-sans text-xs font-normal text-landing-cream-muted">
                aktif
              </span>
            </p>
            <span className="font-mono text-xs text-landing-fg-soft">
              {formatCompactNumber(kpis.upcomingEvents)} buka daftar
            </span>
          </div>
        </div>

        <div className="space-y-2 border-t border-landing-border pt-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-landing-cream-muted">Total pendaftar</span>
              <span className="font-mono text-landing-fg">
                {formatCompactNumber(kpis.totalParticipants)} peserta
              </span>
            </div>
            <div
              aria-hidden
              className="h-1.5 w-full overflow-hidden rounded-full bg-landing-bg"
            >
              <div
                className="h-full rounded-full bg-landing-lamp-glow"
                style={{ width: `${openEventsPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-landing-cream-muted">Rasio pembatalan</span>
            <span
              className={cn(
                "font-mono",
                kpis.cancellationRate > 10
                  ? "text-warning"
                  : "text-landing-fg-soft",
              )}
            >
              {kpis.cancellationRate}%
            </span>
          </div>
        </div>
      </Link>

      {/* Pilar 3: Redaksi Berita */}
      <Link
        href="/dashboard/news"
        className="group flex flex-col justify-between gap-4 rounded-2xl border border-landing-border bg-landing-surface/70 p-5 transition-colors hover:border-landing-fg/30 hover:bg-landing-surface focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:outline-none"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-landing-cream-muted">
              <IconNews className="size-4 text-landing-lamp-glow" aria-hidden />
              Berita
            </span>
            <IconArrowUpRight
              aria-hidden
              className="size-4 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-landing-fg"
            />
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <p className="font-mono text-3xl font-semibold tracking-tight text-landing-fg">
              {formatCompactNumber(kpis.publishedNews)}
              <span className="ml-1.5 font-sans text-xs font-normal text-landing-cream-muted">
                tayang
              </span>
            </p>
            <span
              className={cn(
                "font-mono text-xs",
                kpis.previewNews > 0
                  ? "text-warning"
                  : "text-landing-cream-muted",
              )}
            >
              {formatCompactNumber(kpis.previewNews)} draf/preview
            </span>
          </div>
        </div>

        <div className="space-y-2 border-t border-landing-border pt-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-landing-cream-muted">Rasio publikasi</span>
              <span className="font-mono text-landing-fg">
                {publishedNewsPercent}%
              </span>
            </div>
            <div
              aria-hidden
              className="h-1.5 w-full overflow-hidden rounded-full bg-landing-bg"
            >
              <div
                className="h-full rounded-full bg-landing-leaf-light"
                style={{ width: `${publishedNewsPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-landing-cream-muted">Total arsip artikel</span>
            <span className="font-mono text-landing-fg-soft">
              {formatCompactNumber(totalNews)}
            </span>
          </div>
        </div>
      </Link>

      {/* Pilar 4: Layanan & Tiket */}
      <Link
        href="/dashboard/tickets"
        className="group flex flex-col justify-between gap-4 rounded-2xl border border-landing-border bg-landing-surface/70 p-5 transition-colors hover:border-landing-fg/30 hover:bg-landing-surface focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:outline-none"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-landing-cream-muted">
              <IconTicket
                className="size-4 text-landing-lamp-glow"
                aria-hidden
              />
              Layanan Bantuan
            </span>
            <IconArrowUpRight
              aria-hidden
              className="size-4 text-landing-cream-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-landing-fg"
            />
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <p className="font-mono text-3xl font-semibold tracking-tight text-landing-fg">
              {formatCompactNumber(kpis.openTickets)}
              <span className="ml-1.5 font-sans text-xs font-normal text-landing-cream-muted">
                aktif
              </span>
            </p>
            <span
              className={cn(
                "font-mono text-xs",
                kpis.unreadTickets > 0 ? "text-danger" : "text-success",
              )}
            >
              {kpis.unreadTickets > 0
                ? `${formatCompactNumber(kpis.unreadTickets)} belum dibaca`
                : "Semua terbaca"}
            </span>
          </div>
        </div>

        <div className="space-y-2 border-t border-landing-border pt-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-landing-cream-muted">Sedang ditangani</span>
              <span className="font-mono text-landing-fg">
                {formatCompactNumber(readTicketsCount)} tiket
              </span>
            </div>
            <div
              aria-hidden
              className="flex h-1.5 w-full overflow-hidden rounded-full bg-landing-bg"
            >
              {kpis.openTickets > 0 ? (
                <>
                  <div
                    className="h-full bg-danger"
                    style={{ width: `${unreadSharePercent}%` }}
                  />
                  <div
                    className="h-full bg-success"
                    style={{ width: `${100 - unreadSharePercent}%` }}
                  />
                </>
              ) : (
                <div className="h-full w-full bg-success/50" />
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-landing-cream-muted">Rata-rata selesai</span>
            <span className="font-mono text-landing-fg-soft">
              {formatDurationHours(kpis.avgTicketResolutionHours)}
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}

type TAdminSystemStripProps = {
  kpis: TAdminKpis;
  scopeLabel?: string;
};

/** Baris telemetri sistem tipis di kaki halaman overview. */
export function AdminSystemStrip({ kpis, scopeLabel }: TAdminSystemStripProps) {
  return (
    <footer
      aria-label="Telemetri sistem"
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-landing-border pt-4 text-xs text-landing-cream-muted"
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="inline-flex items-center gap-1.5">
          <IconUsers className="size-3.5 text-success" aria-hidden />
          Sesi aktif:{" "}
          <strong className="font-mono font-medium text-landing-fg">
            {formatCompactNumber(kpis.activeSessions)}
          </strong>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <IconBell className="size-3.5 text-info" aria-hidden />
          Subscriber push:{" "}
          <strong className="font-mono font-medium text-landing-fg">
            {formatCompactNumber(kpis.pushSubscribers)}
          </strong>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <IconBan
            className={cn(
              "size-3.5",
              kpis.bannedUsers > 0
                ? "text-danger"
                : "text-landing-cream-muted",
            )}
            aria-hidden
          />
          Akun diblokir:{" "}
          <strong className="font-mono font-medium text-landing-fg">
            {formatCompactNumber(kpis.bannedUsers)}
          </strong>
        </span>
      </div>

      {scopeLabel ? (
        <span className="font-mono text-[11px] uppercase tracking-[0.1em]">
          Cakupan: {scopeLabel}
        </span>
      ) : null}
    </footer>
  );
}
