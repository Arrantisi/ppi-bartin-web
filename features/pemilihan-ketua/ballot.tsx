"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  IconCheck,
  IconChevronDown,
  IconCircleCheck,
  IconDownload,
  IconEyeOff,
  IconLock,
  IconQrcode,
  IconTrophy,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { RichTextContent } from "@/components/ui/rich-text-content";
import { ConfirmStatusDialog } from "@/features/pemilihan-ketua/confirm-status-dialog";
import { InfoList } from "@/features/pemilihan-ketua/election-ui";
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

// Buka-tutup halus tanpa mengukur tinggi: baris grid 0fr ke 1fr.
const SLIDE_MS = 300;
const slide = (open: boolean) =>
  cn(
    "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
  );

// Ruang untuk navigasi bawah HP (h-16 + jarak), termasuk area aman iPhone.
const CLEAR_NAV =
  "scroll-mb-[calc(max(1rem,env(safe-area-inset-bottom))_+_5rem)] md:scroll-mb-4";

type TCandidate = TElectionWithCandidates["candidates"][number];

/**
 * Surat suara: satu daftar untuk membaca, memilih, dan mengirim.
 * Mengetuk baris membuka misi dan program; bila `canVote`, sekaligus menandai pilihan.
 */
export function Ballot({
  election,
  canVote,
}: {
  election: Pick<
    TElectionWithCandidates,
    "id" | "slug" | "winnerRule" | "candidates" | "requireQrScan"
  >;
  canVote: boolean;
}) {
  const { candidates } = election;
  const router = useRouter();
  const castVote = useCastVote();
  const [openId, setOpenId] = useState<string | null>(null);
  const [scannedQrToken, setScannedQrToken] = useState<string | null>(null);
  const [scannerOpen, setScannerOpen] = useState(false);

  const requireQrScan = Boolean(election.requireQrScan);
  const votingUnlocked = canVote && (!requireQrScan || !!scannedQrToken);
  const picked = votingUnlocked
    ? candidates.find((c) => c.id === openId)
    : undefined;

  // Selama animasi, baris yang diketuk tetap di bawah jempol walau baris di atasnya
  // menutup. Setelah itu halaman bergeser secukupnya agar panel kirim ikut terlihat,
  // tanpa mendorong kepala kartu keluar layar.
  const panel = useRef<HTMLDivElement>(null);
  const anchor = useRef<{ el: HTMLElement; top: number } | null>(null);
  useLayoutEffect(() => {
    const a = anchor.current;
    anchor.current = null;
    if (!a) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = 0;
    const stop = () => cancelAnimationFrame(frame);
    const step = () => {
      const t = calm ? 1 : Math.min(1, (performance.now() - start) / SLIDE_MS);
      window.scrollBy({
        top: a.el.getBoundingClientRect().top - a.top,
        behavior: "instant",
      });
      if (openId) {
        const from = window.scrollY;
        (panel.current ?? a.el).scrollIntoView({
          block: "nearest",
          behavior: "instant",
        });
        const limit = parseFloat(getComputedStyle(a.el).scrollMarginTop);
        if (a.el.getBoundingClientRect().top < limit) {
          a.el.scrollIntoView({ block: "start", behavior: "instant" });
        }
        const eased = 1 - (1 - t) ** 3;
        window.scrollTo({
          top: from + (window.scrollY - from) * eased,
          behavior: "instant",
        });
      }
      if (t < 1) frame = requestAnimationFrame(step);
    };
    step();
    // Jangan melawan pengguna yang mulai menggulir.
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    return () => {
      stop();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
    };
  }, [openId]);

  const toggle = (id: string, el: HTMLElement | null) => {
    if (el) anchor.current = { el, top: el.getBoundingClientRect().top };
    setOpenId((prev) => (prev === id ? null : id));
  };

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

  const rows = candidates.map((c) => (
    <BallotRow
      key={c.id}
      candidate={c}
      open={openId === c.id}
      canVote={votingUnlocked}
      onToggle={(el) => toggle(c.id, el)}
    />
  ));

  const rules = [
    {
      icon: IconTrophy,
      text: `${memberWinnerRuleLabel[election.winnerRule] ?? election.winnerRule} menang.`,
    },
    {
      icon: IconEyeOff,
      text: "Pilihanmu rahasia. Yang dicatat hanya bahwa kamu sudah memilih.",
    },
    { icon: IconLock, text: "Suara yang sudah dikirim tidak bisa diubah." },
  ];

  return (
    <div>
      {canVote && requireQrScan && !scannedQrToken && (
        <div className="mb-5 flex flex-col gap-3 rounded-2xl border-2 border-landing-border bg-landing-surface/75 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-1">
            <p className="flex items-center gap-2 text-sm font-semibold text-landing-fg">
              <IconQrcode className="size-4 shrink-0 text-landing-lamp-glow" aria-hidden />
              Scan QR di panggung untuk mulai memilih
            </p>
            <p className="text-xs text-landing-cream-muted">
              Hak pilih kamu sudah terverifikasi. Saat giliranmu di panggung,
              scan QR dinamis di layar KPU untuk membuka pilihan calon.
            </p>
          </div>
          <Button
            className="min-h-11 shrink-0 rounded-full border-landing-burgundy bg-landing-burgundy px-5 text-landing-cream hover:bg-landing-burgundy-hover"
            onClick={() => setScannerOpen(true)}
          >
            <IconQrcode className="size-4" aria-hidden />
            Scan QR Pemilu
          </Button>
        </div>
      )}

      {canVote && requireQrScan && scannedQrToken && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-success/40 bg-landing-surface/75 px-4 py-3">
          <p className="flex items-center gap-2 text-sm font-medium text-landing-fg">
            <IconCircleCheck
              className="size-4 shrink-0 text-success"
              aria-hidden
            />
            QR terverifikasi — silakan pilih calon di bawah
          </p>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setScannerOpen(true)}
            className="rounded-full border-landing-border bg-landing-bg/70 text-landing-fg hover:border-landing-fg/25"
          >
            <IconQrcode className="size-4" aria-hidden />
            Scan ulang
          </Button>
        </div>
      )}

      <h2 className="font-display text-xl font-medium leading-snug tracking-[-0.015em] text-landing-fg">
        {votingUnlocked ? "Pilih satu calon" : "Calon ketua"}
      </h2>
      <p className="mt-1 text-sm leading-normal text-landing-cream-muted">
        {votingUnlocked
          ? "Ketuk kartu untuk memilih dan membaca programnya. Ketuk lagi untuk batal."
          : "Ketuk kartu untuk membaca programnya."}
      </p>

      {votingUnlocked ? (
        <fieldset className="mt-4 space-y-3 [overflow-anchor:none]">
          <legend className="sr-only">Pilih satu calon ketua</legend>
          {rows}
        </fieldset>
      ) : (
        <div className="mt-4 space-y-3 [overflow-anchor:none]">{rows}</div>
      )}

      {votingUnlocked && (
        <div
          ref={panel}
          className={cn(
            CLEAR_NAV,
            "mt-3 flex min-h-17 flex-wrap items-center justify-end gap-2 rounded-2xl border-2 border-landing-border bg-landing-surface/80 py-3 pr-3 pl-4",
          )}
        >
          <div className="min-w-28 flex-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-landing-cream-muted">
              {picked ? "Belum terkirim" : "Pilihanmu"}
            </p>
            <p
              className={cn(
                "text-sm leading-snug sm:text-[0.9375rem]",
                picked
                  ? "font-semibold text-landing-fg"
                  : "text-landing-cream-muted",
              )}
            >
              {picked ? `${picked.number}. ${picked.name}` : "Belum ada"}
            </p>
          </div>
          {picked && (
            <Button
              variant="ghost"
              className="h-11 rounded-full px-4 text-landing-cream-muted hover:text-landing-fg sm:h-11"
              disabled={castVote.isPending}
              onClick={() => {
                document
                  .querySelector<HTMLInputElement>("input[name=calon]:checked")
                  ?.focus({ preventScroll: true });
                setOpenId(null);
              }}
            >
              Batal
            </Button>
          )}
          <ConfirmStatusDialog
            title={
              picked ? `Pilih nomor ${picked.number}, ${picked.name}?` : ""
            }
            description="Suara langsung dikirim dan tidak bisa diubah."
            triggerLabel="Kirim suara"
            triggerSize="default"
            triggerClassName={cn(
              "h-11 rounded-full px-5 sm:h-11",
              picked &&
                "border-landing-burgundy bg-landing-burgundy text-landing-cream hover:bg-landing-burgundy-hover",
            )}
            confirmLabel="Ya, kirim suara"
            cancelLabel="Belum"
            disabled={!picked}
            isPending={castVote.isPending}
            onConfirm={handleVote}
          />
        </div>
      )}

      <div className="mt-6">
        <InfoList items={rules} />
      </div>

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

function BallotRow({
  candidate: c,
  open,
  canVote,
  onToggle,
}: {
  candidate: TCandidate;
  open: boolean;
  canVote: boolean;
  onToggle: (el: HTMLElement | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const panelId = `calon-${c.id}-detail`;
  const details = [
    { label: "Misi", value: c.mission },
    { label: "Program kerja", value: c.program },
    { label: "Latar belakang", value: c.bio },
  ].filter((d) => !isRichTextEmpty(d.value));

  const summary = (
    <>
      <span
        aria-hidden
        className={cn(
          "w-8 shrink-0 font-display text-[2.25rem] leading-none font-normal tracking-tight tabular-nums transition-colors duration-150",
          open && canVote ? "text-landing-burgundy" : "text-landing-fg",
        )}
      >
        {c.number}
      </span>
      <span className="min-w-0 flex-1">
        <span className="sr-only">Nomor {c.number}, </span>
        <span className="block font-display text-lg font-medium leading-snug text-landing-fg">
          {c.name}
        </span>
        {c.wakilName && (
          <span className="block text-xs text-landing-cream-muted sm:text-sm">
            bersama {c.wakilName}
          </span>
        )}
        <span className="mt-1 block text-sm leading-relaxed whitespace-pre-wrap text-landing-fg-soft">
          {c.vision || "Belum mengisi visi."}
        </span>
      </span>
      {c.imageKey && (
        <Image
          src={candidateAssetUrl(c.imageKey)}
          alt=""
          width={56}
          height={56}
          className="size-14 shrink-0 rounded-xl border border-landing-border object-cover"
        />
      )}
      {canVote ? (
        <span
          aria-hidden
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-150",
            open
              ? "border-landing-burgundy bg-landing-burgundy text-landing-cream"
              : "border-landing-border bg-landing-bg/60",
          )}
        >
          {open && <IconCheck className="size-4" stroke={3} />}
        </span>
      ) : (
        <IconChevronDown
          aria-hidden
          className={cn(
            "size-5 shrink-0 text-landing-cream-muted transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      )}
    </>
  );

  const rowClass =
    "flex w-full cursor-pointer touch-manipulation items-start gap-3 rounded-2xl p-4 text-left select-none active:bg-landing-bg/60";

  return (
    <div
      ref={ref}
      className={cn(
        CLEAR_NAV,
        "scroll-mt-4 rounded-2xl border-2 bg-landing-surface/75 transition-colors duration-150 md:scroll-mt-20",
        // Garis fokus mengelilingi seluruh kartu, bukan hanya kepalanya.
        "outline-offset-2 has-[input:focus-visible,button:focus-visible]:outline-2 has-[input:focus-visible,button:focus-visible]:outline-landing-lamp-glow",
        open && canVote
          ? "border-landing-burgundy ring-1 ring-landing-burgundy"
          : "border-landing-border hover:border-landing-fg/30",
      )}
    >
      {canVote ? (
        <label className={rowClass}>
          <input
            type="radio"
            name="calon"
            value={c.id}
            checked={open}
            onChange={() => onToggle(ref.current)}
            // Radio terpilih tidak memicu onChange, jadi batal lewat onClick.
            onClick={() => open && onToggle(ref.current)}
            onKeyDown={(e) => {
              if (e.key !== " " || !open) return;
              e.preventDefault();
              onToggle(ref.current);
            }}
            className="sr-only"
          />
          {summary}
        </label>
      ) : (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => onToggle(ref.current)}
          className={cn(rowClass, "outline-none")}
        >
          {summary}
        </button>
      )}

      <div id={panelId} inert={!open} className={slide(open)}>
        <div className="min-h-0 overflow-hidden">
          <div className="mx-4 space-y-4 border-t border-landing-border py-4">
            {details.map((d) => (
              <div key={d.label}>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-landing-lamp-glow">
                  {d.label}
                </h3>
                <RichTextContent
                  html={toRichTextHtml(d.value)}
                  className="mt-1 text-sm text-landing-fg-soft"
                />
              </div>
            ))}
            {details.length === 0 && (
              <p className="text-sm text-landing-cream-muted">
                Belum mengisi misi dan program kerja.
              </p>
            )}
            {c.proposalFileKey && (
              <a
                href={candidateAssetUrl(c.proposalFileKey)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Buka proposal ${c.name} (PDF, tab baru)`}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-landing-lamp-glow underline underline-offset-4 hover:text-landing-fg"
              >
                <IconDownload className="size-4" aria-hidden />
                Proposal (PDF)
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
