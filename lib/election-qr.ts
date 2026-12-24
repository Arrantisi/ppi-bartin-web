import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

import {
  ELECTION_QR_ROTATION_SECONDS,
  formatElectionQrToken,
  getElectionQrBucket,
  getElectionQrExpiresAt,
  isElectionQrBucketWithinWindow,
  parseElectionQrToken,
} from "../utils/election-qr";

const SIGNATURE_HEX_LENGTH = 24;

export function generateElectionQrSecret(): string {
  return randomBytes(32).toString("hex");
}

function computeSignature(
  electionId: string,
  bucket: number,
  secret: string,
): string {
  return createHmac("sha256", secret)
    .update(`${electionId}:${bucket}`)
    .digest("hex")
    .slice(0, SIGNATURE_HEX_LENGTH);
}

export type TElectionQrTokenPayload = {
  token: string;
  bucket: number;
  expiresAt: string;
  rotationSeconds: number;
};

export function signElectionQrToken(
  electionId: string,
  secret: string,
  nowMs: number = Date.now(),
): TElectionQrTokenPayload {
  const bucket = getElectionQrBucket(nowMs, ELECTION_QR_ROTATION_SECONDS);
  const signature = computeSignature(electionId, bucket, secret);
  const expiresAt = getElectionQrExpiresAt(
    bucket,
    ELECTION_QR_ROTATION_SECONDS,
  );

  return {
    token: formatElectionQrToken(electionId, bucket, signature),
    bucket,
    expiresAt: expiresAt.toISOString(),
    rotationSeconds: ELECTION_QR_ROTATION_SECONDS,
  };
}

export type TVerifyElectionQrResult =
  | { valid: true }
  | {
      valid: false;
      reason:
        | "INVALID_FORMAT"
        | "WRONG_ELECTION"
        | "INVALID_SIGNATURE"
        | "EXPIRED";
    };

export function verifyElectionQrToken(input: {
  token: string;
  electionId: string;
  secret: string;
  nowMs?: number;
}): TVerifyElectionQrResult {
  const parsed = parseElectionQrToken(input.token);
  if (!parsed) return { valid: false, reason: "INVALID_FORMAT" };

  if (parsed.electionId !== input.electionId) {
    return { valid: false, reason: "WRONG_ELECTION" };
  }

  const expected = computeSignature(
    parsed.electionId,
    parsed.bucket,
    input.secret,
  );
  const actualBuf = Buffer.from(parsed.signature, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");

  if (
    actualBuf.length !== expectedBuf.length ||
    !timingSafeEqual(actualBuf, expectedBuf)
  ) {
    return { valid: false, reason: "INVALID_SIGNATURE" };
  }

  if (
    !isElectionQrBucketWithinWindow(
      parsed.bucket,
      input.nowMs ?? Date.now(),
      ELECTION_QR_ROTATION_SECONDS,
    )
  ) {
    return { valid: false, reason: "EXPIRED" };
  }

  return { valid: true };
}
