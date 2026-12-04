import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { TransitionLink } from "@/components/transition/transition-link";
import { Marks } from "@/components/ui/underline-mark";
import { getServicePage, linkProps } from "@/data/service-pages";

// Punto 01 de las páginas de servicio: qué es el servicio, siempre a la vista (sin desplegable).
// Opcionalmente, un segundo párrafo (`note`, con [[frases]] destacadas) y un enlace a otro servicio,
// por ejemplo la diferencia entre web y landing page; y las partes del servicio en columnas numeradas
// (`parts`), por ejemplo estrategia → dirección creativa → identidad en branding.
export type IntroPart = { title: string; tags: string; description: string };
export function ServiceIntro({
  id = "que-es",
  number = "01",
  label,
  title,
  subtitle,
  note,
  link,
  parts,
}: {
  /** Por defecto, el punto 01 («que-es»); se reutiliza para otras secciones, como «Tu portal» en Tiqsi */
  id?: string;
  number?: string;
  label: string;
  title: React.ReactNode;
  subtitle: string;
  note?: string;
  link?: { href: string; label: string };
  parts?: IntroPart[];
}) {
  // En móvil, el segundo párrafo y las partes se esconden tras «Ver más» para no cargar de texto la pantalla.
  // Siguen en el HTML (solo ocultos con CSS), así que Google los lee igual. En ordenador se ve todo.
  const [expanded, setExpanded] = useState(false);
  const hasMore = Boolean(note || parts);
  return (
    <section id={id} className="scroll-mt-20 border-t border-light/13 py-10 md:py-16">
      <SectionHeading number={number} label={label} title={title} subtitle={subtitle} className="" />
      {/* Cerrado (solo móvil): se ve el comienzo del texto, que se desvanece hacia el «Ver más» */}
      <div
        className={
          hasMore && !expanded
            ? "max-md:max-h-[7rem] max-md:overflow-hidden max-md:[mask-image:linear-gradient(to_bottom,black_15%,transparent_95%)]"
            : undefined
        }
      >
      {note && (
        <motion.p
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.8 }}
          className="text-body text-light/60 mt-4 md:mt-6 max-w-2xl lg:max-w-[60rem]"
        >
          <Marks text={note} />
          {link && (
            <>
              {" "}
              <TransitionLink
                {...linkProps(getServicePage(link.href))}
                className="border-b border-light/40 text-light/80 transition-colors hover:border-light hover:text-light"
              >
                {link.label}
              </TransitionLink>
            </>
          )}
        </motion.p>
      )}
      {parts && (
        <ol className="mt-10 md:mt-14 grid gap-10 md:grid-cols-3 md:gap-10 lg:gap-16">
          {parts.map((part, i) => (
            <li key={part.title} className="border-t border-light/13 pt-5 md:pt-6">
              <span className="font-mono text-[13px] text-light/50">{String(i + 1).padStart(2, "0")} /</span>
              <h3 className="normal-case mt-3 font-heading text-[20px] md:text-[24px] font-bold leading-[1.1] tracking-[-0.025em] text-light">
                {part.title}
              </h3>
              {/* Las etiquetas, separadas por espacio (sin «|», que quedaría suelto al saltar de línea);
                  se cortan entre una y otra, nunca por la mitad */}
              <p
                className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] md:text-[13px] font-medium uppercase text-light"
                style={{ letterSpacing: "0.08em" }}
              >
                {part.tags.split("|").map((tag, j) => (
                  <span key={j} className="whitespace-nowrap">
                    {tag.trim()}
                  </span>
                ))}
              </p>
              <p className="text-body mt-3 max-w-sm text-[#a1a1a1]">{part.description}</p>
            </li>
          ))}
        </ol>
      )}
      </div>
      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="md:hidden mt-3 inline-flex items-center gap-2 rounded-full border border-light/30 px-4 py-2.5 font-mono text-[12px] font-medium uppercase text-light"
          style={{ letterSpacing: "0.09em" }}
        >
          {expanded ? "Ver menos" : "Ver más"}
          <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} strokeWidth={1.5} />
        </button>
      )}
    </section>
  );
}
