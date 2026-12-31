"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { IconQrcode } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { BallotBox, BallotOption, LockedBallot } from "@/features/pemilihan-ketua/ballot-paper";
import { optionWord, OptionsGuide } from "@/features/pemilihan-ketua/options-guide";
import { mastheadSize, SECTION_OFFSET, Wave } from "@/features/pemilihan-ketua/poster";
import { PaperSeam, RulesPoster, SeamOver, type TFact } from "@/features/pemilihan-ketua/rules-poster";
import { ThinkPoster } from "@/features/pemilihan-ketua/think-poster";
import { dropCurtain } from "@/features/pemilihan-ketua/vote-curtain";
import { VoteConfirmDialog } from "@/features/pemilihan-ketua/vote-confirm-dialog";
import { useCastVote } from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import type { TElectionWithCandidates } from "@/types/pemilihan-ketua";
import {
  electionDay,
  memberResultVisibilityNote,
  memberVoterScopeNote,
  memberWinnerRuleLabel,
  soleCandidate,
} from "@/utils/pemilihan-ketua";

const ElectionQrScanner = dynamic(
  () => import("@/features/pemilihan-ketua/election-qr-scanner"),
  { ssr: false },
);

/** Pengenalan semua pilihan, lalu poster jeda dan surat suara bila anggota masih bisa memilih. */
export function Ballot({
  election,
  canVote,
  ticketPanel,
}: {
  election: Pick<
    TElectionWithCandidates,
    | "id"
    | "slug"
    | "period"
    | "candidates"
    | "openAt"
    | "closeAt"
    | "requireQrScan"
  >;
  canVote: boolean;
  ticketPanel?: ReactNode;
}) {
  return (
    <>
      <OptionsGuide candidates={election.candidates} period={election.period} joined={canVote} />
      {canVote && (
        <>
          <SeamOver />
          <ThinkPoster />
          {/* Dasar poster merahnya ditutup gelombang krem, sama seperti poster pilihan. */}
          <div className="relative z-1 h-0">
            <Wave viewBox="0 0 100 9" d="M0 2C16 7 34 8 52 4C70 0 86 0 100 5V10H0Z" className="lapis-bawah bottom-0" />
          </div>
          <PaperSeam />
          <VotingForm election={election} />
        </>
      )}
    </>
  );
}

/** Aturan memilih dan jadwalnya. */
export function BallotRules({
  election: e,
}: {
  election: Pick<
    TElectionWithCandidates,
    | "description"
    | "winnerRule"
    | "quorumPercent"
    | "openAt"
    | "closeAt"
    | "candidates"
    | "voterScope"
    | "resultVisibility"
    | "requireQrScan"
  >;
}) {
  const day = (title: string, value: Date | string): TFact => ({
    title,
    big: format(new Date(value), "d MMM", { locale: idLocale }),
    note: format(new Date(value), "'Pukul' HH.mm"),
  });
  const schedule: TFact[] = [];
  const oneDay = electionDay(e.openAt, e.closeAt);
  if (oneDay) {
    schedule.push(
      { title: "Hari memilih", big: oneDay.short, note: oneDay.date },
      { title: "Satu hari saja", note: oneDay.hours ? `Pukul ${oneDay.hours}.` : "Jam buka dan tutupnya menyusul." },
    );
  } else {
    if (e.openAt) schedule.push(day("Voting dibuka", e.openAt));
    if (e.closeAt) schedule.push(day("Batas memilih", e.closeAt));
  }

  const result: TFact[] = [
    {
      title: "Penentu pemenang",
      note: `${memberWinnerRuleLabel[e.winnerRule] ?? e.winnerRule} menang. Kalau jumlah suaranya sama, sistem tidak menetapkan pemenang.`,
    },
    {
      title: "Kapan hasilnya keluar",
      note: `${memberResultVisibilityNote[e.resultVisibility] ?? ""} Yang ditampilkan jumlah suara, bukan siapa memilih apa.`.trim(),
    },
  ];
  if (e.quorumPercent != null) {
    result.push({ title: "Kuorum", big: `${e.quorumPercent}%`, note: "dari pemilih terdaftar perlu memberi suara." });
  }

  return (
    <RulesPoster
      lead={e.description || "Baca profil calon, pilih satu di surat suara, lalu kirim."}
      schedule={schedule}
      voting={[
        {
          title: "Satu orang, satu suara",
          note: "Suara yang sudah dikirim tidak bisa diubah.",
        },
        {
          title: "Nama terpisah dari pilihan",
          note: "Hasil hanya menampilkan jumlah suara.",
        },
      ]}
      eligibility={`${memberVoterScopeNote[e.voterScope] ?? ""} Nomor öğrenci harus terisi dan email sudah terverifikasi.`.trim()}
      help="Belum memilih, tapi surat suara tidak muncul? Cek profilmu dulu. Kalau datanya sudah benar, hubungi pengurus."
      steps={[
        { title: "Baca", note: "Kenali setiap pilihan, lalu baca visi dan misinya." },
        { title: "Pilih", note: `${e.requireQrScan ? "Scan QR di layar panitia, lalu ketuk" : "Ketuk"} satu pilihan di surat suara. Sebelum dikirim, kamu masih bisa ganti.` },
        { title: "Kirim", note: "Tekan Kirim suara, periksa sekali lagi, lalu konfirmasi." },
      ]}
      record={{
        title: "Yang dicatat sistem",
        note: "Sistem mencatat bahwa kamu sudah memilih, supaya tidak ada yang memilih dua kali. Pilihanmu disimpan terpisah, tanpa nama.",
      }}
      result={result}
    />
  );
}

function VotingForm({
  election,
}: {
  election: Pick<TElectionWithCandidates, "id" | "slug" | "period" | "candidates" | "openAt" | "closeAt" | "requireQrScan">;
}) {
  const router = useRouter();
  const castVote = useCastVote();
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [qrToken, setQrToken] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const locked = election.requireQrScan && !qrToken;
  const picked = election.candidates.find((c) => c.id === pickedId);
  const oneDay = electionDay(election.openAt, election.closeAt);
  const deadline = oneDay
    ? `Memilih hanya ${oneDay.date}${oneDay.hours ? `, pukul ${oneDay.hours}` : ""}. `
    : election.closeAt &&
      `Batas memilih ${format(new Date(election.closeAt), "d MMMM yyyy 'pukul' HH.mm", { locale: idLocale })}. `;
  // Lawan kotak kosong tidak perlu nomor.
  const showNumber = !soleCandidate(election.candidates);
  const words = election.candidates.map((c) => optionWord(c, election.candidates));
  const wordSize = Math.min(...words.map((word) => mastheadSize(word)));

  const handleVote = async () => {
    if (!picked) return;
    try {
      const result = await castVote.mutateAsync({
        electionId: election.id,
        candidateId: picked.id,
        qrToken: qrToken ?? undefined,
      });
      if (result.success) {
        setSent(true);
        await dropCurtain();
        router.push(`/home/pemilihan/${election.slug}/terima-kasih`);
      } else if (result.error?.toLowerCase().includes("qr")) {
        // QR-nya kedaluwarsa atau ditolak: pilihannya tetap, tinggal scan ulang.
        setQrToken(null);
      }
    } catch {
      // Notifikasi error sudah ditangani oleh useCastVote.
    }
  };

  return (
    <section id="surat-suara" className={cn("@container font-profil", SECTION_OFFSET)}>
      <BallotBox
        title="Pilih satu"
        titleId="judul-surat-suara"
        period={election.period}
        ready={!locked && !!picked}
        intro={
          <>
            <p className="mt-1 text-[max(1.125rem,3.6cqw)] leading-snug font-bold text-pretty">
              {locked ? "Scan QR di layar panitia untuk membuka surat suara." : "Ketuk satu pilihan, lalu tekan Kirim suara."}
            </p>
            <p className="text-base">
              Belum yakin?{" "}
              <a
                href="#visi-misi"
                className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                Baca visi misi dulu
              </a>
            </p>
          </>
        }
        options={
          locked ? (
            <LockedBallot />
          ) : (
            <fieldset
              aria-labelledby="judul-surat-suara"
              className="grid grid-cols-2 gap-x-[4cqw] gap-y-8"
            >
              {election.candidates.map((c, i) => (
                <BallotOption
                  key={c.id}
                  candidate={c}
                  word={words[i]}
                  wordSize={wordSize}
                  showNumber={showNumber}
                  picked={c.id === pickedId}
                  dimmed={!!pickedId && c.id !== pickedId}
                  onToggle={() => setPickedId(c.id === pickedId ? null : c.id)}
                />
              ))}
            </fieldset>
          )
        }
      >
        {locked ? (
          <>
            <p className="mb-4 flex min-h-20 flex-col justify-center text-center text-lg leading-snug font-bold text-balance">
              Surat suara terkunci
              <span className="block text-base font-normal">Scan QR saat giliranmu tiba.</span>
            </p>
            <Button
              className="h-16 w-full font-poster font-sampul! leading-none uppercase sm:h-20"
              onClick={() => setScanning(true)}
            >
              <IconQrcode className="size-7 opacity-100!" aria-hidden />
              Scan QR
            </Button>
          </>
        ) : (
          <>
            {/* Tingginya tetap, supaya tombol kirim tidak bergeser saat memilih. */}
            <p
              key={sent ? "terkirim" : pickedId}
              className="tempel mb-4 flex min-h-20 flex-col justify-center text-center text-lg leading-snug font-bold text-balance"
            >
              {sent ? "Suaramu terkirim" : picked ? `Pilihanmu: ${picked.name}` : "Belum ada pilihan"}
              <span className="block text-base font-normal">
                {sent
                  ? "Terima kasih sudah ikut memilih."
                  : picked
                    ? "Belum terkirim. Tekan Kirim suara."
                    : "Ketuk salah satu gambar di surat suara."}
              </span>
            </p>
            <VoteConfirmDialog
              picked={picked}
              sent={sent}
              isPending={castVote.isPending}
              onConfirm={handleVote}
            />
          </>
        )}
        <p className="mt-3 text-center text-base">
          {deadline}
          Suara yang sudah dikirim tidak bisa diubah.
        </p>
      </BallotBox>

      <div aria-live="polite" className="sr-only">
        {qrToken && !picked && "QR cocok. Surat suara terbuka."}
        {!locked && picked && !sent && `${picked.name} dipilih. Suara belum terkirim.`}
      </div>

      {election.requireQrScan && (
        <ElectionQrScanner
          open={scanning}
          electionId={election.id}
          onClose={() => setScanning(false)}
          onScanned={(token) => {
            setQrToken(token);
            setScanning(false);
          }}
        />
      )}
    </section>
  );
}
