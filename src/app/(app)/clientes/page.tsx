import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Clientes" };

export default function Page() {
  return <ModulePlaceholder href="/clientes" />;
}
