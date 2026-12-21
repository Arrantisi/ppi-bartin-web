"use client";

import Link from "next/link";
import {
  IconCircleCheck,
  IconCircleDashed,
  IconPencil,
  IconPlus,
  IconQrcode,
  IconTrophy,
  IconUsers,
  IconX,
} from "@tabler/icons-react";

import { ElectionStatusAction } from "@/features/pemilihan-ketua/election-status-action";
import { useElectionAdminBasePath } from "@/hooks/use-pemilihan-ketua";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TAdminElectionDetail } from "@/types/pemilihan-ketua";
import { getScheduleReadiness } from "@/utils/pemilihan-ketua";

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
  const basePath = useElectionAdminBasePath();
  const slug = election.slug;
  const isDraft = election.status === "DRAFT";
  const readiness = isDraft
    ? getScheduleReadiness({
        candidateCount: election.candidates.length,
        openAt: election.openAt,
        closeAt: election.closeAt,
      })
    : [];
  const showTransition = !isDraft || canSchedule;

  return (
    <Card className="rounded-2xl border border-landing-border bg-landing-surface/75 shadow-none">
      <CardHeader className="border-b border-landing-border pb-3">
        <CardTitle className="font-display text-lg font-medium text-landing-fg">
          Aksi
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {showTransition && (
          <ElectionStatusAction
            electionId={election.id}
            status={election.status}
            fullWidth
          />
        )}

        {isDraft && !canSchedule && (
          <div className="rounded-xl border border-landing-border bg-landing-bg/60 p-3">
            <p className="text-sm font-medium text-landing-fg">
              Sebelum dijadwalkan
            </p>
            <ul className="mt-2 space-y-1.5">
              {readiness.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2 text-sm text-landing-cream-muted"
                >
                  {item.done ? (
                    <IconCircleCheck
                      className="size-4 shrink-0 text-success"
                      aria-hidden
                    />
                  ) : (
                    <IconCircleDashed
                      className="size-4 shrink-0 text-landing-cream-muted/60"
                      aria-hidden
                    />
                  )}
                  <span>
                    {item.label}
                    <span className="sr-only">
                      {item.done ? " (sudah)" : " (belum)"}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-col gap-2 border-t border-landing-border pt-4">
          {editable && (
            <Button
              size="sm"
              variant="outline"
              onClick={onToggleCreateForm}
              className="rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25"
            >
              {isCreateFormOpen ? (
                <>
                  <IconX className="size-4" aria-hidden /> Tutup form calon
                </>
              ) : (
                <>
                  <IconPlus className="size-4" aria-hidden /> Tambah calon
                </>
              )}
            </Button>
          )}
          {editable && (
            <Link
              href={`${basePath}/${slug}/edit`}
              className={
                buttonVariants({ variant: "outline", size: "sm" }) +
                " rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25"
              }
            >
              <IconPencil className="size-4" aria-hidden />
              Edit pemilihan
            </Link>
          )}
          <Link
            href={`${basePath}/${slug}/pemilih`}
            className={
              buttonVariants({ variant: "outline", size: "sm" }) +
              " rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25"
            }
          >
            <IconUsers className="size-4" aria-hidden />
            Kelola pemilih
          </Link>
          <Link
            href={`${basePath}/${slug}/qr`}
            className={
              buttonVariants({ variant: "outline", size: "sm" }) +
              " rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25"
            }
          >
            <IconQrcode className="size-4" aria-hidden />
            Tampilkan QR Pemilu
          </Link>
          <Link
            href={`${basePath}/${slug}/hasil`}
            className={
              buttonVariants({ variant: "outline", size: "sm" }) +
              " rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25"
            }
          >
            <IconTrophy className="size-4" aria-hidden />
            Lihat hasil
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
