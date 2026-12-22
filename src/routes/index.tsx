import { createFileRoute } from "@tanstack/react-router";
import { SEOHead } from "@/components/seo/SEOHead";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { AuditorCta } from "@/components/sections/auditor-cta";
import { WhyUs } from "@/components/sections/why-us";
import { AiAgents } from "@/components/sections/ai-agents";
import { Projects } from "@/components/sections/projects";
import { GoogleReviews } from "@/components/sections/google-reviews";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const homeSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.mazzmkt.com/#website",
  "url": "https://www.mazzmkt.com",
  "name": "MAZZMKT | Soluciones digitales",
  "inLanguage": "es-ES",
  "publisher": { "@id": "https://www.mazzmkt.com/#empresa" },
};

function HomePage() {
  return (
    <>
      <SEOHead
        title="MAZZMKT | Soluciones digitales en Barcelona: webs y marcas"
        description="Soluciones digitales en Barcelona: diseño web con código propio, branding y automatización con IA. Hacemos lo que tu negocio necesita para crecer."
        jsonLd={homeSchema}
      />
      <Hero />
      {/* 01 Lo que hacemos (+ franja del análisis gratuito) · 02 Por qué MAZZMKT · 03 Proyectos · 04 Nuestro producto */}
      <Services />
      <AuditorCta />
      <WhyUs />
      <Projects />
      <AiAgents />
      <GoogleReviews />
    </>
  );
}
