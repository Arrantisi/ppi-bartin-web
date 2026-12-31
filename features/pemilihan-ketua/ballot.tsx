"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import {
  IconBook,
  IconChevronDown,
  IconCircleCheck,
  IconDownload,
  IconInfoCircle,
  IconLock,
  IconPlus,
  IconQrcode,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { RichTextContent } from "@/components/ui/rich-text-content";
import { ConfirmStatusDialog } from "@/features/pemilihan-ketua/confirm-status-dialog";
import { useCastVote } from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import type { TElectionWithCandidates } from "@/types/pemilihan-ketua";
import {
  candidateAssetUrl,
  memberWinnerRuleLabel,
} from "@/utils/pemilihan-ketua";
import { isRichTextEmpty, toRichTextHtml } from "@/utils/rich-text";

const ElectionQrScanner = dynamic(
  () => import("@/features/pemilihan-ketua/election-qr-scanner"),
  { ssr: false },
);

type TCandidate = TElectionWithCandidates["candidates"][number];

/**
 * Panel pemilihan dua kolom mengikuti referensi Pemilihan-Ketua.html:
 * - Kiri: kartu miring editorial (`Kenali calon`) yang langsung melebar saat di-hover/diklik
 *   untuk menampilkan visi, misi, program, dan proposal.
 * - Kanan: kartu aksi sticky (`Kamu belum memilih` / `Pindai kode QR` / `Kirim suara`)
 *   dan akordeon `Aturan pemilihan`.
 */
export function Ballot({
  election,
  canVote,
  ticketPanel,
}: {
  election: Pick<
    TElectionWithCandidates,
    "id" | "slug" | "winnerRule" | "candidates" | "requireQrScan"
  >;
  canVote: boolean;
  ticketPanel?: ReactNode;
}) {
  const { candidates } = election;
  const router = useRouter();
  const castVote = useCastVote();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [scannedQrToken, setScannedQrToken] = useState<string | null>(null);
  const [scannerOpen, setScannerOpen] = useState(false);

  const requireQrScan = Boolean(election.requireQrScan);
  const votingUnlocked = canVote && (!requireQrScan || !!scannedQrToken);
  const openId = activeId ?? hoveredId;
  const picked = votingUnlocked
    ? candidates.find((c) => c.id === activeId)
    : undefined;

  const handleVote = async () => {
    if (!picked) return;
    try {
      const result = await castVote.mutateAsync({
        electionId: election.id,
        candidateId: picked.id,
        qrToken: scannedQrToken ?? undefined,
      });
      if (result.success) {
        router.push(`/home/pemilihan/${election.slug}/terima-kasih`);
      } else if (result.error?.toLowerCase().includes("qr")) {
        setScannedQrToken(null);
      }
    } catch {
      // Notifikasi error sudah ditangani oleh useCastVote.
    }
  };

  const handleQrScanned = (token: string) => {
    setScannedQrToken(token);
    setScannerOpen(false);
    toast.success("QR terverifikasi! Silakan pilih calon ketua.");
  };

  const rules = [
    `${memberWinnerRuleLabel[election.winnerRule] ?? election.winnerRule} menang.`,
    "Pilihanmu bersifat rahasia. Yang dicatat hanya bahwa kamu sudah memilih.",
    "Suara yang sudah dikirim tidak bisa diubah.",
  ];

  const renderActionCard = () => {
    if (ticketPanel && !canVote) return ticketPanel;

    if (canVote && requireQrScan && !scannedQrToken) {
      return (
        <aside
          aria-labelledby="status-pemilih"
          className="rounded-2xl border border-landing-border bg-landing-surface/85 p-6 sm:p-7"
        >
          <p className="flex items-center gap-2 text-sm font-semibold text-success">
            <IconCircleCheck className="size-4 shrink-0" aria-hidden />
            Hak pilih terverifikasi
          </p>
          <h2
            id="status-pemilih"
            className="mt-3.5 font-display text-[27px] font-normal leading-tight tracking-[-0.025em] text-landing-fg"
          >
            Kamu belum memilih
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-landing-cream-muted">
            Saat giliranmu di panggung, pindai kode QR di layar KPU untuk
            membuka surat suara.
          </p>
          <Button
            size="default"
            onClick={() => setScannerOpen(true)}
            className="mt-5 h-12 w-full justify-center gap-2.5 rounded-xl border-landing-burgundy bg-landing-burgundy text-sm font-semibold text-landing-cream hover:bg-landing-burgundy-hover"
          >
            <IconQrcode className="size-5" aria-hidden />
            Pindai kode QR
          </Button>
          <p className="mt-3.5 flex items-center justify-center gap-1.5 text-xs text-landing-cream-muted">
            <IconLock className="size-3.5" aria-hidden />
            Pilihanmu bersifat rahasia
          </p>
        </aside>
      );
    }

    if (votingUnlocked) {
      return (
        <aside
          aria-labelledby="status-pemilih"
          className="rounded-2xl border border-landing-border bg-landing-surface/85 p-6 sm:p-7"
        >
          <p className="flex items-center gap-2 text-sm font-semibold text-success">
            <IconCircleCheck className="size-4 shrink-0" aria-hidden />
            {requireQrScan ? "QR terverifikasi" : "Hak pilih terverifikasi"}
          </p>
          <h2
            id="status-pemilih"
            className="mt-3.5 font-display text-[27px] font-normal leading-tight tracking-[-0.025em] text-landing-fg"
          >
            {picked
              ? `Calon #${String(picked.number).padStart(2, "0")}`
              : "Pilih satu calon"}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-landing-cream-muted">
            {picked
              ? `Kamu memilih ${picked.name}. Pastikan pilihanmu sudah yakin sebelum mengirim.`
              : "Arahkan kursor atau klik salah satu foto calon untuk melihat visi, misi, dan memilihnya."}
          </p>

          <div className="mt-5 space-y-2.5">
            <ConfirmStatusDialog
              title={
                picked ? `Pilih nomor ${picked.number}, ${picked.name}?` : ""
              }
              description="Suara langsung dikirim dan tidak bisa diubah."
              triggerLabel={
                picked
                  ? `Kirim suara untuk ${picked.name}`
                  : "Pilih calon terlebih dahulu"
              }
              triggerSize="default"
              triggerVariant="default"
              triggerClassName={cn(
                "h-12 w-full justify-center rounded-xl border-landing-burgundy bg-landing-burgundy text-sm font-semibold text-landing-cream hover:bg-landing-burgundy-hover",
                !picked && "opacity-60",
              )}
              confirmLabel="Ya, kirim suara"
              cancelLabel="Belum"
              disabled={!picked}
              isPending={castVote.isPending}
              onConfirm={handleVote}
            />
            {requireQrScan && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setScannerOpen(true)}
                className="h-9 w-full justify-center gap-2 rounded-xl border-landing-border bg-landing-bg/70 text-xs text-landing-fg hover:border-landing-fg/25"
              >
                <IconQrcode className="size-4" aria-hidden />
                Scan ulang QR
              </Button>
            )}
          </div>

          <p className="mt-3.5 flex items-center justify-center gap-1.5 text-xs text-landing-cream-muted">
            <IconLock className="size-3.5" aria-hidden />
            Pilihanmu bersifat rahasia
          </p>
        </aside>
      );
    }

    return ticketPanel ?? null;
  };

  return (
    <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-12">
      {/* Kolom kanan: kartu aksi sticky & akordeon aturan */}
      <div className="order-1 space-y-4 lg:order-2 lg:sticky lg:top-24">
        {renderActionCard()}

        <details className="group border-y border-landing-border text-sm text-landing-cream-muted">
          <summary className="flex min-h-[54px] cursor-pointer list-none items-center gap-2.5 px-1 font-medium text-landing-fg [&::-webkit-details-marker]:hidden">
            <IconBook
              className="size-4 shrink-0 text-landing-lamp-glow"
              aria-hidden
            />
            <span>Aturan pemilihan</span>
            <IconChevronDown
              className="ml-auto size-4 shrink-0 text-landing-cream-muted transition-transform duration-200 group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <ul className="list-disc space-y-2.5 pb-4 pl-6 pr-2 marker:text-landing-lamp-glow">
            {rules.map((text) => (
              <li key={text} className="leading-relaxed">
                {text}
              </li>
            ))}
          </ul>
        </details>
      </div>

      {/* Kolom kiri: Kenali calon */}
      <section aria-labelledby="judul-calon" className="order-2 min-w-0 lg:order-1">
        <div className="mb-5">
          <h2
            id="judul-calon"
            className="font-display text-2xl font-normal tracking-[-0.025em] text-landing-fg sm:text-[30px]"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
          >
            {votingUnlocked ? "Pilih calon" : "Kenali calon"}
          </h2>
          <p className="mt-1 text-sm text-landing-cream-muted">
            {votingUnlocked
              ? "Arahkan kursor atau klik foto untuk melihat visi, misi, dan menandai pilihanmu."
              : "Arahkan kursor atau klik foto untuk melihat visi dan misi."}
          </p>
        </div>

        <div
          className="flex flex-col gap-4 md:flex-row md:items-stretch md:gap-2.5 md:px-3"
          onMouseLeave={() => setHoveredId(null)}
        >
          {candidates.map((c) => {
            const isActive = openId === c.id;
            const hasOpen = openId !== null;
            return (
              <CandidateTiltCard
                key={c.id}
                candidate={c}
                isActive={isActive}
                hasOpen={hasOpen}
                onHover={() => {
                  if (
                    typeof window !== "undefined" &&
                    window.matchMedia("(hover: hover) and (pointer: fine)").matches
                  ) {
                    setHoveredId(c.id);
                  }
                }}
                onToggle={() =>
                  setActiveId((prev) => (prev === c.id ? null : c.id))
                }
              />
            );
          })}
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs text-landing-cream-muted">
          <IconInfoCircle className="size-4 shrink-0" aria-hidden />
          Membuka profil tidak mencatat suara.
        </p>
      </section>

      <div aria-live="polite" className="sr-only">
        {picked
          ? `Nomor ${picked.number}, ${picked.name} dipilih. Suara belum terkirim.`
          : ""}
      </div>

      {canVote && requireQrScan && (
        <ElectionQrScanner
          open={scannerOpen}
          electionId={election.id}
          onClose={() => setScannerOpen(false)}
          onScanned={handleQrScanned}
        />
      )}
    </div>
  );
}

function CandidateTiltCard({
  candidate: c,
  isActive,
  hasOpen,
  onHover,
  onToggle,
}: {
  candidate: TCandidate;
  isActive: boolean;
  hasOpen: boolean;
  onHover: () => void;
  onToggle: () => void;
}) {
  const numLabel = String(c.number).padStart(2, "0");
  const details = [
    { label: `Misi ${c.name}`, value: c.mission },
    { label: "Program", value: c.program },
    { label: "Latar belakang", value: c.bio },
  ].filter((d) => !isRichTextEmpty(d.value));

  return (
    <article
      onMouseEnter={onHover}
      className={cn(
        "group relative isolate min-w-0 overflow-hidden rounded-[6px] border border-landing-border transition-[flex-grow,background-color,border-color] duration-500 ease-[cubic-bezier(.22,.75,.16,1)] motion-reduce:transition-none",
        "md:h-[395px] md:skew-x-[3deg]",
        isActive
          ? "border-landing-lamp-glow/35 bg-landing-surface md:flex-[3.5]"
          : hasOpen
            ? "bg-landing-bg md:flex-[0.8]"
            : "bg-landing-bg md:flex-1",
      )}
    >
      {/* Foto & label */}
      <div
        className={cn(
          "relative h-80 w-full overflow-hidden transition-[width,background-color] duration-500 ease-[cubic-bezier(.22,.75,.16,1)] motion-reduce:transition-none md:absolute md:inset-y-0 md:left-0 md:h-full",
          isActive
            ? "bg-landing-burgundy md:w-[39%]"
            : "bg-landing-surface md:w-full",
        )}
      >
        {c.imageKey ? (
          <Image
            src={candidateAssetUrl(c.imageKey)}
            alt={c.name}
            fill
            sizes="(min-width: 768px) 420px, 100vw"
            className={cn(
              "object-cover object-top transition-[filter,transform,opacity] duration-500 ease-[cubic-bezier(.22,.75,.16,1)] motion-reduce:transition-none md:-skew-x-[3deg] md:scale-[1.12]",
              isActive
                ? "opacity-100 grayscale-0"
                : hasOpen
                  ? "opacity-80 grayscale"
                  : "grayscale contrast-[1.04] group-hover:scale-[1.15]",
            )}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display text-7xl text-landing-cream/25 md:-skew-x-[3deg]">
            {numLabel}
          </div>
        )}

        {/* Gradasi gelap halus di bagian bawah */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-landing-bg/70 to-transparent"
        />

        {/* Nomor urut */}
        <div className="absolute top-0 left-0 flex h-12 w-13 items-center justify-center bg-landing-bg font-display text-[25px] leading-none tracking-tight text-landing-cream">
          <span className="md:-skew-x-[3deg]">{numLabel}</span>
        </div>

        {/* Nama calon: vertikal saat tertutup di desktop, horizontal saat terbuka */}
        <div
          className={cn(
            "absolute bottom-0 left-0 flex h-12 min-w-[140px] items-center justify-center border-l-4 bg-landing-bg px-4 font-display text-[28px] leading-none tracking-[-0.02em] text-landing-cream whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(.22,.75,.16,1)] motion-reduce:transition-none",
            isActive
              ? "translate-x-0 rotate-0 border-landing-cream"
              : "border-landing-burgundy md:origin-bottom-left md:translate-x-12 md:-rotate-90",
          )}
        >
          {c.name}
        </div>

        {/* Tombol +/- */}
        {!isActive && !hasOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-4 flex size-10 items-center justify-center rounded-full bg-landing-cream text-landing-bg transition-transform duration-300"
          >
            <IconPlus className="size-4 md:-skew-x-[3deg]" />
          </span>
        )}
      </div>

      {/* Tombol overlay toggle */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isActive}
        aria-label={`${isActive ? "Tutup" : "Lihat"} profil calon ${numLabel} ${c.name}`}
        className={cn(
          "absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-lamp-glow",
          isActive && "md:w-[39%]",
        )}
      />

      {/* Tombol tutup (×) di kanan atas saat terbuka */}
      {isActive && (
        <button
          type="button"
          onClick={onToggle}
          aria-label="Tutup profil"
          className="absolute top-3.5 right-3.5 z-20 flex size-8 cursor-pointer items-center justify-center rounded-full border border-landing-border bg-landing-bg/80 text-landing-cream transition-colors hover:border-landing-fg/30 md:-skew-x-[3deg]"
        >
          <IconPlus className="size-4 rotate-45" aria-hidden />
        </button>
      )}

      {/* Panel detail Visi & Misi */}
      <div
        className={cn(
          "transition-all duration-500 ease-[cubic-bezier(.22,.75,.16,1)] motion-reduce:transition-none",
          "md:absolute md:inset-y-0 md:left-[39%] md:right-0 md:-skew-x-[3deg] md:overflow-y-auto",
          isActive
            ? "block p-5 opacity-100 md:flex md:flex-col md:justify-center md:px-7 md:py-6"
            : "hidden md:pointer-events-none md:flex md:flex-col md:justify-center md:px-7 md:py-6 md:opacity-0",
        )}
      >
        <div className="space-y-4">
          {c.wakilName && (
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-landing-cream-muted">
              Wakil: {c.wakilName}
            </p>
          )}

          {c.vision && (
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-landing-lamp-glow">
                Visi
              </h3>
              <p className="mt-1.5 font-display text-xl leading-snug tracking-[-0.025em] text-landing-fg sm:text-[23px]">
                {c.vision}
              </p>
            </div>
          )}

          {details.length > 0 && (
            <div className="space-y-3 border-t border-landing-border pt-4">
              {details.map((d) => (
                <div key={d.label}>
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-landing-lamp-glow">
                    {d.label}
                  </h3>
                  <RichTextContent
                    html={toRichTextHtml(d.value)}
                    className="mt-1 text-sm leading-relaxed text-landing-cream-muted"
                  />
                </div>
              ))}
            </div>
          )}

          {c.proposalFileKey && (
            <a
              href={candidateAssetUrl(c.proposalFileKey)}
              target="_blank"
              rel="noreferrer"
              className="relative z-20 inline-flex items-center gap-1.5 font-mono text-xs text-landing-lamp-glow underline-offset-4 hover:underline"
            >
              <IconDownload className="size-3.5" aria-hidden />
              Lihat proposal
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
