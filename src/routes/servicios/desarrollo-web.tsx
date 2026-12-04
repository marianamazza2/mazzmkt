import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";
import { SEOHead } from "@/components/seo/SEOHead";
import { PageHero } from "@/components/sections/page-hero";
import { ServiceOverview } from "@/components/services/service-overview";
import { ServiceProcess } from "@/components/services/service-process";
import { ServiceIntro } from "@/components/services/service-intro";
import { BookCallButton } from "@/components/product/book-call-button";
import { RelatedServices } from "@/components/services/related-services";
import { hero, overview, related, seo, steps, whatIs } from "@/data/desarrollo-web-page";

export const Route = createFileRoute("/servicios/desarrollo-web")({
  component: DesarrolloWebPage,
});

// Primera página de servicio. Misma gramática que /servicios y el Recepcionista: hero tipográfico,
// secciones numeradas separadas por líneas y un único CTA («Reservar llamada»).
// «¿Qué es una web?» va siempre a la vista, sin desplegable, con la diferencia con una landing por escrito.
// Los textos están en data/desarrollo-web-page.ts y los precios en data/precios.ts.

const SITE_URL = "https://www.mazzmkt.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Desarrollo web a medida",
      serviceType: "Diseño y desarrollo web a medida",
      url: `${SITE_URL}/servicios/desarrollo-web`,
      provider: { "@type": "ProfessionalService", name: "MAZZMKT", url: SITE_URL },
      description: seo.description,
    },
  ],
};

function DesarrolloWebPage() {
  return (
    <>
      <SEOHead title={seo.title} description={seo.description} jsonLd={jsonLd} />

      <PageHero
        crumbs={[{ label: "Servicios", to: "/servicios" }, { label: "Desarrollo web" }]}
        title={hero.title}
        subtitle={hero.subtitle}
        actions={
          <>
            <BookCallButton location="web_hero" hero />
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
          <ServiceIntro label="Qué es una web" title={whatIs.title} subtitle={whatIs.subtitle} note={whatIs.vsLanding} link={{ href: "/servicios/landing-pages", label: "Ver landing pages" }} />

          {/* Resumen: qué hacemos, para quién y qué incluye; igual en todas las páginas de servicio */}
          <ServiceOverview data={overview} location="web_resumen" />

          {/* 02 · El proceso, como línea de tiempo: siempre abierto */}
          <ServiceProcess number="02" steps={steps} label="Del primer mensaje a la web publicada: 4 a 6 semanas" />

          {/* 03 · Servicios que lo complementan: el recorrido en 4 etapas y «¿No sabes qué servicio necesitas?» */}
          <RelatedServices number="03" data={related} current="/servicios/desarrollo-web" location="web_relacionados" />
        </div>
      </div>
    </>
  );
}
