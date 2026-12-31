import Image from "next/image";
import { IconAlertTriangle, IconCrown, IconTrophy } from "@tabler/icons-react";

import { WinnerFireworks } from "@/features/pemilihan-ketua/winner-fireworks";
import { cn } from "@/lib/utils";
import type { TElectionResult } from "@/types/pemilihan-ketua";
import { candidateAssetUrl, formatVotePercent } from "@/utils/pemilihan-ketua";

/**
 * Hasil pemilihan bergaya Panggung:
 * - Banner pemenang dengan animasi mercon (Canvas fireworks) + mahkota (Crown)
 * - Kartu perolehan suara bergaya poster miring seperti panggung pemilihan
 */
export function ResultSummary({ results }: { results: TElectionResult }) {
  const winner = results.tallies.find((t) => t.candidateId === results.winnerId);
  const final = ["CLOSED", "PUBLISHED", "ARCHIVED"].includes(results.status);
  const noVotes = results.totalVotes === 0;
  const hasWinner = !!winner && final;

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
      {/* Banner pemenang dengan mercon & crown */}
      <section
        className={cn(
          "relative overflow-hidden rounded-2xl border bg-landing-surface/85 p-6 sm:p-8",
          hasWinner ? "border-landing-lamp-glow/50" : "border-landing-border",
        )}
      >
        {hasWinner && <WinnerFireworks />}

        <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            {hasWinner ? (
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-landing-lamp-glow">
                <IconCrown
                  className="size-4 animate-bounce text-landing-lamp-glow"
                  aria-hidden
                />
                Pemenang resmi
              </p>
            ) : !winner && !noVotes ? (
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-warning">
                <IconAlertTriangle className="size-4" aria-hidden />
                Perlu tindak lanjut
              </p>
            ) : (
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-landing-lamp-glow">
                <IconTrophy className="size-4" aria-hidden />
                Rekapitulasi suara
              </p>
            )}

            <h2
              className="font-display text-3xl font-normal leading-tight tracking-[-0.03em] text-landing-fg sm:text-4xl"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              {headline}
            </h2>
            {note && (
              <p className="max-w-xl text-sm leading-relaxed text-landing-cream-muted">
                {note}
              </p>
            )}
          </div>

          <dl className="flex shrink-0 gap-6 border-t border-landing-border pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
            <Stat
              label="Suara masuk"
              value={`${results.totalVotes} / ${results.eligibleCount}`}
            />
            <Stat
              label="Partisipasi"
              value={formatVotePercent(results.turnout)}
            />
          </dl>
        </div>

        {results.quorumPercent != null && (
          <p
            className={cn(
              "relative z-10 mt-4 border-t border-landing-border pt-3 text-xs",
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

      {/* Kartu perolehan suara gaya Panggung */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            className="font-display text-2xl font-normal tracking-[-0.03em] text-landing-fg sm:text-[28px]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            Perolehan suara
          </h2>
          <p className="text-xs text-landing-cream-muted sm:text-sm">
            Persentase dihitung dari suara yang masuk.
          </p>
        </div>

        {results.tallies.length === 0 ? (
          <p className="text-sm text-landing-cream-muted">
            Pemilihan ini belum memiliki calon.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 md:px-1.5">
            {results.tallies.map((t) => {
              const won = final && t.candidateId === results.winnerId;
              const numLabel = String(t.number).padStart(2, "0");
              return (
                <article
                  key={t.candidateId}
                  className={cn(
                    "relative isolate overflow-hidden rounded-xl border p-5 transition-colors md:-skew-x-[2deg]",
                    won
                      ? "border-landing-lamp-glow/60 bg-landing-burgundy/90 text-landing-cream"
                      : "border-landing-border bg-landing-surface/80 text-landing-fg",
                  )}
                >
                  {/* Lingkaran konsentris halus */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -bottom-12 aspect-square w-48 rounded-full border border-current opacity-10"
                  >
                    <span className="absolute inset-[14%] rounded-full border border-current" />
                  </span>

                  <div className="relative z-10 flex items-center gap-4 md:skew-x-[2deg]">
                    <div className="relative shrink-0">
                      {won && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-4 left-1/2 -translate-x-1/2 text-landing-lamp-glow"
                        >
                          <IconCrown className="size-6 animate-bounce" />
                        </span>
                      )}
                      {t.imageKey ? (
                        <Image
                          src={candidateAssetUrl(t.imageKey)}
                          alt={t.name}
                          width={72}
                          height={72}
                          className={cn(
                            "size-18 rounded-xl border object-cover object-top",
                            won
                              ? "border-landing-lamp-glow/70 grayscale-0"
                              : "border-landing-border grayscale",
                          )}
                        />
                      ) : (
                        <div className="flex size-18 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/50 font-display text-2xl italic">
                          {numLabel}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "font-display italic text-sm",
                          won
                            ? "text-landing-lamp-glow"
                            : "text-landing-cream-muted",
                        )}
                      >
                        Calon #{numLabel}
                        {won ? " · Terpilih" : ""}
                      </p>
                      <p className="truncate font-display text-2xl font-normal tracking-[-0.03em]">
                        {t.name}
                      </p>
                      <p
                        className={cn(
                          "text-xs",
                          won
                            ? "text-landing-cream/85"
                            : "text-landing-cream-muted",
                        )}
                      >
                        {t.votes} suara
                      </p>
                    </div>

                    <p
                      className={cn(
                        "shrink-0 font-mono text-2xl font-semibold tabular-nums",
                        won ? "text-landing-lamp-glow" : "text-landing-fg",
                      )}
                    >
                      {formatVotePercent(t.percent)}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className={cn(
                      "relative z-10 mt-4 h-2 overflow-hidden rounded-full md:skew-x-[2deg]",
                      won ? "bg-landing-bg/50" : "bg-landing-bg",
                    )}
                  >
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-700",
                        won ? "bg-landing-lamp-glow" : "bg-landing-burgundy",
                      )}
                      style={{ width: formatVotePercent(t.percent) }}
                    />
                  </div>
                </article>
              );
            })}
          </div>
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
      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-landing-cream-muted">
        {label}
      </dt>
      <dd className="mt-1 font-mono text-lg font-semibold leading-snug tabular-nums text-landing-fg">
        {value}
      </dd>
    </div>
  );
}
