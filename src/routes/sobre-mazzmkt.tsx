import { createFileRoute } from "@tanstack/react-router";
import { imageSize } from "@/lib/image-size";
import { motion } from "framer-motion";

import { SEOHead } from "@/components/seo/SEOHead";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { Molinillo } from "@/components/brand/molinillo";
import { mobileTextLink } from "@/components/ui/mobile-text-link";

export const Route = createFileRoute("/sobre-mazzmkt")({
  component: SobreMiPage,
});

// Los cuatro valores (Estrategia MAZZMKT, 03/11): los filtros de cada decisión, con cómo se notan en la práctica
const valores = [
  {
    title: "Claridad",
    text: "Siempre sabes en qué estamos y por qué: fechas claras, avances que te presentamos en reuniones y nada de tecnicismos sin explicar.",
    short: "Fechas claras, avances en reuniones y nada de tecnicismos sin explicar.",
  },
  {
    title: "Cercanía",
    text: "Te escuchamos de verdad y hablamos como personas, no como una agencia. Trato humano y relajado, sin estructuras rígidas.",
    short: "Te escuchamos de verdad y hablamos como personas.",
  },
  {
    title: "Autenticidad",
    text: "Nada de plantillas ni fórmulas copiadas. Captamos la esencia de tu marca para que se parezca a ti, y nos mostramos tal como somos.",
    short: "Nada de plantillas: tu marca se parece a ti.",
  },
  {
    title: "Calidad que se ve",
    text: "No la prometemos: te la enseñamos en cada entrega. Orden, detalle y un resultado que impacta.",
    short: "No la prometemos: te la enseñamos en cada entrega.",
  },
];

// La persona detrás. Foto en public/images; mientras "photo" esté vacío se muestra un hueco reservado.
// Página «Sobre»: la empresa y la persona que está detrás, para Google
const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: "https://www.mazzmkt.com/sobre-mazzmkt",
  about: { "@id": "https://www.mazzmkt.com/#empresa" },
  mainEntity: {
    "@type": "Person",
    "@id": "https://www.mazzmkt.com/#mariana",
    name: "Mariana Mazzariello",
    jobTitle: "Fundadora de MAZZMKT",
    description: "Diseño, código y automatización. Viene de recursos humanos, se enamoró del diseño y acabó programando.",
    image: "https://www.mazzmkt.com/images/IMG_7931.webp",
    worksFor: { "@id": "https://www.mazzmkt.com/#empresa" },
    address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
  },
};

const fundadora = {
  name: "Hola, soy Mariana",
  role: "Fundadora · Diseño, código y automatización",
  roleShort: "Diseño, código y automatización",
  photo:"/images/IMG_7931.webp",
  bioShort:
    "Vengo de recursos humanos, me enamoré del diseño y acabé programando. Creé mazzmkt para escucharte, encontrar soluciones y dar forma a tus ideas: desde tu marca hasta tu web y la automatización de tu negocio.",
  bio: "Vengo de recursos humanos, me enamoré del diseño y acabé programando. Creé mazzmkt para escucharte, encontrar soluciones y dar forma a tus ideas: desde tu marca hasta tu web y la automatización de tu negocio. Me implico en todo el proceso con un objetivo: que el resultado te represente, funcione y que te sientas feliz con lo que hemos creado juntos.",
  equipoShort:
    "Cuando un proyecto lo necesita, se suman especialistas de confianza (fotografía, copy, desarrollo, publicidad) con el mismo método.",
  equipo:
    "Cuando un proyecto lo necesita, se suman manos, especialistas de confianza (fotografía, copy, desarrollo, diseño, publicidad etc) que trabajan con el mismo método. En equipo, siempre es mejor.",
};

// Fila de columnas separadas por una línea arriba (número en mono, titular y texto),
// la misma pieza que los pasos del proceso en la página del Recepcionista IA y "Lo que hacemos" en la home.
// En móvil: filas con título y una línea, sin número (como el resto de listas de la web)
function Columnas({ items }: { items: { title: string; text: string; short: string }[] }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 md:gap-6">
      {items.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="border-t border-light/13 py-[18px] md:py-0 md:pt-6"
        >
          <span className="hidden md:inline font-mono text-[13px] text-light/50">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="normal-case md:mt-10 mb-1 md:mb-3 text-[20px] md:text-[24px] leading-[1.1] tracking-[-0.025em] font-bold text-light">
            {item.title}
          </h3>
          <p className="text-[14px] leading-[1.5] md:text-[16px] md:leading-[1.6] text-[#a1a1a1] max-w-[340px]">
            <span className="md:hidden">{item.short}</span>
            <span className="hidden md:inline">{item.text}</span>
          </p>
        </motion.div>
      ))}
    </div>
  );
}

function SobreMiPage() {
  return (
    <>
      <SEOHead
        title="Sobre MAZZMKT | Soluciones digitales"
        description="MAZZMKT, soluciones digitales a medida en Barcelona: creamos tu marca, la llevamos al mundo digital y automatizamos tu negocio, con diseño y código propios."
        jsonLd={aboutSchema}
      />

      <PageHero
        crumbs={[{ label: "Sobre MAZZMKT" }]}
        title={<>Humano<br />y digital</>}
        subtitle="Llegas sin marca y te vas con una identidad que te representa, una web que no se parece a ninguna otra y un negocio que funciona solo."
      />

      {/* En móvil, la fundadora va justo después del hero (la persona primero);
          en ordenador se mantiene el orden del HTML */}
      <div className="flex flex-col">
      {/* 01 · Valores */}
      <section className="bg-dark border-t border-light/13 py-16 md:border-t-0 md:pt-16 md:pb-20 max-md:order-2">
        <div className="container mx-auto px-5 md:px-6">
          <SectionHeading
            number="01"
            hideNumberOnMobile
            label="Creemos en"
            title="Valores"
            subtitle="No son palabras bonitas: son [[los filtros por los que pasa cada decisión]], desde cómo te atendemos hasta cómo diseñamos tu marca."
            subtitleClassName="hidden md:block"
            className="mb-4 md:mb-10"
          />
          <p className="md:hidden -mt-1 mb-6 text-[15px] leading-[1.6] text-[#a1a1a1]">
            No son palabras bonitas: son los filtros por los que pasa cada decisión.
          </p>
          <Columnas items={valores} />
        </div>
      </section>

      {/* 02 · Historia */}
      <section id="quienes-somos" className="bg-dark border-t border-light/13 py-16 md:border-t-0 md:py-20 max-md:order-3">
        <div className="container mx-auto px-5 md:px-6">
          <SectionHeading number="02" hideNumberOnMobile label="Detrás de MAZZMKT" title="Historia" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="text-body text-[#a1a1a1] mb-4 md:mb-6">
              MAZZMKT nació de las ganas de tener algo propio, de divertirnos trabajando y de estar a la vanguardia de
              todo lo que hoy permite la inteligencia artificial.{" "}
              <span className="hidden md:inline">
                Detrás hay una mezcla poco habitual: recursos humanos, diseño y código.{" "}
              </span>
              Primero entendemos a las personas; después, los píxeles.
            </p>
            <p className="text-body text-[#a1a1a1] mb-4 md:mb-6">
              Somos un estudio pequeño, y eso juega a tu favor: quien diseña tu marca es quien la programa y quien
              automatiza tu negocio. Sin plantillas, sin intermediarios y sin teléfono escacharrado.
              {/* En móvil se quita: repite la frase del hero */}
              <span className="hidden md:inline">
                {" "}Llegas sin marca y te vas con una identidad que te representa, una web que no se parece a ninguna
                otra y procesos que funcionan solos.
              </span>
            </p>
            <p className="hidden md:block text-body text-[#a1a1a1] mb-5 md:mb-8">
              Trabajamos con negocios que quieren verse y funcionar a la altura de lo que valen, porque creemos que
              cualquier negocio, sepa o no de tecnología, puede crecer con las mismas herramientas que los grandes y
              verse igual de bien. Nuestro trabajo es darle movimiento.
              <Molinillo className="ml-2 h-[0.7em] w-[0.7em] align-baseline" />
            </p>

            {/* En móvil, enlaces de texto: el único botón relleno de la página es el del cierre */}
            <div className="flex flex-wrap gap-x-7 gap-y-3 md:gap-3">
              <a
                href="https://instagram.com/mazzmkt"
                target="_blank"
                rel="noopener noreferrer"
                className={mobileTextLink}
                style={{ letterSpacing: "0.09em" }}
              >
                <svg className="hidden md:block w-[15px] h-[15px] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>INSTAGRAM</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href="https://linkedin.com/company/mazzmkt"
                target="_blank"
                rel="noopener noreferrer"
                className={mobileTextLink}
                style={{ letterSpacing: "0.09em" }}
              >
                <svg className="hidden md:block w-[15px] h-[15px] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>LINKEDIN</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 03 · La persona detrás: el único bloque en primera persona */}
      <section className="bg-dark border-t border-light/13 py-16 md:border-t-0 md:py-20 max-md:order-1">
        <div className="container mx-auto px-5 md:px-6">
          {/* En móvil, solo la etiqueta: el titular es «Hola, soy Mariana» */}
          <p className="md:hidden mb-4 font-mono text-[11px] font-medium uppercase text-light/60" style={{ letterSpacing: "0.13em" }}>
            La fundadora
          </p>
          <div className="hidden md:block">
            <SectionHeading number="03" label="La fundadora" title="Quién está detrás" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-6 md:gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12 lg:gap-16 md:items-center"
          >
            <div className="aspect-[4/3] md:aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-sm border border-light/13 bg-light/[0.03]">
              {fundadora.photo ? (
                <img
                  src={fundadora.photo}
                  alt={`${fundadora.name}, fundadora de MAZZMKT`}
                  {...imageSize(fundadora.photo)}
                  decoding="async"
                  className="h-full w-full object-cover grayscale"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Molinillo className="h-12 w-12 text-light/20" />
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <p className="max-md:order-2 mt-2 md:mt-0 mb-0 md:mb-5 font-mono text-[11px] md:text-[13px] font-medium uppercase text-light/60" style={{ letterSpacing: "0.13em" }}>
                <span className="md:hidden">{fundadora.roleShort}</span>
                <span className="hidden md:inline">{fundadora.role}</span>
              </p>
              <h3 className="max-md:order-1 normal-case font-heading text-subsection-title font-bold leading-[1] md:leading-[0.92] tracking-[-0.04em] md:tracking-[-0.045em] text-light">
                {fundadora.name}
              </h3>
              <p className="max-md:order-3 text-body text-[#a1a1a1] mt-4 md:mt-8 max-w-xl">
                <span className="md:hidden">{fundadora.bioShort}</span>
                <span className="hidden md:inline">{fundadora.bio}</span>
              </p>
              {/* En móvil, una línea gris sin separador; en ordenador, destacado bajo una línea */}
              <p className="max-md:order-4 mt-4 text-[14px] leading-[1.5] text-[#a1a1a1] md:mt-8 md:pt-8 md:border-t md:border-light/13 md:text-[16px] md:leading-[1.6] md:text-light max-w-xl">
                <span className="md:hidden">{fundadora.equipoShort}</span>
                <span className="hidden md:inline">{fundadora.equipo}</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      </div>
    </>
  );
}
