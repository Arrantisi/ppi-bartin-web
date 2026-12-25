"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  IconExternalLink,
  IconX,
  IconZoomIn,
  IconZoomOut,
} from "@tabler/icons-react";

import { cn } from "@/lib/utils";

interface ImageLightboxProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Lightbox frameless untuk menampilkan foto pada rasio aspek asli secara penuh.
 * Mendukung tutup via klik area kosong / tombol Esc, zoom 1x <-> 1.75x, serta
 * tautan untuk membuka berkas gambar asli di tab baru.
 */
export function ImageLightbox({
  open,
  onOpenChange,
  src,
  alt,
  caption,
}: ImageLightboxProps) {
  const reduced = Boolean(useReducedMotion());
  const [isZoomed, setIsZoomed] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setIsZoomed(false);
    }
    onOpenChange(nextOpen);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      <AnimatePresence>
        {open && (
          <DialogPrimitive.Portal keepMounted>
            <DialogPrimitive.Backdrop
              render={
                <motion.div
                  key="lightbox-backdrop"
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="fixed inset-0 z-50 bg-landing-stage-bg/92 backdrop-blur-md"
                />
              }
            />

            <DialogPrimitive.Popup
              render={
                <motion.div
                  key="lightbox-popup"
                  initial={
                    reduced ? false : { opacity: 0, scale: 0.96 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    reduced ? undefined : { opacity: 0, scale: 0.97 }
                  }
                  transition={{
                    duration: 0.22,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="fixed inset-0 z-50 flex flex-col outline-none"
                />
              }
            >
              <DialogPrimitive.Title className="sr-only">
                Pratinjau gambar penuh: {alt}
              </DialogPrimitive.Title>

              {/* Top floating bar */}
              <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
                <p className="min-w-0 truncate text-xs font-medium text-landing-cream/85 sm:text-sm">
                  {caption || alt}
                </p>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsZoomed((prev) => !prev)}
                    aria-label={isZoomed ? "Perkecil gambar" : "Perbesar gambar"}
                    aria-pressed={isZoomed}
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-landing-cream/15 bg-landing-stage-surface/85 text-landing-cream transition-colors hover:border-landing-cream/35 hover:bg-landing-stage-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-bright"
                  >
                    {isZoomed ? (
                      <IconZoomOut className="size-4" aria-hidden />
                    ) : (
                      <IconZoomIn className="size-4" aria-hidden />
                    )}
                  </button>

                  <a
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buka gambar asli di tab baru"
                    className="flex size-9 items-center justify-center rounded-full border border-landing-cream/15 bg-landing-stage-surface/85 text-landing-cream transition-colors hover:border-landing-cream/35 hover:bg-landing-stage-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-bright"
                  >
                    <IconExternalLink className="size-4" aria-hidden />
                  </a>

                  <DialogPrimitive.Close
                    aria-label="Tutup pratinjau gambar"
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-landing-cream/15 bg-landing-stage-surface/85 text-landing-cream transition-colors hover:border-landing-cream/35 hover:bg-landing-stage-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-bright"
                  >
                    <IconX className="size-4" aria-hidden />
                  </DialogPrimitive.Close>
                </div>
              </div>

              {/* Center stage: klik area kosong untuk menutup */}
              <div
                onClick={() => handleOpenChange(false)}
                className={cn(
                  "flex min-h-0 flex-1 items-center justify-center p-4 sm:p-8",
                  isZoomed ? "overflow-auto" : "overflow-hidden",
                )}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomed((prev) => !prev);
                  }}
                  aria-label={
                    isZoomed
                      ? "Kembalikan ukuran gambar"
                      : "Perbesar detail gambar"
                  }
                  className={cn(
                    "relative block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-bright",
                    isZoomed ? "cursor-zoom-out" : "cursor-zoom-in",
                  )}
                >
                  <Image
                    src={src}
                    alt={alt}
                    width={1920}
                    height={1920}
                    sizes="96vw"
                    priority
                    className={cn(
                      "rounded-xl object-contain transition-transform duration-300 ease-out motion-reduce:transition-none",
                      isZoomed
                        ? "h-auto max-h-none w-auto max-w-[165vw] sm:max-w-[135vw]"
                        : "h-auto max-h-[82svh] w-auto max-w-[94vw] sm:max-w-[90vw]",
                    )}
                  />
                </button>
              </div>

              {/* Subtle bottom hint */}
              <div className="shrink-0 px-4 pb-4 text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-landing-cream/55">
                  Ketuk foto untuk {isZoomed ? "perkecil" : "zoom"} · Esc atau
                  ketuk area gelap untuk tutup
                </p>
              </div>
            </DialogPrimitive.Popup>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
