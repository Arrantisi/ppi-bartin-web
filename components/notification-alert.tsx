"use client";

import { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogPopup,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/animate-ui/components/base/alert-dialog"; // Pastikan path ini sesuai projectmu
import { IconBellRinging } from "@tabler/icons-react";
import { registerPushSubscription } from "@/lib/push/client";
import { toast } from "sonner";
import { saveNotificationSubscription } from "@/server/actions/subscribe-notification";

export function NotificationAlert({
  electionEnabled = false,
}: {
  electionEnabled?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // 1. Cek apakah browser mendukung notifikasi
    if (!("Notification" in window)) return;

    // 2. Cek apakah user belum pernah memilih (status masih 'default')
    // Jika sudah 'granted' atau 'denied', jangan ganggu user lagi.
    if (Notification.permission === "default") {
      // Tambahkan sedikit delay agar tidak terlalu agresif saat web baru terbuka
      const timer = setTimeout(() => setIsOpen(true), 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAllow = async () => {
    try {
      // A. Ambil token dari browser
      const sub = await registerPushSubscription();

      if (!sub) return;

      const subJson = sub.toJSON();

      // B. Kirim ke API Route kita pake fetch
      const result = await saveNotificationSubscription({
        endpoint: subJson.endpoint!,
        keys: {
          auth: subJson.keys!.auth,
          p256dh: subJson.keys!.p256dh,
        },
      });

      if (result.success) {
        toast.success("Notifikasi telah aktif");
        setIsOpen(false);
      } else {
        toast.error("Gagal mengaktifkan notifikasi");
      }
    } catch (error) {
      console.error("Gagal:", error);
      toast.error("Gagal mengaktifkan notifikasi. Silakan coba lagi.");
    }
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogPopup className="sm:max-w-sm">
        <AlertDialogHeader className="flex flex-col items-center gap-3 text-center sm:text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl border border-landing-border bg-landing-bg/75 text-landing-lamp-glow">
            <IconBellRinging className="size-7" aria-hidden />
          </div>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-landing-cream-muted">
            Notifikasi Portal
          </span>
          <AlertDialogTitle>Aktifkan Notifikasi?</AlertDialogTitle>
          <AlertDialogDescription>
            {electionEnabled
              ? "Jangan ketinggalan info kegiatan, berita penting, dan jadwal pemilihan PPI Bartın langsung di perangkatmu."
              : "Jangan ketinggalan info kegiatan dan berita penting PPI Bartın langsung di perangkatmu."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-row gap-2.5 pt-1 sm:justify-center">
          <AlertDialogCancel
            onClick={() => setIsOpen(false)}
            className="h-10 flex-1 sm:h-10"
          >
            Nanti Saja
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleAllow}
            className="h-10 flex-1 sm:h-10"
          >
            Ya, Aktifkan
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
