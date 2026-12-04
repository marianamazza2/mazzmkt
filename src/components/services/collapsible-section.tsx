import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";

// Bloque desplegable de las páginas de servicio, con la misma cabecera que los de /servicios
// (etiqueta numerada, titular y círculo con flecha). Comienza cerrado, pero su contenido
// se queda en el HTML para que Google lo lea igual.
export function CollapsibleSection({
  id,
  number,
  label,
  title,
  subtitle,
  children,
}: {
  id: string;
  number: string;
  label: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <section id={id} className="scroll-mt-20 border-t border-light/13">
      <div
        onClick={() => setOpen((v) => !v)}
        className={`group flex cursor-pointer flex-col gap-6 md:flex-row md:items-start md:justify-between pt-10 md:pt-16 transition-[padding] duration-300 ${
          open ? "pb-6 md:pb-10" : "pb-10 md:pb-16"
        }`}
      >
        <SectionHeading number={number} label={label} title={title} subtitle={subtitle} className="flex-1" />
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          aria-label={`${open ? "Cerrar" : "Ver"} ${label.toLowerCase()}`}
          onClick={(e) => {
            e.stopPropagation();
            setOpen((v) => !v);
          }}
          className="self-start md:mt-14 flex shrink-0 items-center gap-3 md:gap-4"
        >
          {/* «Ver más» / «Ver menos» al lado del círculo, para que se vea que se puede abrir.
              En móvil va debajo del texto; en ordenador, a la derecha del titular */}
          <span
            className="whitespace-nowrap font-mono text-[11px] md:text-[13px] font-medium uppercase text-light/70 transition-colors group-hover:text-light"
            style={{ letterSpacing: "0.09em" }}
          >
            {open ? "Ver menos" : "Ver más"}
          </span>
          <span
            className={`flex h-11 w-11 md:h-14 md:w-14 items-center justify-center rounded-full border transition-colors duration-300 ${
              open ? "border-light bg-light text-dark" : "border-light/30 text-light group-hover:border-light"
            }`}
          >
            <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth={1.5} />
          </span>
        </button>
      </div>
      <motion.div
        id={`${id}-panel`}
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
        className="overflow-hidden"
        style={{ height: 0, opacity: 0 }}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="pb-10 md:pb-16">{children}</div>
      </motion.div>
    </section>
  );
}
