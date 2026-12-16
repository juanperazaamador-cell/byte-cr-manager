import { describe, expect, it } from "vitest";
import { formatCRC, fromCents, multiplyMoney, percentage, sumMoney, toCents } from "@/lib/money";

describe("toCents / fromCents", () => {
  it("convierte montos de texto y número a céntimos", () => {
    expect(toCents("1500")).toBe(150000);
    expect(toCents("1500.5")).toBe(150050);
    expect(toCents(0.1)).toBe(10);
    expect(toCents("-25.75")).toBe(-2575);
  });

  it("rechaza montos inválidos o con más de 2 decimales", () => {
    expect(() => toCents("12.345")).toThrow();
    expect(() => toCents("abc")).toThrow();
    expect(() => toCents("")).toThrow();
  });

  it("vuelve a texto decimal con 2 decimales", () => {
    expect(fromCents(150050)).toBe("1500.50");
    expect(fromCents(-5)).toBe("-0.05");
    expect(fromCents(0)).toBe("0.00");
  });
});

describe("operaciones", () => {
  it("suma sin errores de punto flotante", () => {
    expect(sumMoney([0.1, 0.2])).toBe("0.30");
    expect(sumMoney(["19990.99", "10.01"])).toBe("20001.00");
    expect(sumMoney([])).toBe("0.00");
  });

  it("multiplica precio por cantidad entera", () => {
    expect(multiplyMoney("4500.25", 3)).toBe("13500.75");
    expect(() => multiplyMoney("10", 1.5)).toThrow();
  });

  it("calcula margen bruto y devuelve null sin ventas", () => {
    expect(percentage("2500", "10000")).toBe(25);
    expect(percentage("1", "3")).toBe(33.33);
    expect(percentage("0", "0")).toBeNull();
  });
});

describe("formatCRC", () => {
  it("muestra colones con formato costarricense", () => {
    // Intl usa espacios no separables entre miles; se normalizan para comparar.
    const plain = (text: string) => text.replace(/\s/g, " ");
    expect(plain(formatCRC("1234567.5"))).toBe("₡1 234 567,50");
    expect(plain(formatCRC(0))).toBe("₡0,00");
  });
});
