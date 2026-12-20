export const ELECTION_QR_PREFIX = "ppibartin:vote";

/** Interval rotasi QR dinamis di layar KPU (detik). */
export const ELECTION_QR_ROTATION_SECONDS = 30;

/**
 * Jumlah bucket mundur yang masih diterima saat `castVote`.
 * 10 bucket × 30 detik = 5 menit masa berlaku sejak QR di-scan di panggung,
 * cukup untuk memilih calon tanpa bisa dipakai ulang berjam-jam kemudian.
 */
export const ELECTION_QR_MAX_PAST_BUCKETS = 10;

/** Toleransi selisih jam server/klien (1 bucket = 30 detik ke depan). */
export const ELECTION_QR_MAX_FUTURE_BUCKETS = 1;

export type TParsedElectionQr = {
  electionId: string;
  bucket: number;
  signature: string;
};

export function getElectionQrBucket(
  nowMs: number = Date.now(),
  rotationSeconds: number = ELECTION_QR_ROTATION_SECONDS,
): number {
  return Math.floor(nowMs / 1000 / rotationSeconds);
}

export function getElectionQrExpiresAt(
  bucket: number,
  rotationSeconds: number = ELECTION_QR_ROTATION_SECONDS,
): Date {
  return new Date((bucket + 1) * rotationSeconds * 1000);
}

export function formatElectionQrToken(
  electionId: string,
  bucket: number,
  signature: string,
): string {
  return `${ELECTION_QR_PREFIX}:${electionId}:${bucket}:${signature}`;
}

/**
 * Parse payload QR `ppibartin:vote:<electionId>:<bucket>:<sig>`.
 * Pure & aman dipanggil di browser untuk validasi instan (0 ms) saat scan.
 */
export function parseElectionQrToken(raw: string): TParsedElectionQr | null {
  const trimmed = raw.trim();
  if (!trimmed.startsWith(`${ELECTION_QR_PREFIX}:`)) return null;

  const rest = trimmed.slice(ELECTION_QR_PREFIX.length + 1);
  const parts = rest.split(":");
  if (parts.length !== 3) return null;

  const [electionId, bucketStr, signature] = parts;
  if (!electionId || !bucketStr || !signature) return null;
  if (!/^\d+$/.test(bucketStr)) return null;
  if (!/^[a-f0-9]{16,64}$/i.test(signature)) return null;

  const bucket = Number(bucketStr);
  if (!Number.isSafeInteger(bucket) || bucket < 0) return null;

  return { electionId, bucket, signature: signature.toLowerCase() };
}

/**
 * Validasi cepat di sisi klien (tanpa network call):
 * pastikan QR adalah QR pemilu PPI Bartin dan milik pemilihan yang sedang dibuka.
 */
export function isElectionQrFormatValidForElection(
  raw: string,
  electionId: string,
): boolean {
  const parsed = parseElectionQrToken(raw);
  return parsed !== null && parsed.electionId === electionId;
}

export function isElectionQrBucketWithinWindow(
  bucket: number,
  nowMs: number = Date.now(),
  rotationSeconds: number = ELECTION_QR_ROTATION_SECONDS,
): boolean {
  const currentBucket = getElectionQrBucket(nowMs, rotationSeconds);
  return (
    bucket >= currentBucket - ELECTION_QR_MAX_PAST_BUCKETS &&
    bucket <= currentBucket + ELECTION_QR_MAX_FUTURE_BUCKETS
  );
}
