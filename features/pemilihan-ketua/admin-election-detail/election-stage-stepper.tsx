import { IconCheck } from "@tabler/icons-react";

import { cn } from "@/lib/utils";
import {
  ELECTION_STAGES,
  electionStageIndex,
  electionStatusLabel,
} from "@/utils/pemilihan-ketua";

/** Penanda tahap pemilihan: Draft → Terjadwal → Dibuka → Ditutup → Dipublikasikan → Arsip. */
export function ElectionStageStepper({ status }: { status: string }) {
  const current = electionStageIndex(status);

  return (
    <nav aria-label="Tahap pemilihan" className="overflow-x-auto">
      <ol className="flex min-w-max items-center gap-1">
        {ELECTION_STAGES.map((stage, i) => {
          const done = current > i;
          const active = current === i;
          return (
            <li key={stage} className="flex items-center gap-1">
              <span
                aria-current={active ? "step" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs",
                  active
                    ? "border-text-primary font-medium text-text-primary"
                    : done
                      ? "border-border text-text-secondary"
                      : "border-dashed border-border text-text-disabled",
                )}
              >
                {done ? (
                  <IconCheck className="size-3" aria-hidden />
                ) : (
                  <span aria-hidden className="font-mono">
                    {i + 1}
                  </span>
                )}
                {electionStatusLabel[stage]}
                {done && <span className="sr-only">(selesai)</span>}
              </span>
              {i < ELECTION_STAGES.length - 1 && (
                <span
                  aria-hidden
                  className={cn(
                    "h-px w-3 sm:w-5",
                    done ? "bg-text-secondary" : "bg-border",
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
