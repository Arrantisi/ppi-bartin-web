import Image from "next/image";
import { IconAlertTriangle, IconTrophy } from "@tabler/icons-react";

import { cn } from "@/lib/utils";
import type { TElectionResult } from "@/types/pemilihan-ketua";
import { candidateAssetUrl, formatVotePercent } from "@/utils/pemilihan-ketua";

/** Pemenang, partisipasi, lalu perolehan suara tiap calon. */
export function ResultSummary({ results }: { results: TElectionResult }) {
  const winner = results.tallies.find((t) => t.candidateId === results.winnerId);
  const final = ["CLOSED", "PUBLISHED", "ARCHIVED"].includes(results.status);
  const noVotes = results.totalVotes === 0;

  const headline = noVotes
    ? "Belum ada suara masuk"
    : winner
      ? final
        ? `${winner.name} terpilih`
        : `${winner.name} sementara unggul`
      : results.isTie
        ? "Hasil seri"
        : "Belum ada pemenang";

  const note = noVotes
    ? "Hasil akan tampil setelah pemilih mulai memberikan suara."
    : winner
      ? null
      : results.isTie
        ? "Dua calon atau lebih memperoleh suara tertinggi yang sama. Tidak ada pemenang otomatis."
        : "Tidak ada calon yang memperoleh lebih dari 50% suara sah.";

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border-2 border-landing-border bg-landing-surface/75">
        <div className="border-b border-landing-border px-4 py-3.5">
          <h2 className="flex items-center gap-2 font-display text-xl font-medium leading-snug tracking-[-0.015em] text-landing-fg">
            {winner && final && (
              <IconTrophy className="size-5 shrink-0 text-success" aria-hidden />
            )}
            {!winner && !noVotes && (
              <IconAlertTriangle
                className="size-5 shrink-0 text-warning"
                aria-hidden
              />
            )}
            {headline}
          </h2>
          {note && (
            <p className="mt-1 text-sm leading-relaxed text-landing-cream-muted">
              {note}
            </p>
          )}
        </div>
        <dl className="flex gap-4 px-4 py-3.5">
          <Stat
            label="Suara masuk"
            value={`${results.totalVotes} dari ${results.eligibleCount} pemilih`}
            className="flex-1"
          />
          <Stat
            label="Partisipasi"
            value={formatVotePercent(results.turnout)}
            className="shrink-0 border-l border-landing-border pl-4"
          />
        </dl>
        {results.quorumPercent != null && (
          <p
            className={cn(
              "border-t border-landing-border px-4 py-3 text-sm leading-normal",
              results.quorumMet === false
                ? "text-warning"
                : "text-landing-cream-muted",
            )}
          >
            Kuorum {results.quorumPercent}%{" "}
            {results.quorumMet ? "tercapai" : "belum tercapai"}.
          </p>
        )}
      </section>

      <section>
        <h2 className="font-display text-xl font-medium leading-snug tracking-[-0.015em] text-landing-fg">
          Perolehan suara
        </h2>
        <p className="mt-1 text-sm leading-normal text-landing-cream-muted">
          Persentase dihitung dari suara yang masuk.
        </p>
        {results.tallies.length === 0 ? (
          <p className="mt-4 text-sm text-landing-cream-muted">
            Pemilihan ini belum memiliki calon.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {results.tallies.map((t) => {
              const won = final && t.candidateId === results.winnerId;
              return (
                <li
                  key={t.candidateId}
                  className={cn(
                    "rounded-2xl border-2 bg-landing-surface/75 p-4",
                    won
                      ? "border-success ring-1 ring-success"
                      : "border-landing-border",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className={cn(
                        "w-8 shrink-0 font-display text-[2.25rem] leading-none font-normal tracking-tight tabular-nums",
                        won ? "text-success" : "text-landing-fg",
                      )}
                    >
                      {t.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-lg font-medium leading-snug text-landing-fg">
                        <span className="sr-only">Nomor {t.number}, </span>
                        {t.name}
                      </p>
                      <p className="text-sm leading-normal text-landing-cream-muted">
                        {t.votes} suara{won && ", terpilih"}
                      </p>
                    </div>
                    {t.imageKey && (
                      <Image
                        src={candidateAssetUrl(t.imageKey)}
                        alt=""
                        width={56}
                        height={56}
                        className="size-14 shrink-0 rounded-xl border border-landing-border object-cover"
                      />
                    )}
                    <p className="shrink-0 font-mono text-lg font-semibold leading-snug tabular-nums text-landing-fg">
                      {formatVotePercent(t.percent)}
                    </p>
                  </div>
                  <div
                    aria-hidden
                    className="mt-3 h-2 overflow-hidden rounded-full border border-landing-border bg-landing-bg"
                  >
                    <div
                      className={cn(
                        "h-full rounded-full",
                        won ? "bg-success" : "bg-landing-burgundy",
                      )}
                      style={{ width: formatVotePercent(t.percent) }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

function Stat({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-landing-cream-muted">
        {label}
      </dt>
      <dd className="mt-1 font-mono text-sm font-semibold leading-snug tabular-nums text-landing-fg sm:text-[0.9375rem]">
        {value}
      </dd>
    </div>
  );
}
