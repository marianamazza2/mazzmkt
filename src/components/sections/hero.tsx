import { ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/transition/transition-link";
import { trackEvent } from "@/lib/analytics";
import { Molinillo } from "@/components/brand/molinillo";
import { HeroGlow } from "@/components/sections/hero-glow";
import { HeroFamily } from "@/components/sections/hero-family";

export function Hero() {
  return (
    <section className="bg-dark pt-[100px] pb-8 md:pt-32 md:pb-16 md:min-h-[calc(100svh-58px)] md:flex md:items-end relative overflow-hidden">
      {/* Sin imagen: un destello que sigue al cursor */}
      <HeroGlow />
      <div className="container mx-auto px-5 md:px-6 relative z-10 w-full">
        <div className="enter">
          <p
            className="enter font-mono flex items-center gap-3 text-[11px] md:text-[13px] font-medium uppercase text-light/60 mb-[14px] md:mb-5"
            style={{ letterSpacing: "0.13em", "--enter-x": "-20px", "--enter-y": "0px", "--enter-delay": "0.2s" } as React.CSSProperties}
          >
            <Molinillo className="h-[0.95em] w-[0.95em] opacity-50" alasClassName="molinillo-intro" />
            <span className="md:hidden">Soluciones digitales · Barcelona</span>
            <span className="hidden md:inline">MAZZMKT · Soluciones digitales · Barcelona</span>
          </p>

          <h1
            className="font-bold normal-case text-[#ffffff] mb-5 md:mb-6"
            style={{
              fontSize: "var(--font-display)",
              fontFamily: "var(--font-heading)",
              lineHeight: "var(--lh-display)",
              fontWeight: 700,
              letterSpacing: "-0.045em",
            }}
          >
            <span
              className="enter font-bold text-[#ffffff]"
              style={{ "--enter-delay": "0.1s", display: "block", fontSize: "inherit", lineHeight: "inherit", fontWeight: "inherit" } as React.CSSProperties}
            >
              Diseñamos,
            </span>
            <span
              className="enter font-bold text-[#ffffff]"
              style={{ "--enter-delay": "0.2s", display: "block", fontSize: "inherit", lineHeight: "inherit", fontWeight: "inherit" } as React.CSSProperties}
            >
              programamos y
            </span>
            <span
              className="enter font-bold"
              style={{
                "--enter-delay": "0.3s",
                display: "block",
                fontSize: "inherit",
                lineHeight: "inherit",
                fontWeight: "inherit",
                color: "#ffffff",
              } as React.CSSProperties}
            >
              automatizamos
            </span>
            <span
              className="enter font-bold"
              style={{
                "--enter-delay": "0.3s",
                display: "block",
                fontSize: "inherit",
                lineHeight: "inherit",
                fontWeight: "inherit",
                color: "#ffffff",
              } as React.CSSProperties}
            >
              tu negocio digital
            </span>
          </h1>

          <p
            className="enter text-body text-light/67 max-w-xl mb-6 md:mb-9"
            style={{ "--enter-y": "20px", "--enter-delay": "0.4s" } as React.CSSProperties}
          >
            {/* En móvil, una sola línea corta: el titular ya dice lo que hacemos */}
            <span className="md:hidden">Webs, marcas y procesos con código e inteligencia artificial.</span>
            <span className="hidden md:inline">
              Diseñamos webs, creamos marcas y automatizamos procesos con código e inteligencia artificial. Soluciones digitales adaptadas a lo que tu negocio necesita.
            </span>
          </p>

          <div
            className="enter flex flex-col-reverse items-stretch gap-2 md:flex-row md:flex-wrap md:items-center md:gap-3"
            style={{ "--enter-y": "20px", "--enter-delay": "0.5s" } as React.CSSProperties}
          >
            <TransitionLink
              to="/proyectos"
              // En móvil, enlace de texto secundario; en escritorio, botón con borde
              className="self-center inline-flex items-center justify-center gap-3 py-3 text-[12px] font-semibold uppercase text-light font-mono underline decoration-light/30 underline-offset-[6px] md:self-auto md:no-underline md:rounded-[40px] md:border md:border-light/30 md:px-8 md:py-[15px] md:text-[13px] md:transition-colors md:hover:border-light"
              style={{ letterSpacing: "0.09em" }}
              onClick={() => trackEvent("cta_click", { location: "hero", label: "ver_proyectos" })}
            >
              VER PROYECTOS
              <ArrowRight className="hidden md:block h-4 w-4" strokeWidth={1.5} />
            </TransitionLink>
            <TransitionLink
              to="/contacto"
              // En móvil, el único botón relleno de la portada
              className="inline-flex items-center justify-center gap-3 rounded-[40px] border border-light text-light max-md:bg-light max-md:text-dark px-4 py-[15px] text-[13px] font-semibold uppercase font-mono md:border-light/30 md:px-8 md:transition-colors md:hover:border-light"
              style={{ letterSpacing: "0.09em" }}
              onClick={() => trackEvent("cta_click", { location: "hero", label: "contactar" })}
            >
              CONTACTAR
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </TransitionLink>
          </div>

          {/* Puerta de entrada para quien ya tiene web: el análisis gratuito */}
          <p
            className="enter mt-5 md:mt-6 text-center md:text-left text-[14px] md:text-body text-light/67"
            style={{ "--enter-y": "20px", "--enter-delay": "0.6s" } as React.CSSProperties}
          >
            ¿Ya tienes web?{" "}
            <TransitionLink
              to="/auditor"
              className="text-light underline decoration-light/30 underline-offset-[5px] transition-colors hover:decoration-light"
              onClick={() => trackEvent("cta_click", { location: "hero", label: "auditor" })}
            >
              <span className="md:hidden">Analízala gratis →</span>
              <span className="hidden md:inline">Analízala gratis en menos de un minuto →</span>
            </TransitionLink>
          </p>
        </div>
      </div>
      <HeroFamily />
    </section>
  );
}
