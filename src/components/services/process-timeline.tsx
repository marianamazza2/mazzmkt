import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { Highlighted } from "@/components/ui/underline-mark";

// Proceso de las páginas de servicio, igual en todas: una barra por paso, de gris oscuro a gris claro,
// y el último en blanco con un check. Debajo de cada barra, el título y la explicación.
// En ordenador, las barras van en fila (la primera redondeada a la izquierda y la última a la derecha);
// en móvil, una lista vertical numerada (un proceso se lee de arriba abajo). Al entrar en pantalla aparecen de una en una.
// Con «reducir movimiento» activado, aparecen ya todas.
export type ProcessStep = { title: string; description: string };

/** Segundos entre la aparición de una barra y la siguiente */
const STEP_SECONDS = 0.12;

/** Gris de cada barra menos la última: de rgb(31,31,31) a rgb(92,92,92) */
function barColor(i: number, total: number) {
  const steps = Math.max(total - 2, 1);
  const value = Math.round(31 + ((92 - 31) * i) / steps);
  return `rgb(${value}, ${value}, ${value})`;
}

export function ProcessTimeline({ steps, label = "Cómo trabajamos", mobileNote }: { steps: ProcessStep[]; label?: string; mobileNote?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduceMotion = useReducedMotion();
  const shown = inView || Boolean(reduceMotion);

  return (
    <div>
      <div className="flex items-start justify-between gap-6 mb-6 md:mb-10">
        <p className="font-mono text-[11px] md:text-[13px] font-medium uppercase text-light" style={{ letterSpacing: "0.13em" }}>
          {label}
        </p>
        <span className="hidden md:inline shrink-0 whitespace-nowrap font-mono text-[11px] md:text-[13px] uppercase text-light/60" style={{ letterSpacing: "0.13em" }}>
          {steps.length} pasos
        </span>
      </div>
      {/* En móvil, la aclaración (condiciones) va aquí, junto al plazo, y no suelta al final */}
      {mobileNote && (
        <p className="md:hidden -mt-3 mb-6 text-[14px] leading-[1.5] text-[#a1a1a1]">
          <Highlighted text={mobileNote} />
        </p>
      )}
      <ol
        ref={ref}
        className="flex flex-col md:grid md:gap-x-1 md:gap-y-0"
        style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` } as React.CSSProperties}
      >
        {steps.map((step, i) => {
          const isLast = i === steps.length - 1;
          const isFirst = i === 0;
          return (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 8 }}
              animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : i * STEP_SECONDS }}
              className="flex gap-4 border-t border-light/13 py-5 md:block md:border-t-0 md:py-0"
            >
              {/* La barra (solo en ordenador): número a la izquierda y, en la última, el check a la derecha.
                  En móvil, el número va delante del título */}
              <div
                className={`hidden md:flex h-12 md:h-14 items-center justify-between px-6 font-mono text-[13px] md:text-[14px] rounded-full ${
                  isFirst ? "md:rounded-l-full md:rounded-r-sm" : isLast ? "md:rounded-r-full md:rounded-l-sm" : "md:rounded-sm"
                } ${isLast ? "bg-light text-dark" : "text-light"}`}
                style={isLast ? undefined : { backgroundColor: barColor(i, steps.length) }}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {isLast && <Check className="h-5 w-5" strokeWidth={2} aria-hidden />}
              </div>
              {/* En móvil, el número va a la izquierda, en su propia columna */}
              <span className="md:hidden shrink-0 pt-1 font-mono text-[12px] font-medium text-light/50">{String(i + 1).padStart(2, "0")}</span>
              <div className="md:mt-8 md:pr-4">
                <h3 className="normal-case mb-1.5 md:mb-3 text-[18px] md:text-[24px] leading-[1.15] tracking-[-0.025em] font-bold text-light">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.5] md:text-[16px] md:leading-[1.6] text-[#a1a1a1]"><Highlighted text={step.description} /></p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
