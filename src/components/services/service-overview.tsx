import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { BookCallButton } from "@/components/product/book-call-button";
import { Molinillo } from "@/components/brand/molinillo";

// Resumen de una página de servicio, igual en todas: un solo bloque con borde.
// Arriba, a la izquierda «Qué hacemos» con un verbo por fila (Diseñamos, Programamos…) y sus etiquetas
// en mono separadas por «|»; a la derecha, la frase de qué hacemos y, separados por rayas, para quién es
// y lo que incluye; al final, el botón y una línea en mono con el alcance (páginas, plazo…).
export type ServiceOverviewData = {
  statement: string;
  audience: string;
  /** Línea en mono bajo el botón: alcance y plazo (sin precio) */
  note: string;
  items: { verb: string; tags: string; description: string }[];
  /** Lo que incluye, a la derecha bajo «Para quién es» */
  includes?: string[];
  /** Una línea bajo lo que incluye: extras que van aparte en la propuesta */
  extras?: string;
  /** Etiqueta de la lista de verbos. Por defecto «Qué hacemos»; en Tiqsi, «Qué hace» */
  itemsLabel?: string;
};

// La frase grande de arriba a la derecha («Diseñamos y programamos webs a medida…»).
// Oculta el 25/11 para probar cómo queda; los textos siguen en cada data/*-page.ts.
// Para volver a ponerla en todas las páginas de servicio: true.
const SHOW_STATEMENT = false;

const monoLabel = "font-mono text-[11px] md:text-[13px] font-medium uppercase";

// Las tres etiquetas del cuadro (Qué hacemos, Para quién es, Incluye) llevan delante el molinillo, en blanco
const titleLabel = `${monoLabel} flex items-center gap-3 text-light`;
// Raya bajo cada etiqueta (Qué hacemos, Para quién es, Incluye), igual en las tres
const labelRule = "pb-4 border-b border-light/13";
const mark = <Molinillo className="h-[0.95em] w-[0.95em]" />;

// En móvil y tablet, cada bloque del cuadro (Para quién es, Incluye, Qué hacemos) es un acordeón
// cerrado, para que el cuadro ocupe poco. En ordenador se ven siempre abiertos, como antes.
// El contenido se queda en el HTML aunque esté cerrado, para que Google lo lea igual.
function OverviewPanel({
  label,
  labelClassName = "",
  className = "",
  children,
}: {
  label: string;
  /** Espacio bajo la etiqueta en ordenador */
  labelClassName?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="lg:hidden flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className={titleLabel} style={{ letterSpacing: "0.13em" }}>
          {mark}
          {label}
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-light transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth={1.5} />
      </button>
      <p className={`hidden lg:flex ${titleLabel} ${labelRule} ${labelClassName}`} style={{ letterSpacing: "0.13em" }}>
        {mark}
        {label}
      </p>
      <div className={`${open ? "block" : "hidden"} lg:block px-5 pb-5 lg:p-0`}>{children}</div>
    </div>
  );
}

export function ServiceOverview({ data, location }: { data: ServiceOverviewData; location: string }) {
  return (
    <section id="incluye" className="scroll-mt-20 pb-10 md:pb-16">
      <div className="rounded-sm border border-light/13">
        {/* En móvil: Para quién es, Incluye y Qué hacemos como acordeones, y al final el botón.
            En ordenador: Qué hacemos a la izquierda; a la derecha, para quién es, incluye y el botón */}
        <div className="grid lg:grid-cols-[1.15fr_1fr]">
          <OverviewPanel
            label={data.itemsLabel ?? "Qué hacemos"}
            className="order-3 lg:order-1 border-t border-light/13 lg:border-t-0 lg:border-r lg:p-12"
          >
            <ul>
              {data.items.map((item, i) => (
                <li key={item.verb} className="grid grid-cols-[2rem_1fr] md:grid-cols-[3.5rem_1fr] gap-x-3 md:gap-x-4 border-b border-light/13 last:border-b-0 py-4 first:pt-1 lg:first:pt-8 md:py-8 last:pb-0">
                  <span className="pt-1 md:pt-2 font-mono text-[12px] md:text-[13px] text-light/50">{String(i + 1).padStart(2, "0")} /</span>
                  <div>
                    <h3 className="normal-case font-heading text-[20px] md:text-[34px] font-bold leading-[1] tracking-[-0.04em] text-light">
                      {item.verb}
                    </h3>
                    <p className="mt-2 md:mt-3 font-mono text-[11px] md:text-[13px] font-medium uppercase text-light" style={{ letterSpacing: "0.08em" }}>
                      {item.tags}
                    </p>
                    <p className="mt-2 md:mt-3 max-w-xl text-[14px] leading-[1.55] md:text-body text-[#a1a1a1]">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </OverviewPanel>

          {/* En móvil esta columna se deshace (contents) para ordenar sus bloques con el de Qué hacemos */}
          <div className="contents lg:block lg:order-2 lg:p-12">
            {SHOW_STATEMENT && (
              <p className="order-1 px-5 pt-5 lg:p-0 normal-case font-heading text-[28px] md:text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-light">
                {data.statement}
              </p>
            )}
            <OverviewPanel
              label="Para quién es"
              labelClassName="mb-4"
              className={`order-1 ${SHOW_STATEMENT ? "lg:mt-12 lg:border-t lg:border-light/13 lg:pt-8" : ""}`}
            >
              <p className="text-[14px] leading-[1.55] md:text-body text-light/80 max-w-xl">{data.audience}</p>
            </OverviewPanel>

            {data.includes && (
              <OverviewPanel
                label="Incluye"
                labelClassName="mb-1"
                className="order-2 border-t border-light/13 lg:mt-10 lg:pt-8"
              >
                {/* Sin raya encima de la primera fila: la lista va pegada a su etiqueta, como «Para quién es» */}
                <ul className="grid gap-x-6 sm:grid-cols-2">
                  {data.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 border-t border-light/13 first:border-t-0 sm:[&:nth-child(2)]:border-t-0 py-2.5 md:py-3 font-mono text-[11px] md:text-[13px] uppercase text-light/80"
                      style={{ letterSpacing: "0.08em" }}
                    >
                      <Check className="h-4 w-4 shrink-0 text-light" strokeWidth={1.5} />
                      {item}
                    </li>
                  ))}
                </ul>
                {data.extras && <p className="mt-3 md:mt-4 text-[13px] md:text-[14px] text-light/60">{data.extras}</p>}
              </OverviewPanel>
            )}

            {/* Al final, el botón y el alcance */}
            <div className="order-4 border-t border-light/13 p-5 lg:border-t-0 lg:p-0 lg:mt-10">
              <BookCallButton location={location} />
              <p className={`${monoLabel} mt-4 text-light/60`} style={{ letterSpacing: "0.08em" }}>
                {data.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
