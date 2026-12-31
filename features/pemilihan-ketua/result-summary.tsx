import {
  PersonFeature,
  RunningHead,
  WideHeading,
  fitSize,
  splitName,
} from "@/features/pemilihan-ketua/poster";
import { cn } from "@/lib/utils";
import type { TElectionResult } from "@/types/pemilihan-ketua";
import { formatVotePercent, isBlankOption } from "@/utils/pemilihan-ketua";

const shareOf = (votes: number, total: number) => (total ? votes / total : 0);

/** Pemenang, perolehan tiap pilihan, lalu partisipasi. */
export function ResultSummary({ results }: { results: TElectionResult }) {
  const winner = results.tallies.find((t) => t.candidateId === results.winnerId);
  const final = ["CLOSED", "PUBLISHED", "ARCHIVED"].includes(results.status);
  const noVotes = results.totalVotes === 0;
  const blankWon = !!winner && isBlankOption(winner.name);

  const headline = noVotes
    ? "Belum ada suara masuk"
    : blankWon
      ? "Kotak kosong unggul"
      : results.isTie
        ? "Hasil seri"
        : "Belum ada pemenang";

  const note = noVotes
    ? "Hasil akan tampil setelah pemilih mulai memberikan suara."
    : blankWon
      ? "Suara terbanyak diberikan ke kotak kosong."
      : results.isTie
        ? "Dua pilihan atau lebih memperoleh suara tertinggi yang sama. Tidak ada pemenang otomatis."
        : "Tidak ada pilihan yang memperoleh lebih dari 50% suara sah.";

  return (
    <div className="space-y-12">
      {winner && !blankWon ? (
        <div className="-mx-4 md:-mx-8">
          <PersonFeature
            name={winner.name}
            imageKey={winner.imageKey}
            kicker={final ? "Terpilih" : "Sementara unggul"}
            caption={[`${winner.votes} dari ${results.totalVotes} suara`]}
          />
        </div>
      ) : (
        <section>
          <RunningHead>{final ? "Hasil akhir" : "Hasil sementara"}</RunningHead>
          <h2 className="mt-5 font-poster text-5xl leading-[0.9] text-balance text-ink uppercase">
            {headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink">{note}</p>
        </section>
      )}

      <section>
        <RunningHead>Hasil</RunningHead>
        <div className="mt-5">
          <WideHeading>Perolehan suara</WideHeading>
        </div>
        {results.tallies.length === 0 ? (
          <p className="mt-4 text-base text-ink">Pemilihan ini belum memiliki calon.</p>
        ) : (
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10">
            {results.tallies.map((t) => {
              const top = t.candidateId === results.winnerId;
              const percent = formatVotePercent(t.percent)
                .replace(".0%", "%")
                .replace(".", ",");
              const lines = splitName(t.name);
              return (
                <li key={t.candidateId} className="@container flex flex-col text-ink">
                  <span className="font-poster text-[11cqw] leading-[0.95] uppercase">
                    <span className="sr-only">{t.name}</span>
                    {lines.map((line) => (
                      <span
                        key={line}
                        aria-hidden
                        className="block whitespace-nowrap"
                        style={{ fontSize: `${fitSize([line], 100, 14).toFixed(2)}cqw` }}
                      >
                        {line}
                      </span>
                    ))}
                  </span>
                  <span
                    className={cn(
                      "mt-auto pt-[6cqw] font-poster leading-[0.78] whitespace-nowrap",
                      top && "text-red-main",
                    )}
                    style={{ fontSize: `${fitSize([percent], 100, 44).toFixed(2)}cqw` }}
                  >
                    {percent}
                  </span>
                  <span className="mt-[6cqw] block border-b-2 border-ink" aria-hidden>
                    <span
                      className={cn("block h-6", top ? "bg-red-main" : "bg-ink")}
                      style={{ width: `${100 * shareOf(t.votes, results.totalVotes)}%` }}
                    />
                  </span>
                  <span className="mt-2 text-base font-bold">{t.votes} suara</span>
                </li>
              );
            })}
          </div>
        )}
        <p className="mt-8 text-base leading-relaxed text-ink">
          {results.totalVotes} dari {results.eligibleCount} pemilih memberikan suara (
          {Math.round(results.turnout * 100)}%).
          {results.quorumPercent != null &&
            ` Kuorum ${results.quorumPercent}% ${results.quorumMet ? "tercapai" : "belum tercapai"}.`}
        </p>
      </section>
    </div>
  );
}
