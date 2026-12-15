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
      <section className="rounded-2xl border border-border bg-surface">
        <div className="border-b border-border px-4 py-3">
          <h2 className="flex items-center gap-2 text-lg leading-snug font-semibold text-text-primary">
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
            <p className="mt-1 text-[0.9375rem] leading-normal text-text-secondary">
              {note}
            </p>
          )}
        </div>
        <dl className="flex gap-4 px-4 py-3">
          <Stat
            label="Suara masuk"
            value={`${results.totalVotes} dari ${results.eligibleCount} pemilih`}
            className="flex-1"
          />
          <Stat
            label="Partisipasi"
            value={formatVotePercent(results.turnout)}
            className="shrink-0 border-l border-border pl-4"
          />
        </dl>
        {results.quorumPercent != null && (
          <p
            className={cn(
              "border-t border-border px-4 py-3 text-sm leading-normal",
              results.quorumMet === false ? "text-warning" : "text-text-secondary",
            )}
          >
            Kuorum {results.quorumPercent}%{" "}
            {results.quorumMet ? "tercapai" : "belum tercapai"}.
          </p>
        )}
      </section>

      <section>
        <h2 className="text-lg leading-snug font-semibold text-text-primary">
          Perolehan suara
        </h2>
        <p className="mt-1 text-[0.9375rem] leading-normal text-text-secondary">
          Persentase dihitung dari suara yang masuk.
        </p>
        {results.tallies.length === 0 ? (
          <p className="body mt-4">Pemilihan ini belum memiliki calon.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {results.tallies.map((t) => {
              const won = final && t.candidateId === results.winnerId;
              return (
                <li
                  key={t.candidateId}
                  className={cn(
                    "rounded-2xl border bg-surface p-4",
                    won ? "border-success ring-1 ring-success" : "border-border",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className={cn(
                        "w-8 shrink-0 text-[2.25rem] leading-none font-bold tracking-tight tabular-nums",
                        won ? "text-success" : "text-text-primary",
                      )}
                    >
                      {t.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-lg leading-snug font-semibold text-text-primary">
                        <span className="sr-only">Nomor {t.number}, </span>
                        {t.name}
                      </p>
                      <p className="text-[0.9375rem] leading-normal text-text-secondary">
                        {t.votes} suara{won && ", terpilih"}
                      </p>
                    </div>
                    {t.imageKey && (
                      <Image
                        src={candidateAssetUrl(t.imageKey)}
                        alt=""
                        width={56}
                        height={56}
                        className="size-14 shrink-0 rounded-xl object-cover"
                      />
                    )}
                    <p className="shrink-0 text-lg leading-snug font-semibold text-text-primary tabular-nums">
                      {formatVotePercent(t.percent)}
                    </p>
                  </div>
                  <div
                    aria-hidden
                    className="mt-3 h-2 overflow-hidden rounded-full bg-border"
                  >
                    <div
                      className={cn(
                        "h-full rounded-full",
                        won ? "bg-success" : "bg-text-secondary",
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
      <dt className="text-[0.8125rem] text-text-secondary">{label}</dt>
      <dd className="mt-0.5 text-[0.9375rem] leading-snug font-medium text-text-primary tabular-nums">
        {value}
      </dd>
    </div>
  );
}
