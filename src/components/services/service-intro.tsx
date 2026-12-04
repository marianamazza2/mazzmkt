import { motion } from "framer-motion";
import { SectionHeading } from "@/components/sections/section-heading";
import { TransitionLink } from "@/components/transition/transition-link";
import { Marks } from "@/components/ui/underline-mark";
import { firstMark } from "@/lib/first-mark";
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
  // En móvil: el primer párrafo entero (sin degradado ni «Ver más»), las partes como filas
  // (título y etiquetas) y, si hay enlace, solo el enlace. El segundo párrafo y las descripciones
  // de las partes se quedan en el HTML (ocultos con CSS en móvil), así que Google los lee igual.
  return (
    <section id={id} className="scroll-mt-20 border-t border-light/13 py-16">
      <SectionHeading number={number} hideNumberOnMobile label={label} title={title} subtitle={firstMark(subtitle)} className="" />
      {link && (
        <TransitionLink
          {...linkProps(getServicePage(link.href))}
          className="md:hidden mt-5 inline-flex py-3 font-mono text-[12px] font-semibold uppercase text-light underline decoration-light/30 underline-offset-[6px]"
          style={{ letterSpacing: "0.09em" }}
        >
          {link.label}
        </TransitionLink>
      )}
      <div className="hidden md:block">
      {note && (
        <motion.p
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.8 }}
          className="text-body text-light/60 mt-4 md:mt-6 max-w-2xl lg:max-w-[60rem]"
        >
          <Marks text={firstMark(note)} />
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
      </div>
      {parts && (
        <ol className="mt-8 md:mt-14 grid md:grid-cols-3 md:gap-10 lg:gap-16">
          {parts.map((part, i) => (
            <li key={part.title} className="border-t border-light/13 py-5 md:py-0 md:pt-6">
              <span className="hidden md:inline font-mono text-[13px] text-light/50">{String(i + 1).padStart(2, "0")} /</span>
              <h3 className="normal-case md:mt-3 font-heading text-[20px] md:text-[24px] font-bold leading-[1.1] tracking-[-0.025em] text-light">
                {part.title}
              </h3>
              {/* Las etiquetas, separadas por espacio (sin «|», que quedaría suelto al saltar de línea);
                  se cortan entre una y otra, nunca por la mitad */}
              <p
                className="mt-2 md:mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] md:text-[13px] font-medium uppercase text-light/60 md:text-light"
                style={{ letterSpacing: "0.08em" }}
              >
                {part.tags.split("|").map((tag, j) => (
                  <span key={j} className="whitespace-nowrap">
                    {tag.trim()}
                  </span>
                ))}
              </p>
              <p className="hidden md:block text-body mt-3 max-w-sm text-[#a1a1a1]">{part.description}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
