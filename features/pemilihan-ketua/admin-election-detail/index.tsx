"use client";

import { AdminElectionSkeleton } from "@/components/skeletons/admin-election-skeleton";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

import { useElectionBySlug, useElectionAdminBasePath } from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { buttonVariants } from "@/components/ui/button";
import type { TCandidate } from "@/types/pemilihan-ketua";
import { CandidateForm } from "./candidate-form";
import { CandidateList } from "./candidate-list";
import { ElectionActionsCard } from "./election-actions-card";
import { ElectionAuditLog } from "./election-audit-log";
import { ElectionStageStepper } from "./election-stage-stepper";
import {
  ElectionHeader,
  ElectionInfoCard,
  ElectionStats,
} from "./election-overview";

type FormState =
  | { open: false }
  | { open: true; candidate: TCandidate | null };

const AdminElectionDetail = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const basePath = useElectionAdminBasePath();
  const { data: election, isLoading } = useElectionBySlug(slug);
  const [formState, setFormState] = useState<FormState>({ open: false });

  const closeForm = () => setFormState({ open: false });
  const startCreate = () => setFormState({ open: true, candidate: null });
  const startEdit = (candidate: TCandidate) =>
    setFormState({ open: true, candidate });

  if (isLoading) {
    return (
      <AdminManagementShell
        title="Pemilihan"
        description="Memuat detail pemilihan..."
      >
        <AdminElectionSkeleton label="Detail pemilihan" />
      </AdminManagementShell>
    );
  }

  if (!election) {
    return (
      <AdminManagementShell
        title="Pemilihan"
        description="Pemilihan tidak ditemukan. Mungkin sudah dihapus atau tautannya salah."
      >
        <Link
          href={basePath}
          className={
            buttonVariants({ variant: "outline" }) +
            " rounded-full border-landing-border bg-landing-surface/75 text-landing-fg hover:border-landing-fg/25"
          }
        >
          Kembali ke daftar pemilihan
        </Link>
      </AdminManagementShell>
    );
  }

  const editable =
    election.status === "DRAFT" || election.status === "SCHEDULED";
  const candidates = election.candidates ?? [];
  const canSchedule =
    election.status === "DRAFT" &&
    candidates.length >= 1 &&
    !!election.openAt &&
    !!election.closeAt;
  const isCreateFormOpen = formState.open && formState.candidate === null;

  return (
    <AdminManagementShell
      title={election.title}
      description={
        election.description || "Kelola calon, jadwal, dan status pemilihan."
      }
    >
      <div className="space-y-6">
        <div className="space-y-3">
          <ElectionHeader election={election} />
          <ElectionStageStepper status={election.status} />
        </div>
        <ElectionStats election={election} />

        <div className="grid gap-4 lg:grid-cols-3">
          <ElectionInfoCard election={election} className="lg:col-span-2" />
          <ElectionActionsCard
            election={election}
            editable={editable}
            canSchedule={canSchedule}
            isCreateFormOpen={isCreateFormOpen}
            onToggleCreateForm={isCreateFormOpen ? closeForm : startCreate}
          />
        </div>

        <CandidateList
          candidates={candidates}
          editable={editable}
          onCreate={startCreate}
          onEdit={startEdit}
        />

        {formState.open && (editable || formState.candidate !== null) && (
          <CandidateForm
            // key memaksa form di-reset saat berpindah calon / mode
            key={formState.candidate?.id ?? "new"}
            electionId={election.id}
            candidate={formState.candidate}
            onClose={closeForm}
          />
        )}

        <ElectionAuditLog electionId={election.id} />
      </div>
    </AdminManagementShell>
  );
};

export default AdminElectionDetail;
