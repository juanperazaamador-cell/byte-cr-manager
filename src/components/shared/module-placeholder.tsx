import { notFound } from "next/navigation";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { navigation } from "@/config/navigation";

/**
 * Página temporal de un módulo que todavía no se construye.
 * No muestra datos simulados: indica en qué fase se implementa.
 */
export function ModulePlaceholder({ href }: { href: string }) {
  const item = navigation.find((entry) => entry.href === href);
  if (!item) notFound();

  return (
    <div className="space-y-6">
      <PageHeader
        title={item.title}
        description={item.description}
        actions={<Badge variant="secondary">Fase {item.phase}</Badge>}
      />
      <EmptyState
        icon={item.icon}
        title="Módulo en construcción"
        description={`Este módulo se implementa en la Fase ${item.phase} del plan. Aquí no se muestran datos hasta que esté conectado a la base de datos.`}
      />
    </div>
  );
}
