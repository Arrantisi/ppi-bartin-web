"use client";

import { useCustomerServiceTickets } from "@/hooks/use-customer-service";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import {
  IconMessage,
  IconChevronRight,
  IconAlertCircle,
  IconCircleCheck,
  IconEye,
} from "@tabler/icons-react";
import { imageUrl } from "@/utils/image-url";

const statusConfig: Record<
  string,
  { label: string; icon: React.ReactNode; className: string }
> = {
  PENDING: {
    label: "Pending",
    icon: <IconAlertCircle className="size-3.5" />,
    className: "bg-warning-subtle text-warning border-warning/20",
  },
  READ: {
    label: "Dibaca",
    icon: <IconEye className="size-3.5" />,
    className: "bg-info-subtle text-info border-info/20",
  },
  RESOLVED: {
    label: "Selesai",
    icon: <IconCircleCheck className="size-3.5" />,
    className: "bg-success-subtle text-success border-success/20",
  },
};

const levelBadge: Record<string, { label: string; className: string }> = {
  rendah: {
    label: "Rendah",
    className: "text-landing-cream-muted border-landing-border",
  },
  sedang: { label: "Sedang", className: "text-warning border-warning/30" },
  darurat: {
    label: "Darurat",
    className: "text-destructive border-destructive/30",
  },
};

const UserAvatar = ({
  user,
}: {
  user: {
    name?: string | null;
    username?: string | null;
    image?: string | null;
  };
}) => {
  const initial = (user.name || user.username || "?").charAt(0).toUpperCase();

  if (user.image) {
    const src = user.image.startsWith("http")
      ? user.image
      : imageUrl(user.image);
    return (
      <div className="size-11 shrink-0 overflow-hidden rounded-full border border-landing-border md:size-10">
        <Image
          src={src}
          alt=""
          width={44}
          height={44}
          className="size-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-landing-border bg-landing-bg/75 md:size-10">
      <span className="text-sm font-medium text-landing-fg">{initial}</span>
    </div>
  );
};

export const AdminTicketList = ({
  basePath = "/home/profile/customer-service/list",
}: {
  basePath?: string;
}) => {
  const { data, isLoading } = useCustomerServiceTickets();
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-4"
          >
            <div className="flex gap-3">
              <Skeleton className="size-11 shrink-0 rounded-full bg-landing-fg/10 md:size-10" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-48 bg-landing-fg/10" />
                <Skeleton className="h-3 w-32 bg-landing-fg/10" />
                <Skeleton className="h-3 w-20 bg-landing-fg/10" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  const tickets = data?.data ?? [];

  if (tickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-landing-border bg-landing-surface/65 py-16 text-center">
        <span className="mb-3 flex size-12 items-center justify-center rounded-2xl border border-landing-border bg-landing-bg/75 text-landing-lamp-glow">
          <IconMessage className="size-6" />
        </span>
        <p className="font-display text-lg font-medium text-landing-fg">
          Belum ada pesan masuk
        </p>
        <p className="mt-1 text-sm text-landing-cream-muted">
          Pesan customer service dari anggota akan muncul di sini.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tickets.map((ticket) => {
        const status = statusConfig[ticket.status] ?? statusConfig.PENDING;
        const level = levelBadge[ticket.level] ?? levelBadge.rendah;

        return (
          <button
            key={ticket.id}
            type="button"
            onClick={() => router.push(`${basePath}/${ticket.id}`)}
            className="group w-full rounded-2xl border-2 border-landing-border bg-landing-surface/75 p-4 text-left transition-colors hover:border-landing-fg/30 hover:bg-landing-surface"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              {/* Avatar + title/metadata */}
              <div className="flex min-w-0 flex-1 gap-3">
                <div className="self-start md:self-center">
                  <UserAvatar user={ticket.user} />
                </div>
                <div className="min-w-0 flex-1">
                  {/* Row 1: Title + level badge */}
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-semibold leading-snug text-landing-fg transition-colors group-hover:text-landing-lamp-glow">
                      {ticket.subject}
                    </span>
                    <span
                      className={
                        "shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider " +
                        level.className
                      }
                    >
                      {level.label}
                    </span>
                  </div>
                  {/* Row 2 mobile: sender + date */}
                  <div className="mt-1 flex items-center gap-1.5 md:hidden">
                    <span className="max-w-40 truncate text-xs text-landing-cream-muted">
                      {ticket.user.name || ticket.user.username || "Unknown"}
                    </span>
                    <span className="shrink-0 text-landing-cream-muted/60">·</span>
                    <span className="shrink-0 font-mono text-[11px] text-landing-cream-muted">
                      {new Date(ticket.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  {/* Row 2 desktop: sender + date + files */}
                  <div className="mt-0.5 hidden items-center gap-2 text-xs text-landing-cream-muted md:flex">
                    <span>
                      {ticket.user.name || ticket.user.username || "Unknown"}
                    </span>
                    <span>·</span>
                    <span className="font-mono text-[11px]">
                      {new Date(ticket.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    {ticket.files && ticket.files.length > 0 && (
                      <>
                        <span>·</span>
                        <span>{ticket.files.length} foto</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              {/* Desktop: status + chevron */}
              <div className="hidden shrink-0 items-center gap-2 md:flex">
                <div
                  className={
                    "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider " +
                    status.className
                  }
                >
                  {status.icon}
                  {status.label}
                </div>
                <IconChevronRight className="size-4 text-landing-cream-muted transition-transform group-hover:translate-x-0.5" />
              </div>
              {/* Mobile: Row 3 — attachment + status */}
              <div className="flex items-center justify-between pl-14 md:hidden">
                <div>
                  {ticket.files && ticket.files.length > 0 && (
                    <span className="font-mono text-[11px] text-landing-cream-muted">
                      {ticket.files.length} foto
                    </span>
                  )}
                </div>
                <div
                  className={
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium " +
                    status.className
                  }
                >
                  {status.icon}
                  {status.label}
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};
