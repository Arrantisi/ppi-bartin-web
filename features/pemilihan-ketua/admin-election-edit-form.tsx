"use client";

import { AdminElectionSkeleton } from "@/components/skeletons/admin-election-skeleton";
import Link from "next/link";
import { useParams } from "next/navigation";

import { useElectionBySlug, useElectionAdminBasePath } from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { AdminElectionForm } from "@/features/pemilihan-ketua/admin-election-form";
import { buttonVariants } from "@/components/ui/button";
import { ContentFormShell } from "@/components/layout/content-form-shell";
import { IconArrowLeft } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

const AdminElectionEditForm = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const basePath = useElectionAdminBasePath();
  const { data: election, isLoading } = useElectionBySlug(slug);

  if (isLoading) {
    return (
      <AdminManagementShell title="Edit pemilihan" description="Memuat data pemilihan...">
        <AdminElectionSkeleton label="Form edit pemilihan" variant="form" />
      </AdminManagementShell>
    );
  }

  if (!election) {
    return (
      <AdminManagementShell
        title="Edit pemilihan"
        description="Pemilihan tidak ditemukan."
      >
        <Link
          href={basePath}
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "rounded-full border-landing-border bg-landing-surface/75 text-landing-fg hover:border-landing-fg/25",
          )}
        >
          <IconArrowLeft className="size-4" aria-hidden />
          Kembali ke daftar pemilihan
        </Link>
      </AdminManagementShell>
    );
  }

  return (
    <div className="mr-4">
      <ContentFormShell
        eyebrow="pemilihan ketua"
        title="Edit pemilihan"
        description={`Perbarui informasi, aturan, dan jadwal untuk "${election.title}". Perubahan status pemilihan dilakukan di halaman detail.`}
        backHref={`${basePath}/${election.slug}`}
        tips={[
          "Perubahan jadwal akan berlaku untuk pemilih; pastikan waktu buka tetap sebelum waktu tutup.",
          "Cakupan pemilih kustom dikelola terpisah di halaman Pemilih.",
          "Perubahan aturan menang/quorum tidak mengubah suara yang sudah masuk.",
        ]}
      >
        <AdminElectionForm mode="edit" election={election} />
      </ContentFormShell>
    </div>
  );
};

export default AdminElectionEditForm;
