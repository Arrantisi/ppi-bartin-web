"use client";

import Link from "next/link";
import {
  IconArchive,
  IconCalendar,
  IconPencil,
  IconPlus,
  IconQrcode,
  IconTrophy,
  IconUsers,
  IconX,
} from "@tabler/icons-react";

import {
  useElectionAdminBasePath,
  usePublishResults,
  useSetElectionStatus,
} from "@/hooks/use-pemilihan-ketua";
import { ConfirmStatusDialog } from "@/features/pemilihan-ketua/confirm-status-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TAdminElectionDetail } from "@/types/pemilihan-ketua";

type Props = {
  election: TAdminElectionDetail;
  editable: boolean;
  canSchedule: boolean;
  /** true bila form "Tambah calon" sedang terbuka (bukan mode edit). */
  isCreateFormOpen: boolean;
  onToggleCreateForm: () => void;
};

export function ElectionActionsCard({
  election,
  editable,
  canSchedule,
  isCreateFormOpen,
  onToggleCreateForm,
}: Props) {
  const setStatus = useSetElectionStatus();
  const publish = usePublishResults();
  const basePath = useElectionAdminBasePath();
  const electionId = election.id;
  const slug = election.slug;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Aksi</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {canSchedule && (
          <ConfirmStatusDialog
            title="Jadwalkan pemilihan ini?"
            description="Menjadwalkan memindahkan status dari Draft ke Terjadwal. Setelah ini tidak bisa kembali ke Draft, dan voting bisa dibuka sesuai jadwal. Pastikan calon dan jadwal sudah benar."
            triggerLabel="Jadwalkan pemilihan"
            triggerIcon={<IconCalendar className="size-4" />}
            confirmLabel="Ya, jadwalkan"
            isPending={setStatus.isPending}
            onConfirm={() => setStatus.mutate({ electionId, to: "SCHEDULED" })}
          />
        )}
        {election.status === "SCHEDULED" && (
          <ConfirmStatusDialog
            title="Buka voting sekarang?"
            description="Membuka voting memindahkan status ke Dibuka dan memberitahu anggota. Setelah ini tidak bisa kembali ke Terjadwal; untuk mengakhiri harus menutup voting. Pastikan calon, jadwal, dan daftar pemilih sudah benar."
            triggerLabel="Buka voting"
            confirmLabel="Ya, buka voting"
            isPending={setStatus.isPending}
            onConfirm={() => setStatus.mutate({ electionId, to: "OPEN" })}
          />
        )}
        {election.status === "OPEN" && (
          <ConfirmStatusDialog
            title="Tutup voting sekarang?"
            description="Menutup voting memindahkan status ke Ditutup dan menghentikan semua pemilih. Setelah ini tidak bisa membuka voting kembali; untuk hasil harus mempublikasikan hasil. Pastikan semua suara sudah masuk."
            triggerLabel="Tutup voting"
            triggerVariant="secondary"
            confirmLabel="Ya, tutup voting"
            isPending={setStatus.isPending}
            onConfirm={() => setStatus.mutate({ electionId, to: "CLOSED" })}
          />
        )}
        {election.status === "CLOSED" && (
          <ConfirmStatusDialog
            title="Publikasikan hasil pemilihan?"
            description="Memublikasikan hasil memindahkan status pemilihan ke Dipublikasikan dan mengirim notifikasi ke semua anggota. Status tidak bisa dikembalikan ke Ditutup. Pastikan rekapitulasi sudah benar."
            triggerLabel="Publikasikan hasil"
            confirmLabel="Ya, publikasikan"
            isPending={publish.isPending}
            onConfirm={() => publish.mutate(electionId)}
          />
        )}
        {election.status === "PUBLISHED" && (
          <ConfirmStatusDialog
            title="Arsipkan pemilihan ini?"
            description="Mengarsipkan memindahkan status pemilihan ke Arsip. Pemilihan tidak bisa dibuka kembali atau dikembalikan ke status sebelumnya, dan anggota tidak bisa memilih lagi. Hasil tetap bisa dilihat. Lanjutkan?"
            triggerLabel="Arsipkan"
            triggerIcon={<IconArchive className="size-4" />}
            confirmLabel="Ya, arsipkan"
            isPending={setStatus.isPending}
            onConfirm={() => setStatus.mutate({ electionId, to: "ARCHIVED" })}
          />
        )}
        <Link
          href={`${basePath}/${slug}/hasil`}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <IconTrophy className="size-4" />
          Lihat hasil
        </Link>
        <Link
          href={`${basePath}/${slug}/pemilih`}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <IconUsers className="size-4" />
          Kelola pemilih
        </Link>
        <Link
          href={`${basePath}/${slug}/qr`}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <IconQrcode className="size-4" />
          Tampilkan QR Pemilu
        </Link>
        {editable && (
          <Link
            href={`${basePath}/${slug}/edit`}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <IconPencil className="size-4" />
            Edit pemilihan
          </Link>
        )}
        {editable && (
          <Button size="sm" variant="outline" onClick={onToggleCreateForm}>
            {isCreateFormOpen ? (
              <>
                <IconX className="size-4" /> Tutup form calon
              </>
            ) : (
              <>
                <IconPlus className="size-4" /> Tambah calon
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
