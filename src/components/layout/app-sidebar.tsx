import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { NavLinks } from "@/components/layout/nav-links";

/** Menú lateral fijo para pantallas medianas y grandes. */
export function AppSidebar() {
  return (
    <aside className="bg-sidebar text-sidebar-foreground border-sidebar-border hidden w-64 shrink-0 flex-col border-r md:flex">
      <div className="flex h-16 items-center px-5">
        <Link href="/dashboard" aria-label="Ir al dashboard">
          <Logo />
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-2">
        <NavLinks />
      </div>
      <p className="text-sidebar-foreground/50 px-5 py-4 text-xs">BYTE CR · Costa Rica</p>
    </aside>
  );
}
