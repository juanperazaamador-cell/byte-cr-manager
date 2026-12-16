import { describe, expect, it } from "vitest";
import { isSupabaseConfigured, readPublicEnv } from "@/lib/env";

const valid = {
  NEXT_PUBLIC_SUPABASE_URL: "https://abcdefghijkl.supabase.co",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "clave-publica-de-prueba-123456",
};

describe("variables de entorno", () => {
  it("acepta una configuración válida", () => {
    expect(readPublicEnv(valid).NEXT_PUBLIC_SUPABASE_URL).toBe(valid.NEXT_PUBLIC_SUPABASE_URL);
    expect(isSupabaseConfigured(valid)).toBe(true);
  });

  it("explica en español qué falta", () => {
    expect(() => readPublicEnv({})).toThrow(/Configuración de entorno incompleta/);
    expect(isSupabaseConfigured({})).toBe(false);
  });
});
