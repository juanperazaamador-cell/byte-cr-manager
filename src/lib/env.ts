import { z } from "zod";

/**
 * Variables públicas: llegan al navegador. Solo URL y clave pública (anon /
 * publishable) de Supabase. Nunca agregar aquí claves privadas.
 */
const publicEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url({ message: "NEXT_PUBLIC_SUPABASE_URL debe ser una URL válida" }),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z
    .string()
    .min(20, { message: "NEXT_PUBLIC_SUPABASE_ANON_KEY no está configurada" }),
  NEXT_PUBLIC_SITE_URL: z.url().optional(),
});

/** Variables privadas: solo existen en el servidor y en scripts. */
const serverEnvSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z
    .string()
    .min(20, { message: "SUPABASE_SERVICE_ROLE_KEY no está configurada" }),
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

function formatIssues(error: z.ZodError): string {
  return error.issues.map((issue) => `- ${issue.message}`).join("\n");
}

/**
 * Next.js reemplaza `process.env.NEXT_PUBLIC_*` en tiempo de compilación solo
 * cuando se accede de forma literal, por eso se listan una por una.
 */
export function readPublicEnv(
  source: Record<string, string | undefined> = {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
): PublicEnv {
  const parsed = publicEnvSchema.safeParse({
    ...source,
    NEXT_PUBLIC_SITE_URL: source.NEXT_PUBLIC_SITE_URL || undefined,
  });
  if (!parsed.success) {
    throw new Error(`Configuración de entorno incompleta:\n${formatIssues(parsed.error)}`);
  }
  return parsed.data;
}

/** Indica si Supabase está configurado, sin lanzar errores. */
export function isSupabaseConfigured(
  source: Record<string, string | undefined> = {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
): boolean {
  return publicEnvSchema
    .pick({ NEXT_PUBLIC_SUPABASE_URL: true, NEXT_PUBLIC_SUPABASE_ANON_KEY: true })
    .safeParse(source).success;
}

export function readServerEnv(
  source: Record<string, string | undefined> = {
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  },
): ServerEnv {
  if (typeof window !== "undefined") {
    throw new Error("Las variables privadas no pueden leerse en el navegador.");
  }
  const parsed = serverEnvSchema.safeParse(source);
  if (!parsed.success) {
    throw new Error(`Configuración de entorno incompleta:\n${formatIssues(parsed.error)}`);
  }
  return parsed.data;
}
