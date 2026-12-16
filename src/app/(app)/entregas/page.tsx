import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Entregas" };

export default function Page() {
  return <ModulePlaceholder href="/entregas" />;
}
