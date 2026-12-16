import { cn } from "@/lib/utils";

/**
 * Logotipo oficial BYTE CR: letras blancas sobre negro con la "Y" en dorado.
 * Se dibuja con texto para que se vea nítido en cualquier tamaño.
 * Original: public/brand/byte-cr-logo.jpg
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8 shrink-0", className)}>
      <rect width="32" height="32" rx="7" fill="#000" />
      <path
        d="M9 8.5l7 9v6.5M23 8.5l-7 9"
        fill="none"
        stroke="#D2BE27"
        strokeWidth="3.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Marca de palabra. Pensada para fondos oscuros (menú lateral). */
export function Logo({ className, subtitle = true }: { className?: string; subtitle?: boolean }) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span className="text-xl font-bold tracking-[0.22em] text-white">
        B<span className="text-brand-gold">Y</span>TE CR
      </span>
      {subtitle ? (
        <span className="mt-1.5 text-[8.5px] font-semibold tracking-[0.08em] text-white/85 uppercase">
          Venta de accesorios &amp; tecnología
        </span>
      ) : null}
    </span>
  );
}
