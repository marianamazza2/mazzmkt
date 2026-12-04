import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/transition/transition-link";
import { SectionHeading } from "@/components/sections/section-heading";
import { Mark } from "@/components/ui/underline-mark";
import { serviceGroups } from "@/data/services";
import type { ServiceGroup } from "@/types";
import { mobileTextLink } from "@/components/ui/mobile-text-link";

// Home · 01 Lo que hacemos: el recorrido de punta a punta en tres pasos (marca → web → automatización).
// Tres pasos en columnas (en móvil, una lista vertical de tres filas: se lee sin deslizar).
// Los títulos son los mismos que en /servicios (group.title), para que las dos páginas hablen igual.
const journey: Record<ServiceGroup["id"], { text: string }> = {
  disenamos: {
    text: "Estrategia e identidad visual para que tu marca se reconozca y se recuerde.",
  },
  programamos: {
    text: "Webs, tiendas online y plataformas a medida para llevar tu negocio al mundo digital.",
  },
  automatizamos: {
    text: "Conectamos herramientas y automatizamos procesos para que tu negocio crezca sin sumar tareas.",
  },
};

// Tres columnas separadas por una línea arriba, como los pasos del proceso en la página del Recepcionista IA:
// un resumen ligero (el detalle vive en /servicios). Cada columna enlaza con su bloque.
function JourneyStep({ group, index }: { group: ServiceGroup; index: number }) {
  const step = journey[group.id];

  return (
    <div>
      <TransitionLink to="/servicios" hash={group.id} className="group block border-t border-light/13 pt-5 md:pt-6">
        <span className="block font-mono text-[13px] text-light">
          {String(index + 1).padStart(2, "0")} /{" "}
          <span className="uppercase" style={{ letterSpacing: "0.08em" }}>
            {group.title}
          </span>
        </span>
        <h3 className="normal-case mt-4 md:mt-10 mb-2 md:mb-3 flex items-center gap-3 text-[20px] md:text-[24px] leading-[1.1] tracking-[-0.025em] font-bold text-light">
          {group.verb}
          {/* "Ver más": flecha en círculo junto al verbo; al pasar el cursor el círculo se rellena de blanco
              (la flecha no se desplaza, para que no parezca que cambia de tamaño) */}
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-light/30 transition-colors duration-300 group-hover:border-light group-hover:bg-light group-hover:text-dark">
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </span>
        </h3>
        <p className="text-body text-[#a1a1a1] max-w-[340px]">{step.text}</p>
      </TransitionLink>
    </div>
  );
}

// Móvil: una fila por servicio (verbo, área y flecha), separadas por líneas finas
function JourneyRow({ group }: { group: ServiceGroup }) {
  return (
    <TransitionLink
      to="/servicios"
      hash={group.id}
      className="flex items-center justify-between gap-4 border-t border-light/13 py-5 last:border-b"
    >
      <span className="flex flex-col gap-1">
        <span className="font-heading text-[22px] font-bold leading-[1.1] tracking-[-0.025em] text-light">{group.verb}</span>
        <span className="text-[14px] text-[#a1a1a1]">{group.title}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-light" strokeWidth={1.5} />
    </TransitionLink>
  );
}

export function Services() {
  return (
    // En móvil, el mismo ritmo que el resto de la home: 64 px arriba y abajo y una línea fina de separación
    <section className="bg-dark py-16 border-t border-light/10 md:border-t-0 md:pt-20 md:pb-18">
      <div className="container mx-auto px-5 md:px-6">
        <div className="mb-6 md:mb-20 grid gap-6 md:grid-cols-[1fr_auto] md:gap-x-10 md:gap-y-0">
          <SectionHeading number="01" hideNumberOnMobile label="Soluciones digitales en Barcelona" title="Lo que hacemos" className="" />

          <motion.p
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.8 }}
            className="hidden md:block text-body text-[#a1a1a1] max-w-2xl lg:max-w-[60rem] md:col-start-1 md:mt-6"
          >
            Creamos <Mark step={0}>tu marca</Mark>, desarrollamos <Mark step={1}>tu web o plataforma</Mark> y{" "}
            <Mark step={2}>automatizamos procesos</Mark> para que tu negocio funcione mejor. Un solo equipo, de la
            estrategia al código.
          </motion.p>

        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="md:hidden">
            {serviceGroups.map((group) => (
              <JourneyRow key={group.id} group={group} />
            ))}
          </div>
          <div className="hidden md:grid md:grid-cols-3 md:gap-6">
            {serviceGroups.map((group, index) => (
              <JourneyStep key={group.id} group={group} index={index} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-4 flex justify-start md:mt-10 md:justify-end"
        >
          <TransitionLink
            to="/servicios"
            className={mobileTextLink}
            style={{ letterSpacing: "0.09em" }}
          >
            VER TODOS LOS SERVICIOS
            <ArrowRight className="hidden md:block h-4 w-4" strokeWidth={1.5} />
          </TransitionLink>
        </motion.div>
      </div>
    </section>
  );
}
