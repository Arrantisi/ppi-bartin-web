"use client";

import { useState } from "react";
import {
  IconArchive,
  IconCalendar,
  IconLock,
  IconPlayerPlay,
  IconPower,
  IconTrophy,
} from "@tabler/icons-react";
import type { ReactNode } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

function getDefaultCloseAtInput() {
  const next = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${next.getFullYear()}-${pad(next.getMonth() + 1)}-${pad(next.getDate())}T${pad(next.getHours())}:${pad(next.getMinutes())}`;
}

function ReopenVotingDialog({
  isPending,
  fullWidth,
  onConfirm,
}: {
  isPending: boolean;
  fullWidth: boolean;
  onConfirm: (closeAtIso: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [closeAtValue, setCloseAtValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) {
      setCloseAtValue(getDefaultCloseAtInput());
      setError(null);
    }
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!closeAtValue) {
      setError("Pilih tanggal dan jam batas tutup voting.");
      return;
    }
    const parsed = new Date(closeAtValue);
    if (Number.isNaN(parsed.getTime()) || parsed <= new Date()) {
      setError("Batas tutup voting harus setelah waktu sekarang.");
      return;
    }
    setError(null);
    onConfirm(parsed.toISOString());
    setOpen(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger
        render={
          <Button
            size="default"
            variant="default"
            disabled={isPending}
            className={cn(
              "h-12 justify-center gap-2 rounded-full border-landing-burgundy bg-landing-burgundy text-base font-medium text-landing-cream hover:bg-landing-burgundy-hover",
              fullWidth ? "w-full" : "w-full sm:w-auto",
            )}
          />
        }
      >
        <IconPower className="size-5" aria-hidden />
        {isPending ? "Memproses..." : "Nyalakan Voting (ON)"}
      </AlertDialogTrigger>
      <AlertDialogContent className="rounded-2xl border-landing-border bg-landing-surface text-landing-fg">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-display text-lg font-medium text-landing-fg">
            Nyalakan voting kembali?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-landing-cream-muted">
            Voting akan kembali dibuka sekarang. Tentukan batas tanggal dan jam
            sampai kapan voting berlangsung.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="space-y-2 py-2">
          <Label htmlFor="reopen-close-at" className="text-sm text-landing-fg">
            Voting dibuka sampai
          </Label>
          <Input
            id="reopen-close-at"
            type="datetime-local"
            value={closeAtValue}
            onChange={(e) => {
              setCloseAtValue(e.target.value);
              if (error) setError(null);
            }}
            className="border-landing-border bg-landing-bg/70 text-landing-fg"
          />
          {error && <p className="text-xs text-danger">{error}</p>}
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
            className="rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25"
          >
            Batal
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleSubmit}
            disabled={isPending}
            className="rounded-full border-landing-burgundy bg-landing-burgundy text-landing-cream hover:bg-landing-burgundy-hover"
          >
            Nyalakan Voting
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/**
 * Tombol aksi status berikutnya + konfirmasi + ringkasan dampak.
 * - OPEN → tombol besar Matikan Voting (OFF) untuk menutup voting.
 * - CLOSED → tombol besar Nyalakan Voting (ON) dengan dialog batas waktu baru,
 *   plus tombol Publikasikan hasil.
 * Validasi transisi tetap di server.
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

  const isOpen = status === "OPEN";
  const canReopen =
    status === "CLOSED" || status === "PUBLISHED" || status === "ARCHIVED";

  const showTransition = !!copy && !(copy.to === "ARCHIVED" && !allowArchive);
  if (!showTransition && !canReopen) return null;

  const isPublish = copy?.to === "PUBLISHED";
  const isPending = isPublish ? publish.isPending : setStatus.isPending;

  const isSecondary = copy?.to === "ARCHIVED" || copy?.to === "CLOSED";

  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        fullWidth ? "w-full *:w-full" : "w-full sm:w-auto",
        className,
      )}
    >
      {canReopen && (
        <ReopenVotingDialog
          isPending={setStatus.isPending}
          fullWidth={fullWidth}
          onConfirm={(closeAtIso) =>
            setStatus.mutate({
              electionId,
              to: "OPEN",
              closeAt: closeAtIso,
            })
          }
        />
      )}

      {showTransition && copy && (
        <ConfirmStatusDialog
          title={copy.title}
          description={copy.description}
          triggerLabel={isOpen ? "Matikan Voting (OFF)" : copy.triggerLabel}
          triggerIcon={
            isOpen ? (
              <IconPower className="size-5" aria-hidden />
            ) : (
              TRIGGER_ICON[copy.to]
            )
          }
          triggerVariant={isSecondary || canReopen ? "outline" : "default"}
          triggerSize={isOpen ? "default" : "sm"}
          triggerClassName={cn(
            isOpen
              ? "h-12 justify-center gap-2 rounded-full text-base font-medium"
              : "h-9 justify-center rounded-full sm:h-9",
            fullWidth ? "w-full" : "w-full sm:w-auto",
            isSecondary || canReopen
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
      )}
      {showHint && (
        <p
          className={cn(
            "text-xs text-landing-cream-muted",
            fullWidth ? "text-center" : "text-center sm:text-left",
          )}
        >
          {canReopen
            ? showTransition
              ? "Nyalakan kembali voting dengan batas tanggal baru, atau lanjutkan ke tahap berikutnya."
              : "Nyalakan kembali voting dengan memilih batas tanggal tutup yang baru."
            : copy?.hint}
        </p>
      )}
    </div>
  );
}
