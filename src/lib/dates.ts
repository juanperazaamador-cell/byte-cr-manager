/** Fechas del negocio en la zona horaria de Costa Rica (UTC-6, sin horario de verano). */

export const BUSINESS_TIME_ZONE = "America/Costa_Rica";

const dateFormatter = new Intl.DateTimeFormat("es-CR", {
  timeZone: BUSINESS_TIME_ZONE,
  dateStyle: "medium",
});

const dateTimeFormatter = new Intl.DateTimeFormat("es-CR", {
  timeZone: BUSINESS_TIME_ZONE,
  dateStyle: "medium",
  timeStyle: "short",
});

/** "15 dic 2026" */
export function formatDate(value: Date | string): string {
  return dateFormatter.format(new Date(value));
}

/** "15 dic 2026, 9:00 p. m." */
export function formatDateTime(value: Date | string): string {
  return dateTimeFormatter.format(new Date(value));
}

/** Fecha del negocio (AAAA-MM-DD) en Costa Rica para un instante dado. */
export function businessDate(value: Date | string = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: BUSINESS_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(value));
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}
