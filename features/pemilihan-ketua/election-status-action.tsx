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

  return (
    <div className={cn("flex flex-col gap-1.5", fullWidth && "*:w-full", className)}>
      <ConfirmStatusDialog
        title={copy.title}
        description={copy.description}
        triggerLabel={copy.triggerLabel}
        triggerIcon={TRIGGER_ICON[copy.to]}
        triggerVariant={copy.to === "ARCHIVED" || copy.to === "CLOSED" ? "outline" : "default"}
        confirmLabel={copy.confirmLabel}
        isPending={isPending}
        onConfirm={() =>
          isPublish
            ? publish.mutate(electionId)
            : setStatus.mutate({ electionId, to: copy.to })
        }
      />
      {showHint && (
        <p className="text-xs text-text-secondary">{copy.hint}</p>
      )}
    </div>
  );
}
