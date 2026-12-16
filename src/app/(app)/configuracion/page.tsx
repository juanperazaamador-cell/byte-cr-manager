import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Configuración" };

export default function Page() {
  return <ModulePlaceholder href="/configuracion" />;
}
