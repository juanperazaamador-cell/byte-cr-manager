"use client";

import { Button } from "@/components/ui/button";

/** Error seguro: no muestra detalles técnicos al usuario. */
export default function AppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <h1 className="text-xl font-semibold">Algo salió mal</h1>
      <p className="text-muted-foreground max-w-sm text-sm">
        No se pudo completar la operación. Intenta de nuevo; si el problema continúa, revisa la
        bitácora de errores.
      </p>
      <Button onClick={reset}>Reintentar</Button>
    </div>
  );
}
