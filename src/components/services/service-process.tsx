import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { TransitionLink } from "@/components/transition/transition-link";
import { ProcessTimeline, type ProcessStep } from "@/components/services/process-timeline";
import { Highlighted } from "@/components/ui/underline-mark";

// «Así trabajamos» de las páginas de servicio, igual en todas: siempre abierto (no es desplegable),
// con la línea de tiempo y, debajo, una aclaración opcional (`note`, con [[frases]] destacadas)
// y el enlace a las preguntas frecuentes (solo en ordenador; en móvil se quita para aligerar).
export function ServiceProcess({ number, steps, label, note }: { number: string; steps: ProcessStep[]; label: string; note?: string }) {
  return (
    <section id="proceso" className="scroll-mt-20 border-t border-light/13 py-16 md:border-t-0">
      <SectionHeading number={number} hideNumberOnMobile label="El proceso" title="Así trabajamos" />
      <ProcessTimeline steps={steps} label={label} mobileNote={note} />
      {note && (
        <p className="hidden md:block mt-10 md:mt-14 border-t border-light/13 pt-6 md:pt-8 text-body text-[#a1a1a1] max-w-2xl lg:max-w-[60rem]">
          <Highlighted text={note} />
        </p>
      )}
      <TransitionLink
        to="/faqs"
        className="mt-10 md:mt-14 hidden md:inline-flex items-center gap-2 border-b border-light/40 pb-1 text-body text-light/80 transition-colors hover:border-light hover:text-light"
      >
        ¿Tienes dudas? Mira las preguntas frecuentes
        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
      </TransitionLink>
    </section>
  );
}
