"use client";

import { useState } from "react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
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

type TVariant = "default" | "destructive" | "outline" | "secondary" | "ghost";

/**
 * Konfirmasi aksi penting yang tidak bisa dibatalkan. Menghindari
 * klik tidak sengaja memakai AlertDialog shadcn (bukan window.confirm).
 */
export function ConfirmStatusDialog({
  title,
  description,
  triggerLabel,
  confirmLabel = "Ya, lanjutkan",
  cancelLabel = "Batal",
  triggerVariant = "outline",
  triggerSize = "sm",
  triggerClassName,
  triggerIcon,
  disabled = false,
  isPending = false,
  onConfirm,
}: {
  title: string;
  description: ReactNode;
  triggerLabel: string;
  confirmLabel?: string;
  cancelLabel?: string;
  triggerVariant?: TVariant;
  triggerSize?: "sm" | "default";
  triggerClassName?: string;
  triggerIcon?: ReactNode;
  disabled?: boolean;
  isPending?: boolean;
  onConfirm: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <AlertDialog open={open} onOpenChange={(next) => setOpen(next)}>
      <AlertDialogTrigger
        render={
          <Button
            size={triggerSize}
            variant={triggerVariant}
            className={triggerClassName}
            disabled={disabled || isPending}
          />
        }
      >
        {triggerIcon}
        {isPending ? "Memproses..." : triggerLabel}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>{cancelLabel}</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            disabled={isPending}
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
