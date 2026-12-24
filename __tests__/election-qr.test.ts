import { describe, expect, it } from "vitest";

import {
  ELECTION_QR_ROTATION_SECONDS,
  isElectionQrFormatValidForElection,
  parseElectionQrToken,
} from "../utils/election-qr";
import {
  generateElectionQrSecret,
  signElectionQrToken,
  verifyElectionQrToken,
} from "../lib/election-qr";

describe("election-qr", () => {
  const electionId = "11111111-2222-3333-4444-555555555555";
  const otherElectionId = "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee";

  it("signs and verifies a fresh QR token", () => {
    const secret = generateElectionQrSecret();
    const now = 1_700_000_000_000;
    const signed = signElectionQrToken(electionId, secret, now);

    expect(isElectionQrFormatValidForElection(signed.token, electionId)).toBe(
      true,
    );
    expect(
      isElectionQrFormatValidForElection(signed.token, otherElectionId),
    ).toBe(false);

    const parsed = parseElectionQrToken(signed.token);
    expect(parsed?.electionId).toBe(electionId);
    expect(parsed?.bucket).toBe(signed.bucket);

    const check = verifyElectionQrToken({
      token: signed.token,
      electionId,
      secret,
      nowMs: now + 60_000, // 1 menit kemudian masih valid
    });
    expect(check).toEqual({ valid: true });
  });

  it("rejects token after 5-minute validity window", () => {
    const secret = generateElectionQrSecret();
    const now = 1_700_000_000_000;
    const signed = signElectionQrToken(electionId, secret, now);

    const expiredAt =
      now + (11 * ELECTION_QR_ROTATION_SECONDS + 1) * 1000;
    const check = verifyElectionQrToken({
      token: signed.token,
      electionId,
      secret,
      nowMs: expiredAt,
    });
    expect(check).toEqual({ valid: false, reason: "EXPIRED" });
  });

  it("rejects tampered signature, wrong election, and malformed strings", () => {
    const secret = generateElectionQrSecret();
    const now = 1_700_000_000_000;
    const signed = signElectionQrToken(electionId, secret, now);

    expect(
      verifyElectionQrToken({
        token: `${signed.token.slice(0, -1)}${signed.token.endsWith("a") ? "b" : "a"}`,
        electionId,
        secret,
        nowMs: now,
      }),
    ).toEqual({ valid: false, reason: "INVALID_SIGNATURE" });

    expect(
      verifyElectionQrToken({
        token: signed.token,
        electionId: otherElectionId,
        secret,
        nowMs: now,
      }),
    ).toEqual({ valid: false, reason: "WRONG_ELECTION" });

    expect(
      verifyElectionQrToken({
        token: "https://example.com/not-a-vote-qr",
        electionId,
        secret,
        nowMs: now,
      }),
    ).toEqual({ valid: false, reason: "INVALID_FORMAT" });
  });
});
