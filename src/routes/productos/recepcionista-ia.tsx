import { createFileRoute } from "@tanstack/react-router";
import { m } from "framer-motion";
import { SEOHead } from "@/components/seo/SEOHead";
import { SectionHeading } from "@/components/sections/section-heading";
import { TiqsiHero } from "@/components/product/tiqsi-hero";
import { TiqsiFeatures } from "@/components/product/tiqsi-features";
import { TiqsiSummary } from "@/components/product/tiqsi-summary";
import { ServiceProcess } from "@/components/services/service-process";
import { ServiceIntro } from "@/components/services/service-intro";
import { RelatedServices } from "@/components/services/related-services";
import { receptionist } from "@/data/products";
import { tiqsiVideo } from "@/data/tiqsi-video";
import { features, featuresNote, processNote, related, steps, summary, testimonials, whatIs } from "@/data/receptionist-page";

export const Route = createFileRoute("/productos/recepcionista-ia")({
  component: TiqsiPage,
});

// Tiqsi product page: the video leads (hero), then 01 what it is, 02 the product up close, the summary,
// 03 how we work and 04 related services. The questions live in /faqs. No price: it is given on the call.
// Texts are in data/receptionist-page.ts and the video in data/tiqsi-video.ts.

const SITE_URL = "https://www.mazzmkt.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Tiqsi, recepcionista con IA",
      serviceType: "Recepcionista con inteligencia artificial para centros de estética y negocios con citas",
      url: `${SITE_URL}${receptionist.href}`,
      provider: { "@type": "ProfessionalService", "@id": `${SITE_URL}/#empresa`, name: "MAZZMKT", url: SITE_URL },
      areaServed: "ES",
      description:
        "Tiqsi, recepcionista con IA para negocios que viven de las citas: atiende por chat las 24 horas, contesta las dudas y da cita en la agenda del negocio.",
    },
    {
      "@type": "VideoObject",
      name: tiqsiVideo.title,
      description: tiqsiVideo.description,
      thumbnailUrl: `${SITE_URL}${tiqsiVideo.desktop.poster}`,
      contentUrl: `${SITE_URL}${tiqsiVideo.desktop.src}`,
      uploadDate: tiqsiVideo.uploadDate,
      duration: tiqsiVideo.isoDuration,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: receptionist.name, item: `${SITE_URL}${receptionist.href}` },
      ],
    },
  ],
};

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

function TiqsiPage() {
  // Testimonials only show when there are any; the numbering adapts
  const hasTestimonials = testimonials.length > 0;
  const relatedNumber = hasTestimonials ? "05" : "04";

  return (
    <>
      <SEOHead
        title="Tiqsi, recepcionista con IA para centros de estética"
        description="Recepcionista con IA para centros de estética: contesta a tus clientes por chat y les da cita en tu agenda, las 24 horas."
        jsonLd={jsonLd}
      />

      <TiqsiHero />

      <div className="bg-dark">
        <div className="container mx-auto px-5 md:px-6">
          <ServiceIntro label="Qué es Tiqsi" title={whatIs.title} subtitle={whatIs.subtitle} note={whatIs.note} />
          <TiqsiFeatures number="02" items={features} note={featuresNote} />
          <TiqsiSummary data={summary} location="tiqsi_resumen" />
          <ServiceProcess number="03" steps={steps} label="De tu alta a Tiqsi atendiendo: 1 a 2 semanas" note={processNote} />

          {/* Testimonials (only when there are any) */}
          {hasTestimonials && (
            <section className="border-t border-light/13 py-10 md:py-16">
              <SectionHeading number="04" label="Negocios que ya la usan" title="Lo que dicen" />
              <div className="grid gap-8 md:grid-cols-2 md:gap-6">
                {testimonials.map((t) => (
                  <m.figure key={t.name} {...reveal} className="border-t border-light/13 pt-6">
                    <blockquote className="text-[18px] md:text-[22px] font-medium leading-[1.4] text-light">
                      &laquo;{t.quote}&raquo;
                    </blockquote>
                    <figcaption className="mt-5 font-mono text-[12px] uppercase text-[#a1a1a1]" style={{ letterSpacing: "0.08em" }}>
                      {t.name} · {t.role}
                    </figcaption>
                  </m.figure>
                ))}
              </div>
            </section>
          )}

          <RelatedServices number={relatedNumber} data={related} current={receptionist.href} location="agentes_relacionados" />
        </div>
      </div>
    </>
  );
}
