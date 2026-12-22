"use client";

import {
  IconArchive,
  IconCalendar,
  IconLock,
  IconPlayerPlay,
  IconTrophy,
} from "@tabler/icons-react";
import type { ReactNode } from "react";

import { ConfirmStatusDialog } from "@/features/pemilihan-ketua/confirm-status-dialog";
import {
  usePublishResults,
  useSetElectionStatus,
} from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import { statusTransitionCopy } from "@/utils/pemilihan-ketua";

const TRIGGER_ICON: Record<string, ReactNode> = {
  SCHEDULED: <IconCalendar className="size-4" aria-hidden />,
  OPEN: <IconPlayerPlay className="size-4" aria-hidden />,
  CLOSED: <IconLock className="size-4" aria-hidden />,
  PUBLISHED: <IconTrophy className="size-4" aria-hidden />,
  ARCHIVED: <IconArchive className="size-4" aria-hidden />,
};

/**
 * Tombol aksi status berikutnya + konfirmasi + ringkasan dampak.
 * CLOSED → PUBLISHED memakai `publishResults` agar notifikasi ikut terkirim;
 * transisi lain memakai `setElectionStatus`. Validasi transisi tetap di server.
 */
export function ElectionStatusAction({
  electionId,
  status,
  allowArchive = true,
  fullWidth = false,
  showHint = true,
  className,
}: {
  electionId: string;
  status: string;
  allowArchive?: boolean;
  fullWidth?: boolean;
  showHint?: boolean;
  className?: string;
}) {
  const setStatus = useSetElectionStatus();
  const publish = usePublishResults();
  const copy = statusTransitionCopy[status];

  if (!copy) return null;
  if (copy.to === "ARCHIVED" && !allowArchive) return null;

  const isPublish = copy.to === "PUBLISHED";
  const isPending = isPublish ? publish.isPending : setStatus.isPending;

  const isSecondary = copy.to === "ARCHIVED" || copy.to === "CLOSED";

  return (
    <div
      className={cn(
        "flex flex-col gap-1.5",
        fullWidth ? "w-full *:w-full" : "w-full sm:w-auto",
        className,
      )}
    >
      <ConfirmStatusDialog
        title={copy.title}
        description={copy.description}
        triggerLabel={copy.triggerLabel}
        triggerIcon={TRIGGER_ICON[copy.to]}
        triggerVariant={isSecondary ? "outline" : "default"}
        triggerClassName={cn(
          "h-9 justify-center rounded-full sm:h-9",
          fullWidth ? "w-full" : "w-full sm:w-auto",
          isSecondary
            ? "border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25"
            : "border-landing-burgundy bg-landing-burgundy text-landing-cream hover:bg-landing-burgundy-hover",
        )}
        confirmLabel={copy.confirmLabel}
        isPending={isPending}
        onConfirm={() =>
          isPublish
            ? publish.mutate(electionId)
            : setStatus.mutate({ electionId, to: copy.to })
        }
      />
      {showHint && (
        <p
          className={cn(
            "text-xs text-landing-cream-muted",
            fullWidth ? "text-center" : "text-center sm:text-left",
          )}
        >
          {copy.hint}
        </p>
      )}
    </div>
  );
}
