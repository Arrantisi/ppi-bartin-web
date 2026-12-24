"use client";

import { useState } from "react";
import {
  IconAlertTriangle,
  IconCheck,
  IconRefresh,
  IconTableImport,
} from "@tabler/icons-react";

import { useSyncVotersFromGoogleSheet } from "@/hooks/use-pemilihan-ketua";
import type { TSyncVotersSheetResult } from "@/types/pemilihan-ketua";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type TAdminSheetSyncCardProps = {
  electionId: string;
  electionStatus: string;
  voterScope: string;
  initialSheetId?: string | null;
  initialSheetRange?: string | null;
};

export function AdminSheetSyncCard({
  electionId,
  electionStatus,
  voterScope,
  initialSheetId,
  initialSheetRange,
}: TAdminSheetSyncCardProps) {
  const syncSheet = useSyncVotersFromGoogleSheet();

  const [sheetUrlOrId, setSheetUrlOrId] = useState(initialSheetId ?? "");
  const [sheetRange, setSheetRange] = useState(initialSheetRange ?? "");
  const [replaceExisting, setReplaceExisting] = useState(true);
  const [lastResult, setLastResult] = useState<TSyncVotersSheetResult | null>(
    null,
  );

  const isClosed =
    electionStatus === "CLOSED" ||
    electionStatus === "PUBLISHED" ||
    electionStatus === "ARCHIVED";
  const isOpenNonCustom = electionStatus === "OPEN" && voterScope !== "CUSTOM";
  const disabled = isClosed || isOpenNonCustom || syncSheet.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sheetUrlOrId.trim()) return;
    const res = await syncSheet.mutateAsync({
      electionId,
      sheetUrlOrId: sheetUrlOrId.trim(),
      sheetRange: sheetRange.trim() || undefined,
      replaceExisting,
    });
    if (res?.success && res.data) {
      setLastResult(res.data);
    }
  };

  return (
    <Card className="rounded-2xl border border-landing-border bg-landing-surface/75 shadow-none">
      <CardHeader className="flex flex-row items-center justify-between gap-2 border-b border-landing-border pb-3">
        <CardTitle className="flex items-center gap-2 font-display text-lg font-medium text-landing-fg">
          <IconTableImport
            className="size-4 text-landing-lamp-glow"
            aria-hidden
          />
          Sinkronkan pemilih dari Google Sheet
        </CardTitle>
        <Badge variant="outline" className="border-info/40 text-info">
          Google Form / Sheet
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-landing-cream-muted">
          Tarik daftar pendaftar dari Google Sheet hasil Google Form KPU. Sistem
          otomatis mencocokkan berdasarkan{" "}
          <strong className="text-landing-fg">Nomor Siswa</strong> atau{" "}
          <strong className="text-landing-fg">Nama</strong> ke akun web PPI
          Bartin yang sudah terverifikasi, lalu mengatur cakupan ke{" "}
          <strong className="text-landing-fg">Daftar pemilih kustom</strong>.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="voter-sheet-url">
                URL atau ID Google Sheet
              </FieldLabel>
              <Input
                id="voter-sheet-url"
                value={sheetUrlOrId}
                onChange={(e) => setSheetUrlOrId(e.target.value)}
                placeholder="https://docs.google.com/spreadsheets/d/..."
                disabled={disabled}
                required
              />
              <FieldDescription>
                Pastikan Google Sheet sudah dibagikan (Viewer) ke akun Service
                Account PPI Bartin.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel htmlFor="voter-sheet-range">
                Nama tab / range (opsional)
              </FieldLabel>
              <Input
                id="voter-sheet-range"
                value={sheetRange}
                onChange={(e) => setSheetRange(e.target.value)}
                placeholder="Kosongkan untuk tab pertama (mis. Form Responses 1!A:F)"
                disabled={disabled}
              />
              <FieldDescription>
                Header baris pertama harus memuat kolom Nomor Siswa dan/atau
                Nama.
              </FieldDescription>
            </Field>
          </div>

          <label
            htmlFor="voter-sheet-replace"
            className="flex cursor-pointer items-start gap-3 rounded-xl border border-landing-border bg-landing-bg/60 p-3.5 transition-colors hover:bg-landing-bg/80"
          >
            <Checkbox
              id="voter-sheet-replace"
              checked={replaceExisting}
              onCheckedChange={(v) => setReplaceExisting(Boolean(v))}
              disabled={disabled}
              className="mt-0.5 size-5 shrink-0"
            />
            <div className="space-y-0.5">
              <p className="text-sm font-medium text-landing-fg">
                Samakan daftar pemilih persis dengan Google Sheet
              </p>
              <p className="text-xs text-landing-cream-muted">
                Hapus pemilih kustom lain yang tidak ada di Sheet (pemilih yang
                sudah memilih tidak akan dihapus). Matikan jika hanya ingin
                menambahkan tanpa menghapus daftar lama.
              </p>
            </div>
          </label>

          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={disabled || !sheetUrlOrId.trim()}
              className="w-full rounded-full border-landing-burgundy bg-landing-burgundy px-5 text-landing-cream hover:bg-landing-burgundy-hover sm:w-auto"
            >
              <IconRefresh
                className={
                  syncSheet.isPending ? "size-4 animate-spin" : "size-4"
                }
                aria-hidden
              />
              {syncSheet.isPending
                ? "Menyinkronkan..."
                : "Sinkronkan Google Sheet"}
            </Button>
          </div>

          {isClosed && (
            <p className="text-xs text-landing-cream-muted/80">
              Sinkronisasi dikunci karena pemilihan sudah ditutup.
            </p>
          )}
          {isOpenNonCustom && (
            <p className="text-xs text-landing-cream-muted/80">
              Pemilihan sedang dibuka dengan cakupan selain kustom sehingga
              tidak bisa disinkronkan dari Google Sheet.
            </p>
          )}
        </form>

        {lastResult && (
          <div className="space-y-3 rounded-xl border border-landing-border bg-landing-bg/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-medium text-landing-fg">
                <IconCheck className="size-4 text-success" aria-hidden />
                Hasil sinkronisasi ({lastResult.resolvedRange})
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="outline" className="font-mono text-xs">
                  Total baris: {lastResult.totalSheetRows}
                </Badge>
                <Badge
                  variant="outline"
                  className="border-success/40 font-mono text-xs text-success"
                >
                  Cocok: {lastResult.matchedCount}
                </Badge>
                <Badge
                  variant="outline"
                  className="border-info/40 font-mono text-xs text-info"
                >
                  Baru: +{lastResult.addedCount}
                </Badge>
                {lastResult.removedCount > 0 && (
                  <Badge variant="outline" className="font-mono text-xs">
                    Dihapus: -{lastResult.removedCount}
                  </Badge>
                )}
                {lastResult.unmatchedRows.length > 0 && (
                  <Badge
                    variant="outline"
                    className="border-warning/40 font-mono text-xs text-warning"
                  >
                    Belum cocok: {lastResult.unmatchedRows.length}
                  </Badge>
                )}
              </div>
            </div>

            <p className="text-xs text-text-secondary">
              Cocok lewat Nomor Siswa:{" "}
              <span className="font-mono">{lastResult.matchedByNomorSiswa}</span>{" "}
              · Cocok lewat Nama:{" "}
              <span className="font-mono">{lastResult.matchedByName}</span>
              {lastResult.duplicateCount > 0 && (
                <>
                  {" "}
                  · Duplikat di sheet diabaikan:{" "}
                  <span className="font-mono">{lastResult.duplicateCount}</span>
                </>
              )}
            </p>

            {lastResult.unmatchedRows.length > 0 && (
              <div className="space-y-2 rounded-lg border border-warning/30 bg-card p-3">
                <div className="flex items-center gap-2 text-xs font-medium text-warning">
                  <IconAlertTriangle className="size-4 shrink-0" aria-hidden />
                  <span>
                    {lastResult.unmatchedRows.length} baris belum cocok dengan
                    akun web terverifikasi
                  </span>
                </div>
                <p className="text-xs text-text-secondary">
                  Pastikan anggota di bawah sudah membuat &amp; memverifikasi
                  akun web PPI Bartin dengan Nomor Siswa atau Nama yang sama:
                </p>
                <ul className="max-h-48 space-y-1 overflow-y-auto pr-1 text-xs">
                  {lastResult.unmatchedRows.map((row) => (
                    <li
                      key={`${row.rowNumber}-${row.nomorSiswa ?? ""}-${row.name ?? ""}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded border border-border px-2.5 py-1.5"
                    >
                      <span className="text-text-primary">
                        {row.name || "(Tanpa nama)"}
                      </span>
                      <span className="font-mono text-text-secondary">
                        Baris {row.rowNumber}
                        {row.nomorSiswa ? ` · ${row.nomorSiswa}` : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
