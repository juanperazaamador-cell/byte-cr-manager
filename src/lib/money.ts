/**
 * Utilidades de dinero en colones (CRC).
 *
 * La base de datos guarda montos como NUMERIC(14,2). En TypeScript nunca se
 * suman montos como números de punto flotante: se convierten a céntimos
 * enteros, se opera y se vuelve a convertir.
 */

export type Cents = number;

const MONEY_PATTERN = /^-?\d+(\.\d{1,2})?$/;

/** Convierte "1500.5", 1500.5 o "1500" a céntimos enteros (150050). */
export function toCents(value: string | number): Cents {
  const text = typeof value === "number" ? value.toFixed(2) : value.trim();
  if (!MONEY_PATTERN.test(text)) {
    throw new Error(`Monto inválido: "${value}"`);
  }
  const negative = text.startsWith("-");
  const [whole, fraction = ""] = text.replace("-", "").split(".");
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  if (!Number.isSafeInteger(cents)) {
    throw new Error(`Monto fuera de rango: "${value}"`);
  }
  return negative ? -cents : cents;
}

/** Convierte céntimos a texto decimal con 2 decimales, listo para NUMERIC. */
export function fromCents(cents: Cents): string {
  if (!Number.isSafeInteger(cents)) {
    throw new Error(`Céntimos inválidos: ${cents}`);
  }
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const whole = Math.floor(abs / 100);
  const fraction = String(abs % 100).padStart(2, "0");
  return `${sign}${whole}.${fraction}`;
}

/** Suma montos sin errores de redondeo. */
export function sumMoney(values: ReadonlyArray<string | number>): string {
  return fromCents(values.reduce<Cents>((total, value) => total + toCents(value), 0));
}

/** Multiplica un precio por una cantidad entera. */
export function multiplyMoney(price: string | number, quantity: number): string {
  if (!Number.isInteger(quantity)) {
    throw new Error(`La cantidad debe ser un número entero: ${quantity}`);
  }
  return fromCents(toCents(price) * quantity);
}

/**
 * Porcentaje con 2 decimales. Devuelve null cuando el divisor es cero
 * (por ejemplo, margen bruto sin ventas) para mostrar "Sin datos" y no 0 %.
 */
export function percentage(part: string | number, whole: string | number): number | null {
  const denominator = toCents(whole);
  if (denominator === 0) return null;
  return Math.round((toCents(part) / denominator) * 10000) / 100;
}

const crcFormatter = new Intl.NumberFormat("es-CR", {
  style: "currency",
  currency: "CRC",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Formato para mostrar: ₡1 234 567,50 */
export function formatCRC(value: string | number): string {
  return crcFormatter.format(toCents(value) / 100);
}
