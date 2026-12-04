import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";
import { SEOHead } from "@/components/seo/SEOHead";
import { PageHero } from "@/components/sections/page-hero";
import { ServiceOverview } from "@/components/services/service-overview";
import { ServiceProcess } from "@/components/services/service-process";
import { ServiceIntro } from "@/components/services/service-intro";
import { RelatedServices } from "@/components/services/related-services";
import { BookCallButton } from "@/components/product/book-call-button";
import { hero, overview, related, seo, steps, whatIs } from "@/data/desarrollo-a-medida-page";

export const Route = createFileRoute("/servicios/desarrollo-a-medida")({
  component: DesarrolloAMedidaPage,
});

// Página de servicio 5 de 5 («Programación a medida» en el menú). Mismo esquema que /servicios/desarrollo-web: hero, 01 qué es (siempre a la vista),
// resumen en un cuadro, 02 así trabajamos (siempre abierto) y 03 servicios que lo complementan.
// Los textos están en data/desarrollo-a-medida-page.ts. Sin precio: solo el diagnóstico.

const SITE_URL = "https://www.mazzmkt.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Programación a medida",
      serviceType: "Aplicaciones web y software a medida",
      url: `${SITE_URL}/servicios/desarrollo-a-medida`,
      provider: { "@type": "ProfessionalService", name: "MAZZMKT", url: SITE_URL },
      description: seo.description,
    },
  ],
};

function DesarrolloAMedidaPage() {
  return (
    <>
      <SEOHead title={seo.title} description={seo.description} jsonLd={jsonLd} />

      <PageHero
        crumbs={[{ label: "Servicios", to: "/servicios" }, { label: "Programación a medida" }]}
        title={hero.title}
        subtitle={hero.subtitle}
        actions={
          <>
            <BookCallButton location="a_medida_hero" hero />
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
          <ServiceIntro label="Qué resuelve" title={whatIs.title} subtitle={whatIs.subtitle} />

          {/* Resumen: qué hacemos, para quién y qué incluye; igual en todas las páginas de servicio */}
          <ServiceOverview data={overview} location="a_medida_resumen" />

          {/* 02 · El proceso, como línea de tiempo: siempre abierto */}
          <ServiceProcess number="02" steps={steps} label="De la auditoría al sistema completo, con entregas cada mes" />

          {/* 03 · Servicios que lo complementan: el recorrido en 4 etapas y «¿No sabes qué servicio necesitas?» */}
          <RelatedServices number="03" data={related} current="/servicios/desarrollo-a-medida" location="a_medida_relacionados" />
        </div>
      </div>
    </>
  );
}
