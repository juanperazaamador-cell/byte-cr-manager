import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LogoMark } from "@/components/layout/logo";

export function AppHeader() {
  return (
    <header className="bg-background/80 sticky top-0 z-30 flex h-16 items-center gap-2 border-b px-4 backdrop-blur md:px-6">
      <MobileNav />
      <LogoMark className="size-7 md:hidden" />
      <span className="text-sm font-bold tracking-[0.2em] md:hidden">
        B<span className="text-gold">Y</span>TE CR
      </span>
      <div className="ml-auto flex items-center gap-1">
        <ThemeToggle />
      </div>
    </header>
  );
}
