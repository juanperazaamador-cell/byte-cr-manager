import { cn } from "@/lib/utils";

/** Logotipo BYTE CR: chip con corchetes y la marca en tipografía mono. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("size-8 shrink-0", className)}
      fill="none"
    >
      <rect x="2" y="2" width="28" height="28" rx="7" className="fill-primary" />
      <path
        d="M12 10H9.5v12H12M20 10h2.5v12H20"
        className="stroke-primary-foreground"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="14" y="14" width="4" height="4" rx="1" className="fill-primary-foreground" />
    </svg>
  );
}

export function Logo({ className, subtitle = true }: { className?: string; subtitle?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-mono text-base font-bold tracking-tight">
          BYTE<span className="text-primary"> CR</span>
        </span>
        {subtitle ? (
          <span className="text-[11px] font-medium tracking-wide opacity-70">Manager</span>
        ) : null}
      </span>
    </span>
  );
}
