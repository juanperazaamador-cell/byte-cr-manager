import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Estado vacío informativo: se muestra cuando no hay registros. */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed px-6 py-16 text-center">
      <div className="bg-muted text-muted-foreground flex size-12 items-center justify-center rounded-full">
        <Icon className="size-6" aria-hidden="true" />
      </div>
      <div className="space-y-1">
        <h2 className="font-medium">{title}</h2>
        <p className="text-muted-foreground mx-auto max-w-md text-sm">{description}</p>
      </div>
      {action}
    </div>
  );
}
