import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SEOHead } from "@/components/seo/SEOHead";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { ReceptionistDemo } from "@/components/product/receptionist-demo";
import { BookCallButton } from "@/components/product/book-call-button";
import { ServiceOverview } from "@/components/services/service-overview";
import { ServiceProcess } from "@/components/services/service-process";
import { ServiceIntro } from "@/components/services/service-intro";
import { RelatedServices } from "@/components/services/related-services";
import { receptionist } from "@/data/products";
import { Marks } from "@/components/ui/underline-mark";
import { demo, overview, processNote, related, steps, testimonials, whatIs } from "@/data/receptionist-page";

export const Route = createFileRoute("/productos/recepcionista-ia")({
  component: TiqsiPage,
});

// Página de Tiqsi, la recepcionista con IA. Sigue el esquema de las páginas de servicio:
// hero, 01 qué es (siempre a la vista), resumen en un cuadro (con lo esencial del portal), 02 la demo,
// 03 así trabajamos y 04 servicios que la complementan. Las preguntas van en /faqs.
// Los textos están en data/receptionist-page.ts. Sin precio: se da en la llamada.

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Tiqsi, recepcionista con IA",
  serviceType: "Recepcionista virtual con inteligencia artificial para webs de negocios",
  url: "https://www.mazzmkt.com/productos/recepcionista-ia",
  provider: {
    "@type": "ProfessionalService",
    "@id": "https://www.mazzmkt.com/#empresa",
    name: "MAZZMKT",
    url: "https://www.mazzmkt.com",
  },
  areaServed: "ES",
  description:
    "Tiqsi, recepcionista con IA para negocios que viven de las citas: atiende por chat las 24 horas, contesta las dudas y da cita en la agenda del negocio.",
};

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

function TiqsiPage() {
  // Los testimonios solo aparecen cuando los hay; la numeración se ajusta sola
  const hasTestimonials = testimonials.length > 0;
  const n = (i: number) => String(i).padStart(2, "0");
  const relatedNumber = hasTestimonials ? 5 : 4;

  return (
    <>
      <SEOHead
        title="Tiqsi, recepcionista con IA para tu web | MAZZMKT"
        description="Tiqsi es la recepcionista con IA para clínicas: contesta a tus clientes por chat y les da cita en tu agenda, las 24 horas y con las reglas de tu negocio."
        jsonLd={jsonLd}
      />

      {/* En móvil, el chat va justo después del hero: enseñar antes que explicar.
          En ordenador se mantiene el orden del HTML */}
      <div className="flex flex-col">
      <div className="max-md:order-1">
      <PageHero
        meta="En marcha en 1 a 2 semanas"
        stackActions
        crumbs={[{ label: "Productos" }, { label: receptionist.name }]}
        title={
          <>
            Tiqsi, tu
            <br />
            recepcionista con&nbsp;IA
          </>
        }
        subtitle={
          <>
            <span className="md:hidden">Atiende a tus clientes por chat las 24 horas y les da cita en tu agenda.</span>
            <span className="hidden md:inline">
              <Marks text="Atiende a tus clientes por chat [[las 24 horas]], les contesta y les da cita en tu agenda, con las reglas de tu negocio, mientras tú trabajas o descansas." />
            </span>
          </>
        }
        actions={
          <>
            <BookCallButton location="agentes_hero" hero />
            <a
              href="#demo"
              className="self-center inline-flex items-center justify-center gap-3 py-3 font-mono text-[12px] font-semibold uppercase text-light underline decoration-light/30 underline-offset-[6px] md:self-auto md:no-underline md:rounded-[40px] md:border md:border-light/30 md:px-8 md:py-[15px] md:text-[13px] md:transition-colors md:hover:border-light"
              style={{ letterSpacing: "0.09em" }}
            >
              <span className="md:hidden">VER CÓMO ATIENDE</span>
              <span className="hidden md:inline">VER CÓMO FUNCIONA</span>
              <ArrowDown className="hidden md:block h-4 w-4" strokeWidth={1.5} />
            </a>
          </>
        }
      />

      </div>

      <div className="bg-dark max-md:order-3">
        <div className="container mx-auto px-5 md:px-6">
          {/* 01 · Qué es Tiqsi: siempre a la vista en ordenador; en móvil se quita porque repite el hero */}
          <div className="hidden md:block">
            <ServiceIntro label="Qué es Tiqsi" title={whatIs.title} subtitle={whatIs.subtitle} note={whatIs.note} />
          </div>

          {/* Resumen: qué hace, para quién y qué incluye; la misma pieza que las páginas de servicio */}
          <ServiceOverview data={overview} location="agentes_resumen" />
        </div>
      </div>

      {/* 02 · La demo: el chat animado */}
      <div className="max-md:order-2">
      <ReceptionistDemo
        number="02"
        title="Así atiende"
        subtitle="Responde a cualquier hora, [[ofrece los huecos]] libres de tu agenda y confirma la cita por email. No son guiones rígidos: entiende a cada cliente y responde como lo haría tu mejor recepcionista."
        businessName={demo.businessName}
        conversation={demo.conversation}
        cta={<BookCallButton location="agentes_demo" />}
      />
      </div>

      <div className="bg-dark max-md:order-4">
        <div className="container mx-auto px-5 md:px-6">
          {/* 03 · El proceso, como línea de tiempo: siempre abierto, con las condiciones debajo */}
          <ServiceProcess number="03" steps={steps} label="De tu alta a Tiqsi atendiendo: 1 a 2 semanas" note={processNote} />

          {/* Testimonios (solo cuando los haya) */}
          {hasTestimonials && (
            <section className="border-t border-light/13 py-10 md:py-16">
              <SectionHeading number="04" label="Negocios que ya la usan" title="Lo que dicen" />
              <div className="grid gap-8 md:grid-cols-2 md:gap-6">
                {testimonials.map((t) => (
                  <motion.figure key={t.name} {...reveal} className="border-t border-light/13 pt-6">
                    <blockquote className="text-[18px] md:text-[22px] font-medium leading-[1.4] text-light">
                      &laquo;{t.quote}&raquo;
                    </blockquote>
                    <figcaption className="mt-5 font-mono text-[12px] uppercase text-[#a1a1a1]" style={{ letterSpacing: "0.08em" }}>
                      {t.name} · {t.role}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </section>
          )}

          {/* 04 (o 05 con testimonios) · Servicios que la complementan: el recorrido en 4 etapas y «¿No sabes qué servicio necesitas?».
              Las preguntas de Tiqsi están en /faqs (25/11), enlazadas desde «Así trabajamos» */}
          <RelatedServices number={n(relatedNumber)} data={related} current={receptionist.href} location="agentes_relacionados" />
        </div>
      </div>
      </div>
    </>
  );
}
