import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";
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
      provider: { "@type": "ProfessionalService", name: "MAZZMKT", url: SITE_URL },
      description: seo.description,
    },
  ],
};

function AutomatizacionPage() {
  return (
    <>
      <SEOHead title={seo.title} description={seo.description} jsonLd={jsonLd} />

      <PageHero
        crumbs={[{ label: "Servicios", to: "/servicios" }, { label: "Automatización" }]}
        title={hero.title}
        subtitle={hero.subtitle}
        actions={
          <>
            <BookCallButton location="automatizacion_hero" hero />
            <a
              href="#incluye"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-[40px] border border-light/30 px-4 py-[15px] md:flex-none md:gap-3 md:px-8 text-[13px] font-semibold uppercase text-light transition-colors hover:border-light font-mono"
              style={{ letterSpacing: "0.09em" }}
            >
              <span className="md:hidden">VER MÁS</span>
              <span className="hidden md:inline">QUÉ INCLUYE</span>
              <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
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
