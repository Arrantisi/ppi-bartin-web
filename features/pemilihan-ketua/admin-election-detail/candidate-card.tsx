"use client";

import Image from "next/image";
import { useState } from "react";
import { IconPencil, IconTrash } from "@tabler/icons-react";

import { useDeleteCandidate } from "@/hooks/use-pemilihan-ketua";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { TCandidate } from "@/types/pemilihan-ketua";
import { candidateAssetUrl } from "@/utils/pemilihan-ketua";
import { stripHtml } from "@/utils/meta-description";

type Props = {
  candidate: TCandidate;
  editable: boolean;
  onEdit: (candidate: TCandidate) => void;
};

function PreviewText({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-landing-cream-muted">
        {label}
      </p>
      <p className="line-clamp-2 text-landing-fg-soft">{value}</p>
    </div>
  );
}

export function CandidateCard({ candidate: c, editable, onEdit }: Props) {
  const deleteCandidate = useDeleteCandidate();
  const [confirmOpen, setConfirmOpen] = useState(false);
  // Misi & program berupa HTML rich text → tampilkan sebagai teks biasa.
  const missionPreview = stripHtml(c.mission);
  const programPreview = stripHtml(c.program);

  return (
    <>
      <Card className="overflow-hidden rounded-2xl border border-landing-border bg-landing-surface/75 shadow-none">
        <CardContent className="space-y-3 p-4">
          <div className="flex items-start gap-3">
            {c.imageKey ? (
              <Image
                src={candidateAssetUrl(c.imageKey)}
                alt={c.name}
                width={64}
                height={64}
                className="size-16 rounded-xl border border-landing-border object-cover"
              />
            ) : (
              <div className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/70 font-mono text-lg text-landing-cream-muted">
                {c.number}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs text-landing-lamp-glow">
                Calon #{c.number}
              </p>
              <p className="truncate font-display text-lg font-medium text-landing-fg">
                {c.name}
              </p>
              {c.wakilName && (
                <p className="text-xs text-landing-cream-muted">
                  Wakil: {c.wakilName}
                </p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button
                size="sm"
                variant="outline"
                aria-label={`Edit calon ${c.name}`}
                onClick={() => onEdit(c)}
                className="h-8 gap-1.5 rounded-full border-landing-border bg-landing-bg/70 px-3 text-xs text-landing-fg hover:border-landing-fg/25"
              >
                <IconPencil className="size-3.5" />
                Edit
              </Button>
              {editable && (
                <Button
                  size="icon"
                  variant="ghost"
                  aria-label={`Hapus calon ${c.name}`}
                  disabled={deleteCandidate.isPending}
                  onClick={() => setConfirmOpen(true)}
                >
                  <IconTrash className="size-4 text-destructive" />
                </Button>
              )}
            </div>
          </div>

          <div className="grid gap-2 text-sm">
            {c.vision && <PreviewText label="Visi" value={c.vision} />}
            {missionPreview && (
              <PreviewText label="Misi" value={missionPreview} />
            )}
            {programPreview && (
              <PreviewText label="Program" value={programPreview} />
            )}
          </div>

          {c.proposalFileKey && (
            <a
              href={candidateAssetUrl(c.proposalFileKey)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex text-xs font-medium text-landing-lamp-glow underline-offset-4 hover:underline"
            >
              Lihat proposal
            </a>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus calon #{c.number}?</AlertDialogTitle>
            <AlertDialogDescription>
              Calon <strong className="text-landing-fg">{c.name}</strong> akan
              dihapus dari daftar kandidat pemilihan ini. Tindakan ini tidak
              dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteCandidate.isPending}>
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={deleteCandidate.isPending}
              onClick={() => {
                deleteCandidate.mutate(c.id, {
                  onSettled: () => setConfirmOpen(false),
                });
              }}
              className="border-danger bg-danger text-white hover:bg-danger/90"
            >
              {deleteCandidate.isPending ? "Menghapus..." : "Hapus calon"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
