// Contenido de la página /servicios/branding.
// Qué incluye y plazos: nota «Oferta» (Research Desk, 03/11). Precios en data/precios.ts.
// La identidad sola (sin estrategia) no sale aquí: va en /faqs, porque solo vale si el cliente trae su estrategia.
// En los subtítulos, [[corchetes dobles]] marcan las frases que se subrayan solas.
import type { ServiceOverviewData } from "@/components/services/service-overview";
import type { ProcessStep } from "@/components/services/process-timeline";
import type { RelatedData } from "@/components/services/related-services";
import type { IntroPart } from "@/components/services/service-intro";
import { receptionist } from "@/data/products";

export const seo = {
  title: "Branding e identidad de marca a medida | MAZZMKT",
  description:
    "Captamos la esencia de tu marca, creamos su estrategia y le damos una identidad propia. Branding a medida, de la estrategia al manual. Desde Barcelona.",
};

export const hero = {
  title: "Branding e identidad de marca",
  subtitle:
    "Captamos la [[esencia de tu marca]], creamos su [[estrategia]] y le damos una [[identidad propia]]: una personalidad que se reconoce y se recuerda, mucho más que un logo.",
};

// Resumen (bajo el hero): qué hacemos, para quién, alcance y la lista «Qué hacemos».
// Misma pieza en todas las páginas de servicio (components/services/service-overview.tsx).
export const overview: ServiceOverviewData = {
  statement: "Creamos tu marca de principio a fin: estrategia, dirección creativa e identidad visual, con el manual para usarla bien.",
  audience:
    "Para negocios que comienzan, o que ya funcionan pero sienten que su imagen no los representa.",
  note: "Estrategia e identidad · 5 a 6 semanas",
  includes: [
    "Estrategia de marca",
    "Dirección creativa",
    "Logo y sus versiones",
    "Colores y tipografías",
    "Manual de marca",
    "Archivos para web, redes e imprenta",
    "2 rondas de cambios por fase",
  ],
  extras: "Si ya tienes tu estrategia por escrito, podemos hacer solo la identidad. Las aplicaciones (papelería, packaging o redes) van aparte en la propuesta.",
  // Los tres servicios de marca (en esta página van por nombre, no por verbo)
  items: [
    {
      verb: "Branding",
      tags: "Estrategia | Dirección creativa | Identidad visual",
      description: "Creamos tu marca de principio a fin: la estrategia, la dirección creativa que nace de ella y la identidad visual que la cuenta.",
    },
    {
      verb: "Rebranding",
      tags: "Estrategia | Evolución de marca",
      description: "Revisamos tu estrategia y renovamos tu marca sin perder lo que ya te hace reconocible.",
    },
    {
      verb: "Identidad visual",
      tags: "Dirección creativa | Logo | Colores | Manual",
      description: "Si ya tienes tu estrategia definida, partimos de ella: creamos la dirección creativa y diseñamos el logo, los colores, las tipografías y el manual.",
    },
  ],
};

// 01 · Qué es el branding: estrategia de marca + dirección creativa + identidad visual
export const whatIs = {
  title: "¿Qué es el branding?",
  subtitle:
    "El branding une la [[estrategia de marca]], que define quién eres, y la [[identidad visual]], que lo hace visible. Primero se define la estrategia; de ella nace la [[dirección creativa]] y, de ahí, la identidad.",
  // Debajo: por qué la estrategia importa
  note:
    "[[La estrategia no es un documento bonito para archivar.]] Es la herramienta con la que vas a tomar decisiones sobre tu negocio, y la que nos permite diseñar con criterio, no por lo que queda bien en Pinterest.",
  // Las tres partes, en orden
  parts: [
    {
      title: "Estrategia de marca",
      tags: "Misión | Visión | Valores | Público | Competencia | Tono",
      description:
        "Qué haces, hacia dónde vas y los valores que filtran cada decisión. También a quién le hablas, de quién tienes que diferenciarte y con qué tono de voz te comunicas.",
    },
    {
      title: "Dirección creativa",
      tags: "Concepto de diseño",
      description:
        "El concepto visual que nace de la estrategia y sirve a tus objetivos. No es solo un moodboard: es el criterio con el que se diseña todo lo demás.",
    },
    {
      title: "Identidad visual",
      tags: "Logo | Colores | Tipografías | Manual",
      description: "El logo con sus versiones, los colores, las tipografías y el manual para usarla igual en todas partes.",
    },
  ] as IntroPart[],
};

// 02 · El proceso, según un calendario real de branding: tres paradas de revisión
// (estrategia, identidad visual y propuesta final), cada una con tus comentarios y nuestros ajustes.
export const steps: ProcessStep[] = [
  {
    title: "Inicio",
    description: "Tomamos contacto y te damos acceso a tu portal de cliente, donde nos cuentas tu negocio.",
  },
  {
    title: "Estrategia",
    description: "Esencia, público, voz y posicionamiento: la base de tus decisiones. [[Primera parada:]] te la presentamos y la ajustamos.",
  },
  {
    title: "Identidad visual",
    description: "Logo, tipografía, paleta y sistema visual. [[Segunda parada:]] te la presentamos y la ajustamos.",
  },
  {
    title: "Aplicaciones",
    description: "Tu marca cobra vida en mockups. [[Tercera parada:]] te presentamos la propuesta final.",
  },
  { title: "Ajustes finales", description: "Con tus comentarios, hacemos los últimos retoques." },
  {
    title: "Entrega",
    description: "Offboarding: el manual y todos los archivos, listos para digital e imprenta.",
  },
];

// 03 · Servicios que complementan tu marca (components/services/related-services.tsx)
export const related: RelatedData = {
  label: "Servicios que complementan tu marca",
  title: "Cómo continuar con tu marca",
  viewing: "Branding",
  intro:
    "Con tu marca definida, estos son los [[servicios con los que puedes continuar]]: primero, una web o una landing donde te elijan; después, con ella publicada, los anuncios y Tiqsi. Cada uno cubre una etapa: que te reconozcan, que te elijan, que te encuentren y que te reserven.",
  yours: "Tu marca",
  stage: 1,
  cards: [
    {
      stage: 1,
      href: "/servicios/branding",
      chip: "Comienza aquí",
      description: "Estrategia, dirección creativa e identidad: la base de todo lo demás.",
      more: "Todo lo que hagas después, la web, los anuncios o tus redes, sale de aquí. Por eso comenzamos por la marca.",
    },
    {
      stage: 3,
      href: "/servicios/publicidad",
      description: "Con tu web publicada, que tu marca llegue a quien te busca en Google e Instagram.",
      more: "Con la identidad definida, tus anuncios se ven coherentes desde el primer día, y quien los ve comienza a reconocerte.",
    },
    {
      stage: 2,
      href: "/servicios/desarrollo-web",
      description: "El siguiente paso: tu marca, convertida en una web que trabaja por ti.",
      more: "Llevamos tus colores, tipografías y tono a una web a medida. Si tienes un solo servicio o una campaña, comenzamos por una landing.",
    },
    {
      stage: 4,
      href: receptionist.href,
      description: "Que te atiendan y te agenden con la voz de tu marca.",
      more: "Tiqsi habla con el tono que definimos en la estrategia, y responde y reserva a cualquier hora.",
    },
  ],
};
