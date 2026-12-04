import { ChevronDown } from "lucide-react";

// Botón «Ver más» / «Ver menos» de móvil (en ordenador el texto se ve entero y el botón no aparece).
export function ReadMoreButton({ expanded, onToggle, className = "" }: { expanded: boolean; onToggle: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      className={`md:hidden mt-4 inline-flex items-center gap-2 rounded-full border border-light/30 px-4 py-2.5 font-mono text-[12px] font-medium uppercase text-light ${className}`}
      style={{ letterSpacing: "0.09em" }}
    >
      {expanded ? "Ver menos" : "Ver más"}
      <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} strokeWidth={1.5} />
    </button>
  );
}
