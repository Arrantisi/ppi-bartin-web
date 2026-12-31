"use client";

import { IconPlus } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import type { TCandidate } from "@/types/pemilihan-ketua";
import { CandidateCard } from "./candidate-card";

type Props = {
  candidates: TCandidate[];
  editable: boolean;
  onCreate: () => void;
  onEdit: (candidate: TCandidate) => void;
};

export function CandidateList({ candidates, editable, onCreate, onEdit }: Props) {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-xl font-medium text-landing-fg">
            Daftar calon
          </h2>
          <p className="text-xs text-landing-cream-muted">
            {candidates.length} calon terdaftar. Data calon bisa diedit kapan
            saja; tambah atau hapus calon hanya saat status draft atau
            terjadwal.
          </p>
        </div>
      </div>

      {candidates.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-landing-border bg-landing-surface/50 p-8 text-center">
          <p className="text-sm text-landing-cream-muted">Belum ada calon.</p>
          {editable && (
            <Button
              size="sm"
              className="mt-3 rounded-full border-landing-burgundy bg-landing-burgundy px-4 text-landing-cream hover:bg-landing-burgundy-hover"
              onClick={onCreate}
            >
              <IconPlus className="size-4" /> Tambah calon pertama
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {candidates.map((c) => (
            <CandidateCard
              key={c.id}
              candidate={c}
              editable={editable}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </section>
  );
}
