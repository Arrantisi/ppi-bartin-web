-- Dukungan QR dinamis di panggung dan sinkronisasi daftar pemilih dari Google Sheet.
ALTER TABLE "election"
  ADD COLUMN IF NOT EXISTS "requireQrScan" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "qrSecret" TEXT,
  ADD COLUMN IF NOT EXISTS "voterSheetId" TEXT,
  ADD COLUMN IF NOT EXISTS "voterSheetRange" TEXT;
