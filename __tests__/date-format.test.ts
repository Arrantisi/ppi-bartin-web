import { describe, expect, it } from "vitest";

import { formatWibDateTime } from "../utils/date-format";

describe("formatWibDateTime", () => {
  it("mengubah waktu UTC ke WIB (+7 jam)", () => {
    const result = formatWibDateTime(new Date("2026-01-05T03:00:00Z"));

    expect(result).toContain("Senin");
    expect(result).toContain("5 Januari 2026");
    expect(result).toContain("10.00");
  });

  it("mengikuti pergantian hari WIB, bukan UTC", () => {
    const result = formatWibDateTime(new Date("2026-01-05T18:30:00Z"));

    expect(result).toContain("Selasa");
    expect(result).toContain("6 Januari 2026");
    expect(result).toContain("01.30");
  });
});
