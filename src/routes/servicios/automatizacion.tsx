import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";
import { firstMark } from "@/lib/first-mark";
import { SEOHead } from "@/components/seo/SEOHead";
import { PageHero } from "@/components/sections/page-hero";
import { ServiceOverview } from "@/components/services/service-overview";
import { ServiceProcess } from "@/components/services/service-process";
import { ServiceIntro } from "@/components/services/service-intro";
import { RelatedServices } from "@/components/services/related-services";
import { BookCallButton } from "@/components/product/book-call-button";
import { hero, overview, related, seo, steps, whatIs } from "@/data/automatizacion-page";

export const Route = createFileRoute("/servicios/automatizacion")({
  component: AutomatizacionPage,
});

// Página de servicio «Automatización» (25/11). Mismo esquema que las demás: hero, 01 qué se automatiza (siempre a la vista),
// resumen en un cuadro, 02 así trabajamos (siempre abierto) y 03 servicios que lo complementan.
// Los textos están en data/automatizacion-page.ts. Sin precio por ahora.

const SITE_URL = "https://www.mazzmkt.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Automatización de procesos",
      serviceType: "Automatización de procesos e integraciones",
      url: `${SITE_URL}/servicios/automatizacion`,
      provider: { "@type": "ProfessionalService", "@id": `${SITE_URL}/#empresa`, name: "MAZZMKT", url: SITE_URL },
      description: seo.description,
    },
  ],
};

function AutomatizacionPage() {
  return (
    <>
      <SEOHead title={seo.title} description={seo.description} jsonLd={jsonLd} />

      <PageHero
        meta={overview.note}
        stackActions
        crumbs={[{ label: "Servicios", to: "/servicios" }, { label: "Automatización" }]}
        title={hero.title}
        subtitle={firstMark(hero.subtitle)}
        actions={
          <>
            <BookCallButton location="automatizacion_hero" hero />
            <a
              href="#incluye"
              className="self-center inline-flex items-center justify-center gap-3 py-3 font-mono text-[12px] font-semibold uppercase text-light underline decoration-light/30 underline-offset-[6px] md:self-auto md:no-underline md:rounded-[40px] md:border md:border-light/30 md:px-8 md:py-[15px] md:text-[13px] md:transition-colors md:hover:border-light"
              style={{ letterSpacing: "0.09em" }}
            >
              QUÉ INCLUYE
              <ArrowDown className="hidden md:block h-4 w-4" strokeWidth={1.5} />
            </a>
          </>
        }
      />

      <div className="bg-dark">
        <div className="container mx-auto px-5 md:px-6">
          {/* 01 · Qué es: siempre a la vista, sin desplegable */}
          <ServiceIntro label="Qué se automatiza" title={whatIs.title} subtitle={whatIs.subtitle} />

          {/* Resumen: qué hacemos, para quién y qué incluye; igual en todas las páginas de servicio */}
          <ServiceOverview data={overview} location="automatizacion_resumen" />

          {/* 02 · El proceso, como línea de tiempo: siempre abierto */}
          <ServiceProcess number="02" steps={steps} label="De la auditoría de tus procesos a la automatización funcionando" />

          {/* 03 · Servicios que lo complementan: el recorrido en 4 etapas y «¿No sabes qué servicio necesitas?» */}
          <RelatedServices number="03" data={related} current="/servicios/automatizacion" location="automatizacion_relacionados" />
        </div>
      </div>
    </>
  );
}
