"use client";

import Image from "next/image";
import { IconPencil, IconTrash } from "@tabler/icons-react";

import { useDeleteCandidate } from "@/hooks/use-pemilihan-ketua";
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
      <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
        {label}
      </p>
      <p className="line-clamp-2 text-text-primary">{value}</p>
    </div>
  );
}

export function CandidateCard({ candidate: c, editable, onEdit }: Props) {
  const deleteCandidate = useDeleteCandidate();
  // Misi & program berupa HTML rich text → tampilkan sebagai teks biasa.
  const missionPreview = stripHtml(c.mission);
  const programPreview = stripHtml(c.program);

  return (
    <Card className="overflow-hidden">
      <CardContent className="space-y-3 p-4">
        <div className="flex items-start gap-3">
          {c.imageKey ? (
            <Image
              src={candidateAssetUrl(c.imageKey)}
              alt={c.name}
              width={64}
              height={64}
              className="size-16 rounded-xl object-cover"
            />
          ) : (
            <div className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-border bg-muted font-mono text-lg text-text-secondary">
              {c.number}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs text-text-secondary">
              Calon #{c.number}
            </p>
            <p className="truncate font-semibold text-text-primary">{c.name}</p>
            {c.wakilName && (
              <p className="text-xs text-text-secondary">
                Wakil: {c.wakilName}
              </p>
            )}
          </div>
          {editable && (
            <div className="flex shrink-0 items-center gap-1">
              <Button
                size="icon"
                variant="ghost"
                aria-label={`Edit calon ${c.name}`}
                onClick={() => onEdit(c)}
              >
                <IconPencil className="size-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                aria-label={`Hapus calon ${c.name}`}
                disabled={deleteCandidate.isPending}
                onClick={() => {
                  if (confirm(`Hapus calon ${c.name}?`))
                    deleteCandidate.mutate(c.id);
                }}
              >
                <IconTrash className="size-4 text-destructive" />
              </Button>
            </div>
          )}
        </div>

        <div className="grid gap-2 text-sm">
          {c.vision && <PreviewText label="Visi" value={c.vision} />}
          {missionPreview && <PreviewText label="Misi" value={missionPreview} />}
          {programPreview && (
            <PreviewText label="Program" value={programPreview} />
          )}
        </div>

        {c.proposalFileKey && (
          <a
            href={candidateAssetUrl(c.proposalFileKey)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex text-xs font-medium text-primary underline-offset-4 hover:underline"
          >
            Lihat proposal
          </a>
        )}
      </CardContent>
    </Card>
  );
}
