import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Finanzas" };

export default function Page() {
  return <ModulePlaceholder href="/finanzas" />;
}
