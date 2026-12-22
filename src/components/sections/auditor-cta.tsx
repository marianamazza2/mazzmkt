import { ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/transition/transition-link";
import { trackEvent } from "@/lib/analytics";

// Franja de la home que presenta el análisis gratuito de la web (/auditor), justo después de «Lo que hacemos».
// Misma tarjeta oscura con borde fino que «¿No sabes qué servicio necesitas?», pero con el botón relleno:
// aquí es la acción principal de la franja.
export function AuditorCta() {
  return (
    <section className="bg-dark pb-6 md:pb-10">
      <div className="container mx-auto px-5 md:px-6">
        <div className="flex flex-col gap-5 md:gap-8 rounded-2xl border border-light/13 p-6 md:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.09em] text-light/60">
              Gratis · sin compromiso
            </p>
            <h2 className="mt-3 font-heading text-[24px] md:text-[36px] font-bold leading-[1.1] tracking-[-0.025em] text-light normal-case">
              Análisis gratuito de tu web y de tu SEO básico
            </h2>
            <p className="mt-3 text-body text-[#a1a1a1]">
              En menos de un minuto revisamos si tu web está preparada para el móvil, si es segura, si tus clientes pueden reservar solos, si es fácil contactarte y si Google entiende de qué va y dónde estás. Te decimos qué está bien y qué mejorar, sin tecnicismos.
            </p>
          </div>
          <TransitionLink
            to="/auditor"
            onClick={() => trackEvent("cta_click", { location: "home_auditor", label: "auditor" })}
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-[40px] border border-light bg-light text-dark px-6 md:px-8 py-[15px] text-[13px] font-semibold uppercase font-mono transition-colors hover:bg-light/90 lg:self-auto"
            style={{ letterSpacing: "0.09em" }}
          >
            ANALIZA TU WEB GRATIS
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
