"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, VariantProps } from "class-variance-authority";
import { Avatar as AvatarPrimitive } from "radix-ui";

const avatarStatusVariants = cva(
  "flex items-center rounded-full size-2 border-2 border-background",
  {
    variants: {
      variant: {
        online: "bg-success",
        offline: "bg-text-disabled",
        busy: "bg-warning",
        away: "bg-accent",
      },
    },
    defaultVariants: {
      variant: "online",
    },
  },
);

function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn("relative flex size-10 shrink-0 rounded-full", className)}
      {...props}
    />
  );
}

function AvatarImage({
  className,
  src,
  referrerPolicy = "no-referrer",
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  // src kosong membuat browser meng-download ulang halaman. Tanpa gambar,
  // elemen tidak dirender sama sekali agar AvatarFallback yang tampil.
  if (!src || (typeof src === "string" && src.trim().length === 0)) {
    return null;
  }

  return (
    <div className={cn("relative overflow-hidden rounded-full", className)}>
      <AvatarPrimitive.Image
        data-slot="avatar-image"
        className={cn("aspect-square h-full w-full object-cover")}
        src={src}
        referrerPolicy={referrerPolicy}
        {...props}
      />
    </div>
  );
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex h-full w-full items-center justify-center rounded-full border border-border bg-surface-hover text-text-primary text-xs",
        className,
      )}
      {...props}
    />
  );
}

function AvatarIndicator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="avatar-indicator"
      className={cn(
        "absolute flex size-6 items-center justify-center border border-border bg-surface text-text-primary",
        className,
      )}
      {...props}
    />
  );
}

function AvatarStatus({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof avatarStatusVariants>) {
  return (
    <div
      data-slot="avatar-status"
      className={cn(avatarStatusVariants({ variant }), className)}
      {...props}
    />
  );
}

export {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarIndicator,
  AvatarStatus,
  avatarStatusVariants,
};
