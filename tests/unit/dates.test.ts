import { describe, expect, it } from "vitest";
import { businessDate, formatDate } from "@/lib/dates";

describe("fechas en Costa Rica", () => {
  it("usa la fecha local de Costa Rica (UTC-6)", () => {
    // 03:00 UTC del 16 de diciembre = 21:00 del 15 de diciembre en Costa Rica.
    expect(businessDate("2026-12-16T03:00:00Z")).toBe("2026-12-15");
    expect(businessDate("2026-12-16T06:00:00Z")).toBe("2026-12-16");
  });

  it("formatea en español", () => {
    expect(formatDate("2026-12-16T03:00:00Z")).toBe("15 dic 2026");
  });
});
