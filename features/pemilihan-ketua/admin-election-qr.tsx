"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  IconAlertTriangle,
  IconArrowLeft,
  IconMaximize,
  IconMinimize,
  IconQrcode,
  IconRefresh,
  IconShieldCheck,
} from "@tabler/icons-react";

import {
  useElectionAdminBasePath,
  useElectionBySlug,
  useElectionQrToken,
} from "@/hooks/use-pemilihan-ketua";
import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { electionStatusClass, electionStatusLabel } from "@/utils/pemilihan-ketua";
import { cn } from "@/lib/utils";

const AdminElectionQrPage = () => {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const basePath = useElectionAdminBasePath();

  const { data: election, isLoading: loadingElection } =
    useElectionBySlug(slug);
  const electionId = election?.id ?? "";

  const {
    data: qrResponse,
    isLoading: loadingQr,
    isFetching: fetchingQr,
    refetch,
  } = useElectionQrToken(electionId, !!electionId);

  const qrData = qrResponse?.success ? qrResponse.data : null;
  const qrError =
    qrResponse && !qrResponse.success ? qrResponse.error : undefined;

  const [nowMs, setNowMs] = useState(() => Date.now());
  const [stageMode, setStageMode] = useState(false);
  const lastRefetchBucketRef = useRef<number | null>(null);

  // Tick setiap 250ms untuk countdown dan progress bar yang halus.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 250);
    return () => window.clearInterval(timer);
  }, []);

  // Auto-refresh tepat saat bucket QR habis masa rotasinya.
  useEffect(() => {
    if (!qrData) return;
    const expiresMs = new Date(qrData.expiresAt).getTime();
    if (nowMs >= expiresMs && lastRefetchBucketRef.current !== qrData.bucket) {
      lastRefetchBucketRef.current = qrData.bucket;
      void refetch();
    }
  }, [nowMs, qrData, refetch]);

  // Tekan Escape untuk keluar dari mode panggung.
  useEffect(() => {
    if (!stageMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStageMode(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stageMode]);

  const rotationSeconds = qrData?.rotationSeconds ?? 30;
  const remainingMs = qrData
    ? Math.max(0, new Date(qrData.expiresAt).getTime() - nowMs)
    : 0;
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const progressPercent = Math.min(
    100,
    Math.max(0, (remainingMs / (rotationSeconds * 1000)) * 100),
  );

  if (loadingElection) {
    return (
      <AdminManagementShell
        title="QR Pemilu"
        description="Memuat QR dinamis pemilihan..."
      >
        <Skeleton className="h-96 w-full rounded-xl" />
      </AdminManagementShell>
    );
  }

  if (!election) {
    return (
      <AdminManagementShell
        title="QR Pemilu"
        description="Pemilihan tidak ditemukan."
      >
        <Link
          href={basePath}
          className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
        >
          <IconArrowLeft className="size-4" aria-hidden />
          Kembali ke daftar pemilihan
        </Link>
      </AdminManagementShell>
    );
  }

  const qrContent = (
    <div className="flex flex-col items-center gap-5 text-center">
      {loadingQr && !qrData ? (
        <Skeleton className="size-72 rounded-2xl" />
      ) : qrError ? (
        <div className="max-w-md space-y-3 rounded-xl border border-danger/30 bg-card p-6">
          <p className="text-sm font-medium text-danger">{qrError}</p>
          <Button size="sm" variant="outline" onClick={() => void refetch()}>
            <IconRefresh className="size-4" aria-hidden />
            Coba lagi
          </Button>
        </div>
      ) : qrData ? (
        <>
          <div className="rounded-2xl border border-border bg-white p-5">
            <QRCodeSVG
              value={qrData.token}
              size={stageMode ? 340 : 280}
              level="M"
              marginSize={2}
              bgColor="#ffffff"
              fgColor="#000000"
              title={`QR Pemilu ${election.title}`}
            />
          </div>

          <div className="w-full max-w-xs space-y-2">
            <div className="flex items-center justify-between text-xs text-text-secondary">
              <span className="inline-flex items-center gap-1.5">
                <IconShieldCheck className="size-4 text-success" aria-hidden />
                QR Dinamis Aktif
              </span>
              <span className="font-mono font-medium text-text-primary">
                {fetchingQr ? "Memperbarui..." : `${remainingSeconds} dtk`}
              </span>
            </div>
            <Progress value={progressPercent} />
            <p className="text-xs text-text-secondary">
              QR berganti otomatis setiap {rotationSeconds} detik. Setelah
              dipindai, pemilih punya waktu 5 menit untuk menyelesaikan pilihan.
            </p>
          </div>
        </>
      ) : null}
    </div>
  );

  if (stageMode) {
    return (
      <div
        className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-bg p-6 sm:p-10"
        role="dialog"
        aria-modal="true"
        aria-label={`Layar QR Panggung ${election.title}`}
      >
        <div className="flex w-full max-w-4xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-wide text-text-secondary uppercase">
              Layar Panggung KPU · PPI Bartin
            </p>
            <h1 className="truncate text-xl font-semibold text-text-primary sm:text-2xl">
              {election.title}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={cn(electionStatusClass[election.status])}
            >
              {electionStatusLabel[election.status] ?? election.status}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStageMode(false)}
            >
              <IconMinimize className="size-4" aria-hidden />
              Keluar layar penuh
            </Button>
          </div>
        </div>

        <div className="my-auto flex flex-col items-center gap-4 py-6">
          {qrContent}
          <p className="max-w-md text-center text-sm text-text-secondary">
            Buka halaman pemilu di HP Anda, tekan{" "}
            <strong className="text-text-primary">Scan QR Pemilu</strong>, lalu
            arahkan kamera ke QR di layar ini.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-text-disabled">
          <span>Tekan Esc untuk keluar dari mode layar penuh</span>
        </div>
      </div>
    );
  }

  return (
    <AdminManagementShell
      title={`QR Pemilu: ${election.title}`}
      description="Tampilkan QR dinamis ini di panggung untuk dipindai pemilih sebelum memilih."
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`${basePath}/${slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            <IconArrowLeft className="size-4" aria-hidden />
            Kembali ke detail pemilihan
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className={cn(electionStatusClass[election.status])}
            >
              {electionStatusLabel[election.status] ?? election.status}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => void refetch()}
              disabled={fetchingQr}
            >
              <IconRefresh
                className={fetchingQr ? "size-4 animate-spin" : "size-4"}
                aria-hidden
              />
              Perbarui QR
            </Button>
            <Button size="sm" onClick={() => setStageMode(true)}>
              <IconMaximize className="size-4" aria-hidden />
              Mode layar penuh
            </Button>
          </div>
        </div>

        {!election.requireQrScan && (
          <div className="flex items-start gap-3 rounded-xl border border-warning/40 bg-card p-4 text-sm">
            <IconAlertTriangle
              className="mt-0.5 size-4 shrink-0 text-warning"
              aria-hidden
            />
            <div className="space-y-1">
              <p className="font-medium text-text-primary">
                Mode wajib scan QR belum diaktifkan pada pemilihan ini
              </p>
              <p className="text-xs text-text-secondary">
                Saat ini pemilih masih bisa memilih tanpa memindai QR. Aktifkan{" "}
                <strong>Wajib scan QR di lokasi (panggung)</strong> di halaman{" "}
                <Link
                  href={`${basePath}/${slug}/edit`}
                  className="underline hover:text-text-primary"
                >
                  Edit pemilihan
                </Link>{" "}
                bila ingin mewajibkan pemindaian QR.
              </p>
            </div>
          </div>
        )}

        {election.status !== "OPEN" && (
          <div className="flex items-start gap-3 rounded-xl border border-info/40 bg-card p-4 text-sm">
            <IconQrcode
              className="mt-0.5 size-4 shrink-0 text-info"
              aria-hidden
            />
            <p className="text-xs text-text-secondary">
              Status pemilihan saat ini{" "}
              <strong className="text-text-primary">
                {electionStatusLabel[election.status] ?? election.status}
              </strong>
              . Pastikan status sudah diubah ke <strong>Dibuka</strong> sebelum
              pemilih mulai memindai QR di panggung.
            </p>
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IconQrcode className="size-4 text-accent" aria-hidden />
              QR Code Panggung
            </CardTitle>
          </CardHeader>
          <CardContent className="py-8">{qrContent}</CardContent>
        </Card>
      </div>
    </AdminManagementShell>
  );
};

export default AdminElectionQrPage;
