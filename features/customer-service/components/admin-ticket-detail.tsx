"use client";

import { useTicketById, useUpdateTicketStatus, useDeleteTicket } from "@/hooks/use-customer-service";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import Image from "next/image";
import {
  IconArrowNarrowLeft,
  IconAlertCircle,
  IconCircleCheck,
  IconEye,
  IconTag,
  IconChartDots3,
  IconUser,
  IconCalendar,
  IconMessage,
  IconPhoto,
  IconCheck,
  IconTrash,
} from "@tabler/icons-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogPopup,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/animate-ui/components/base/alert-dialog";

const statusMeta: Record<string, { label: string; icon: React.ReactNode }> = {
  PENDING: { label: "Pending", icon: <IconAlertCircle className="size-4" /> },
  READ: { label: "Dibaca", icon: <IconEye className="size-4" /> },
  RESOLVED: { label: "Selesai", icon: <IconCircleCheck className="size-4" /> },
};

const levelLabel: Record<string, string> = {
  rendah: "Rendah",
  sedang: "Sedang",
  darurat: "Darurat",
};

const catagoryLabel: Record<string, string> = {
  dokumen: "Ikamet & Legalitas",
  akademik: "Masalah Kampus/TÖMER",
  akomodasi: "Masalah Asrama/Ev",
  teknis: "Error Web/Aplikasi",
  finansial: "Dana & Beasiswa",
  saran: "Kritik & Saran",
};

export const AdminTicketDetail = ({
  ticketId,
  basePath = "/home/profile/customer-service/list",
}: {
  ticketId: string;
  basePath?: string;
}) => {
  const { data, isLoading } = useTicketById(ticketId);
  const updateStatus = useUpdateTicketStatus();
  const { mutateAsync: removeTicket, isPending: isDeleting } = useDeleteTicket();
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner />
      </div>
    );
  }

  if (!data || !data.success) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-landing-border bg-landing-surface/65 py-16 text-center">
        <span className="mb-3 flex size-12 items-center justify-center rounded-2xl border border-landing-border bg-landing-bg/75 text-landing-lamp-glow">
          <IconMessage className="size-6" />
        </span>
        <p className="font-display text-lg font-medium text-landing-fg">
          Tiket tidak ditemukan
        </p>
        <Button
          variant="outline"
          onClick={() => router.push(basePath)}
          className="mt-4 rounded-full border-landing-border bg-landing-bg/70 text-landing-fg"
        >
          Kembali
        </Button>
      </div>
    );
  }

  const ticket = data.data!;
  const status = statusMeta[ticket.status] ?? statusMeta.PENDING;

  const handleStatusUpdate = async (newStatus: string) => {
    const res = await updateStatus.mutateAsync({ id: ticket.id, status: newStatus });
    if (res.success) {
      toast.success(res.message);
    } else {
      toast.error(res.error);
    }
  };

  const handleDeleteTicket = async () => {
    const res = await removeTicket(ticket.id);
    if (res.success) {
      toast.success(res.message);
      router.push(basePath);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => router.push(basePath)}
        className="group mb-6 inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/75 px-3.5 py-1.5 text-xs font-medium text-landing-fg transition-colors hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-lamp-glow"
      >
        <IconArrowNarrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
        Kembali
      </button>

      <div className="overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/75">
        <div className="border-b border-landing-border p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="mb-2.5 font-display text-2xl font-normal leading-snug tracking-[-0.02em] text-landing-fg">
                {ticket.subject}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={
                    "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider " +
                    (ticket.status === "RESOLVED"
                      ? "bg-success-subtle text-success border-success/20"
                      : ticket.status === "READ"
                        ? "bg-info-subtle text-info border-info/20"
                        : "bg-warning-subtle text-warning border-warning/20")
                  }
                >
                  {status.icon}
                  {status.label}
                </span>
                <span
                  className={
                    "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider " +
                    (ticket.level === "darurat"
                      ? "text-destructive border-destructive/30"
                      : ticket.level === "sedang"
                        ? "text-warning border-warning/30"
                        : "text-landing-cream-muted border-landing-border")
                  }
                >
                  {levelLabel[ticket.level] ?? ticket.level}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75">
                <IconTag className="size-4 text-landing-lamp-glow" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-landing-cream-muted">
                  Kategori
                </p>
                <p className="text-sm font-medium text-landing-fg">
                  {catagoryLabel[ticket.catagory] ?? ticket.catagory}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75">
                <IconChartDots3 className="size-4 text-landing-lamp-glow" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-landing-cream-muted">
                  Level
                </p>
                <p className="text-sm font-medium text-landing-fg">
                  {levelLabel[ticket.level] ?? ticket.level}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75">
                <IconUser className="size-4 text-landing-lamp-glow" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-landing-cream-muted">
                  Pengirim
                </p>
                <p className="break-words text-sm font-medium text-landing-fg">
                  {ticket.user.name || ticket.user.username || "Unknown"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75">
                <IconCalendar className="size-4 text-landing-lamp-glow" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-landing-cream-muted">
                  Tanggal
                </p>
                <p className="font-mono text-xs text-landing-fg">
                  {new Date(ticket.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
            {(ticket.status === "READ" || ticket.status === "RESOLVED") &&
              ticket.readBy && (
                <div className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75">
                    <IconEye className="size-4 text-landing-lamp-glow" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-landing-cream-muted">
                      Dibaca oleh
                    </p>
                    <p className="break-words text-sm font-medium text-landing-fg">
                      {ticket.readBy.name || "Admin"}
                      <span className="ml-1 font-mono text-[11px] text-landing-cream-muted">
                        ({ticket.readBy.role})
                      </span>
                    </p>
                  </div>
                </div>
              )}
            {ticket.status === "RESOLVED" && ticket.resolvedBy && (
              <div className="flex items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75">
                  <IconCircleCheck className="size-4 text-success" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-landing-cream-muted">
                    Diselesaikan oleh
                  </p>
                  <p className="break-words text-sm font-medium text-landing-fg">
                    {ticket.resolvedBy.name || "Admin"}
                    <span className="ml-1 font-mono text-[11px] text-landing-cream-muted">
                      ({ticket.resolvedBy.role})
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-landing-border pt-4">
            <p className="mb-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-landing-cream-muted">
              Pesan
            </p>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-landing-fg-soft">
              {ticket.message}
            </p>
          </div>

          {ticket.files && ticket.files.length > 0 && (
            <div className="border-t border-landing-border pt-4">
              <div className="mb-3 flex items-center gap-2">
                <IconPhoto className="size-4 text-landing-lamp-glow" />
                <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-landing-cream-muted">
                  Lampiran ({ticket.files.length} foto)
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {ticket.files.map((file) => (
                  <a
                    key={file.id}
                    href={file.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative aspect-square overflow-hidden rounded-xl border border-landing-border bg-landing-bg"
                  >
                    <Image
                      src={file.fileUrl}
                      alt={file.name ?? ""}
                      fill
                      sizes="(max-width: 640px) 33vw, 25vw"
                      className="object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {ticket.status === "PENDING" && (
          <Button
            variant="outline"
            onClick={() => handleStatusUpdate("READ")}
            disabled={updateStatus.isPending}
            className="rounded-full border-landing-border bg-landing-surface/75 text-landing-fg hover:border-landing-fg/25 hover:bg-landing-surface"
          >
            {updateStatus.isPending ? <Spinner /> : <IconEye className="size-4" />}
            Tandai Dibaca
          </Button>
        )}
        {ticket.status !== "RESOLVED" && (
          <Button
            onClick={() => handleStatusUpdate("RESOLVED")}
            disabled={updateStatus.isPending}
            className="rounded-full border-landing-burgundy bg-landing-burgundy text-landing-cream hover:bg-landing-burgundy-hover"
          >
            {updateStatus.isPending ? (
              <Spinner />
            ) : (
              <IconCircleCheck className="size-4" />
            )}
            Tandai Selesai
          </Button>
        )}
        {ticket.status === "RESOLVED" && (
          <div className="flex items-center gap-2 text-sm text-success">
            <IconCheck className="size-5" />
            <span>Pesan ini telah diselesaikan</span>
          </div>
        )}
      </div>

      <div className="mt-8 border-t border-landing-border pt-6">
        <AlertDialog>
          <AlertDialogTrigger
            className="inline-flex items-center justify-center gap-2 rounded-full bg-destructive px-4 py-2 text-xs font-medium text-destructive-foreground hover:bg-destructive/90 disabled:pointer-events-none disabled:opacity-50"
            disabled={isDeleting}
          >
            {isDeleting ? <Spinner /> : <IconTrash className="size-4" />}
            Hapus Tiket
          </AlertDialogTrigger>
          <AlertDialogPopup>
            <AlertDialogHeader>
              <AlertDialogTitle>Hapus tiket ini?</AlertDialogTitle>
              <AlertDialogDescription>
                Semua file terkait akan ikut dihapus. Tindakan ini tidak bisa
                dibatalkan.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Batal</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteTicket}
                disabled={isDeleting}
              >
                {isDeleting ? "Menghapus..." : "Hapus"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogPopup>
        </AlertDialog>
      </div>
    </div>
  );
};
