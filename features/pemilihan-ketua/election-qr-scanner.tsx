"use client";

import jsQR from "jsqr";
import { useEffect, useRef, useState } from "react";
import {
  IconAlertTriangle,
  IconCamera,
  IconRefresh,
} from "@tabler/icons-react";

import { editorialTheme } from "@/features/pemilihan-ketua/editorial-theme";
import { cn } from "@/lib/utils";
import { isElectionQrFormatValidForElection } from "@/utils/election-qr";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type TBarcodeDetectorLike = {
  detect: (
    source: HTMLVideoElement,
  ) => Promise<Array<{ rawValue?: string }>>;
};

type TBarcodeDetectorCtor = new (options: {
  formats: string[];
}) => TBarcodeDetectorLike;

type TElectionQrScannerProps = {
  open: boolean;
  electionId: string;
  onClose: () => void;
  onScanned: (token: string) => void;
};

const MAX_SCAN_WIDTH = 480;
const SCAN_INTERVAL_MS = 70;

export default function ElectionQrScanner({
  open,
  electionId,
  onClose,
  onScanned,
}: TElectionQrScannerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handledRef = useRef(false);
  const onScannedRef = useRef(onScanned);
  useEffect(() => {
    onScannedRef.current = onScanned;
  }, [onScanned]);

  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scanHint, setScanHint] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    if (!open) {
      handledRef.current = false;
      return;
    }

    let cancelled = false;
    let stream: MediaStream | null = null;
    let rafId: number | null = null;
    let lastScanAt = 0;

    const stopStream = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (stream) {
        for (const track of stream.getTracks()) track.stop();
        stream = null;
      }
      const video = videoRef.current;
      if (video) {
        video.srcObject = null;
      }
    };

    const handleRawValue = (raw: string) => {
      if (handledRef.current || cancelled) return;
      if (isElectionQrFormatValidForElection(raw, electionId)) {
        handledRef.current = true;
        stopStream();
        try {
          navigator.vibrate?.(60);
        } catch {
          // Ignore vibration errors on unsupported browsers.
        }
        onScannedRef.current(raw.trim());
      } else {
        setScanHint(
          "QR ini bukan QR pemilihan yang sedang dibuka. Arahkan ke layar QR KPU.",
        );
      }
    };

    const start = async () => {
      handledRef.current = false;
      setCameraReady(false);
      setCameraError(null);
      setScanHint(null);

      if (
        typeof navigator === "undefined" ||
        !navigator.mediaDevices?.getUserMedia
      ) {
        setCameraError(
          "Browser ini tidak mendukung akses kamera atau halaman belum dibuka lewat HTTPS.",
        );
        return;
      }

      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
      } catch (err: unknown) {
        if (cancelled) return;
        const name =
          err && typeof err === "object" && "name" in err
            ? String((err as { name: string }).name)
            : "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
          setCameraError(
            "Izin kamera ditolak. Izinkan akses kamera di pengaturan browser lalu coba lagi.",
          );
        } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
          setCameraError("Kamera tidak ditemukan pada perangkat ini.");
        } else {
          setCameraError(
            "Gagal membuka kamera. Pastikan kamera tidak sedang dipakai aplikasi lain.",
          );
        }
        return;
      }

      if (cancelled) {
        stopStream();
        return;
      }

      const video = videoRef.current;
      if (!video) {
        stopStream();
        return;
      }

      video.srcObject = stream;
      try {
        await video.play();
      } catch {
        // Autoplay fallback; video will play on user gesture.
      }
      if (cancelled) {
        stopStream();
        return;
      }
      setCameraReady(true);

      // Pakai native BarcodeDetector jika didukung (Android Chrome/Edge/macOS Chrome),
      // dan fallback ke jsQR untuk iOS Safari / Firefox.
      let nativeDetector: TBarcodeDetectorLike | null = null;
      const DetectorCtor = (
        window as unknown as { BarcodeDetector?: TBarcodeDetectorCtor }
      ).BarcodeDetector;
      if (DetectorCtor) {
        try {
          nativeDetector = new DetectorCtor({ formats: ["qr_code"] });
        } catch {
          nativeDetector = null;
        }
      }

      const loop = async (timestamp: number) => {
        if (cancelled || handledRef.current) return;

        if (
          timestamp - lastScanAt >= SCAN_INTERVAL_MS &&
          video.readyState >= video.HAVE_ENOUGH_DATA &&
          video.videoWidth > 0 &&
          video.videoHeight > 0
        ) {
          lastScanAt = timestamp;

          if (nativeDetector) {
            try {
              const detected = await nativeDetector.detect(video);
              const raw = detected[0]?.rawValue;
              if (raw) {
                handleRawValue(raw);
                if (handledRef.current) return;
              }
            } catch {
              // Jatuh ke jsQR bila native detector gagal pada frame tertentu.
              nativeDetector = null;
            }
          }

          if (!nativeDetector) {
            const canvas = canvasRef.current;
            if (canvas) {
              const scale = Math.min(1, MAX_SCAN_WIDTH / video.videoWidth);
              const w = Math.floor(video.videoWidth * scale);
              const h = Math.floor(video.videoHeight * scale);
              if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
              }
              const ctx = canvas.getContext("2d", {
                willReadFrequently: true,
              });
              if (ctx) {
                ctx.drawImage(video, 0, 0, w, h);
                const imgData = ctx.getImageData(0, 0, w, h);
                const code = jsQR(imgData.data, w, h, {
                  inversionAttempts: "dontInvert",
                });
                if (code?.data) {
                  handleRawValue(code.data);
                  if (handledRef.current) return;
                }
              }
            }
          }
        }

        rafId = window.requestAnimationFrame(loop);
      };

      rafId = window.requestAnimationFrame(loop);
    };

    void start();

    return () => {
      cancelled = true;
      stopStream();
    };
  }, [open, electionId, retryTick]);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <DialogContent className={cn(editorialTheme, "rounded-none border-[3px] border-ink sm:max-w-md")}>
        <DialogHeader>
          <DialogTitle>Scan QR</DialogTitle>
          <DialogDescription>
            Arahkan kamera ke QR di layar panitia.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          {cameraError ? (
            <div className="space-y-3 border-[3px] border-red-main p-5 text-center">
              <IconAlertTriangle className="mx-auto size-9 text-red-main" aria-hidden />
              <p className="text-base">{cameraError}</p>
              <Button
                className="h-12 px-5 text-base font-bold sm:h-12"
                onClick={() => setRetryTick((t) => t + 1)}
              >
                <IconRefresh className="size-4" aria-hidden />
                Coba buka kamera lagi
              </Button>
            </div>
          ) : (
            <div className="relative aspect-square w-full overflow-hidden border-[3px] border-ink bg-ink">
              <video
                ref={videoRef}
                className="size-full object-cover"
                playsInline
                muted
                autoPlay
              />
              <canvas ref={canvasRef} className="hidden" aria-hidden />

              {/* Bingkai panduan tengah */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="size-3/5 fill-none stroke-paper stroke-[4]" aria-hidden>
                  <path d="M3 24V3H24M76 3H97V24M97 76V97H76M24 97H3V76" />
                </svg>
              </div>

              {!cameraReady && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/70 text-paper">
                  <IconCamera className="size-6 animate-pulse" aria-hidden />
                  <p className="text-base">Membuka kamera...</p>
                </div>
              )}
            </div>
          )}

          {scanHint && (
            <div className="flex items-start gap-2 text-base font-bold text-red-main">
              <IconAlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden />
              <span>{scanHint}</span>
            </div>
          )}

          <Button variant="outline" className="h-12 w-full text-base font-bold sm:h-12" onClick={onClose}>
            Tutup
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
