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
          <h2 className="subheadline text-text-primary">Daftar calon</h2>
          <p className="footnote text-text-secondary">
            {candidates.length} calon terdaftar. Calon hanya bisa diubah saat
            status draft atau terjadwal.
          </p>
        </div>
      </div>

      {candidates.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-8 text-center">
          <p className="text-sm text-text-disabled">Belum ada calon.</p>
          {editable && (
            <Button size="sm" className="mt-3" onClick={onCreate}>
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
