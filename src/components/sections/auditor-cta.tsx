import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { FallingCharacter } from "@/components/sections/falling-character";
import { TransitionLink } from "@/components/transition/transition-link";
import { trackEvent } from "@/lib/analytics";

// Home strip for the free website audit (/auditor), right after «Lo que hacemos».
// Same message and thin-bordered dark card as the service pages (components/services/related-services.tsx),
// but with a filled button: here it is the main action.
export function AuditorCta() {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <section className="bg-dark pb-6 md:pb-10">
      <div className="container mx-auto px-5 md:px-6">
        <div ref={cardRef} className="flex flex-col gap-12 rounded-2xl border border-light/13 p-6 md:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.09em] text-light/60">
              Gratis · sin compromiso
            </p>
            <h2 className="mt-3 font-heading text-[24px] md:text-[36px] font-bold leading-[1.1] tracking-[-0.025em] text-light normal-case">
              ¿Tu web te está haciendo perder clientes?
            </h2>
            <p className="mt-3 text-body text-[#a1a1a1]">
              Descúbrelo gratis. Revisamos 10 puntos clave: si se ve bien en el móvil, si pueden reservar o contactarte fácilmente, si Google entiende lo que haces… Y te explicamos qué mejorar, sin tecnicismos.
            </p>
          </div>
          {/* On mobile the gap above leaves room for the character that lands on the button */}
          <div className="relative isolate flex flex-col lg:shrink-0">
            <FallingCharacter trigger={cardRef} />
            <TransitionLink
              to="/auditor"
              onClick={() => trackEvent("cta_click", { location: "home_auditor", label: "auditor" })}
              className="relative z-10 inline-flex shrink-0 items-center justify-center gap-3 rounded-[40px] border border-light bg-light text-dark px-6 md:px-8 py-[15px] text-[13px] font-semibold uppercase font-mono transition-colors hover:bg-light/90 lg:self-auto"
              style={{ letterSpacing: "0.09em" }}
            >
              ANALIZAR MI WEB GRATIS
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
