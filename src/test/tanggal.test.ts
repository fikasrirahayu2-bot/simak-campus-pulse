import { describe, expect, it } from "vitest";

import { formatRentang, formatTanggal, labelTenggat } from "@/lib/tanggal";

describe("labelTenggat", () => {
  it("menyebut sisa hari menuju tenggat", () => {
    expect(labelTenggat("2026-12-14", "2026-12-14")).toBe("Hari ini");
    expect(labelTenggat("2026-12-15", "2026-12-14")).toBe("Besok");
    expect(labelTenggat("2027-01-02", "2026-12-14")).toBe("19 hari lagi");
    expect(labelTenggat("2026-12-12", "2026-12-14")).toBe("Terlambat 2 hari");
  });
});

describe("format tanggal", () => {
  it("menulis tanggal dalam bahasa Indonesia", () => {
    expect(formatTanggal("2026-12-14", { hari: true })).toBe("Senin, 14 Desember 2026");
    expect(formatRentang("2027-01-04", "2027-01-15")).toBe("4–15 Jan 2027");
    expect(formatRentang("2026-12-28", "2027-01-01")).toBe("28 Des 2026 – 1 Jan 2027");
  });
});
