// Contenido de la página /servicios/publicidad.
// Palabras clave del 17/12: «publicidad en Google» y «publicidad en Instagram». «Meta» casi no se busca:
// en el texto visible se dice «Instagram y Facebook».
// Qué incluye: nota «Oferta» (Research Desk, 21/11). Los precios salen de data/precios.ts.
// Criterios de la estrategia: en Google, búsquedas concretas por sector y zona; en Meta, sobre todo
// volver a llegar a quien ya visitó la web; y nada de anuncios sin una web o landing que convierta.
// En los subtítulos, [[corchetes dobles]] marcan las frases que se subrayan solas.
import { formatPrecio, precios } from "@/data/precios";
import type { ServiceOverviewData } from "@/components/services/service-overview";
import type { ProcessStep } from "@/components/services/process-timeline";
import type { RelatedData } from "@/components/services/related-services";
import type { IntroPart } from "@/components/services/service-intro";
import { receptionist } from "@/data/products";

const puestaEnMarcha = formatPrecio(precios.publicidadPuestaEnMarcha);

export const seo = {
  title: "Publicidad en Google e Instagram | MAZZMKT",
  description:
    "Publicidad en Google e Instagram para tu negocio: gestionamos tus anuncios y te damos un informe claro cada mes. Para negocios que quieren más contactos.",
};

export const hero = {
  title: "Publicidad en Google e Instagram",
  subtitle:
    "Gestionamos tus anuncios en [[Google]] e [[Instagram]] para que te lleguen [[clientes]], no solo clics. Con un [[informe claro]] cada mes.",
};

// Resumen (bajo el hero): qué hacemos, para quién, alcance y la lista «Qué hacemos».
// Misma pieza en todas las páginas de servicio (components/services/service-overview.tsx).
export const overview: ServiceOverviewData = {
  statement: "Montamos y gestionamos tus anuncios en Google, Instagram y Facebook, y medimos cuáles te traen clientes.",
  audience: "Para negocios que ya tienen una web o una landing que convierte y quieren que les lleguen más contactos.",
  note: "Campañas de 1 mes o de 3 meses en adelante",
  includes: [
    "Puesta en marcha de la campaña",
    "Medición de conversiones",
    "Gestión cada mes",
    "Informe mensual claro",
    "En Google, en Instagram y Facebook, o en ambos",
    "Campañas de 1 mes o más",
  ],
  extras: `La puesta en marcha, ${puestaEnMarcha} + IVA, se paga una sola vez. Lo que inviertes en anuncios lo pagas tú directamente a Google o a Instagram y Facebook. Si aún no tienes una web o una landing que convierta, comenzamos por ahí.`,
  // Las tres cosas que hacemos, por nombre
  items: [
    {
      verb: "Google Ads",
      tags: "Búsquedas | Sector | Zona",
      description: "Tus anuncios salen cuando alguien busca lo que ofreces, con búsquedas concretas de tu sector y tu zona, no con términos genéricos que gastan sin traer clientes.",
    },
    {
      verb: "Instagram y Facebook",
      tags: "Instagram | Facebook | Visitas de tu web",
      description: "Anuncios en Instagram y Facebook, sobre todo para volver a llegar a quien ya visitó tu web y no te escribió.",
    },
    {
      verb: "Medición y resultados",
      tags: "Conversiones | Informe mensual",
      description: "Antes de encender, medimos formularios, llamadas y reservas. Cada mes te contamos qué trae cada euro, y ajustamos o apagamos lo que no funciona.",
    },
  ],
};

// 01 · Qué campaña necesitas: según el objetivo y el punto del funnel en el que está el negocio
export const whatIs = {
  title: "¿Qué campaña necesitas?",
  subtitle:
    "Depende de [[lo que quieres conseguir]] y de [[en qué punto está tu negocio]]. Lo que se pide no siempre es lo que conviene: por eso, antes de nada, te recomendamos el tipo de campaña que necesitas.",
  note: "En todas, una condición: [[no encendemos anuncios sin una web o landing que convierta]], ni sin medir lo que pasa después del clic.",
  parts: [
    {
      title: "Visibilidad",
      tags: "Google Ads | Búsquedas",
      description: "Que aparezcas cuando alguien busca lo que ofreces, aunque aún no te conozca.",
    },
    {
      title: "Posicionamiento",
      tags: "Marca | Instagram | Recuerdo",
      description: "Que tu marca esté delante de tu público, una y otra vez, para que piense en ti cuando te necesite.",
    },
    {
      title: "Captación",
      tags: "Contactos | Reservas | Gestión mensual",
      description: "Que te escriban o te reserven: campañas para conseguir clientes, que seguimos gestionando cada mes.",
    },
  ] as IntroPart[],
};

// 02 · El proceso: hasta la campaña en marcha y su informe. La gestión de cada mes va en `processNote`.
export const steps: ProcessStep[] = [
  { title: "Tu objetivo", description: "Nos cuentas qué quieres conseguir y vemos en qué punto está tu negocio." },
  { title: "Propuesta", description: "Te recomendamos el tipo de campaña que necesitas. Con tu OK, comenzamos." },
  {
    title: "Puesta en marcha",
    description: "Estudiamos cómo te busca la gente, ordenamos las búsquedas, excluimos las que no sirven y redactamos los anuncios.",
  },
  { title: "Cuenta y web", description: "Configuramos la cuenta, preparamos tu web y medimos cada formulario, llamada y reserva." },
  { title: "Campaña en marcha", description: "Encendemos los anuncios, medimos y ajustamos mientras corren." },
  { title: "Informe", description: "Vemos qué ha funcionado y qué no, y aprendes cómo te busca de verdad tu cliente." },
];

// Debajo de la línea de tiempo: duración de las campañas y gestión de cada mes
export const processNote =
  "[[Campañas de un mes o de varios.]] Una campaña puntual dura un mes. Para saber cómo te busca de verdad tu cliente, y no cómo creemos que te busca, hacen falta al menos 3 meses. En las de captación, además, seguimos gestionando y ajustando la campaña cada mes.";

// 03 · Servicios que complementan tus anuncios (components/services/related-services.tsx)
export const related: RelatedData = {
  label: "Servicios que complementan tus anuncios",
  title: "Qué más puedes sumar a tus anuncios",
  viewing: "Publicidad",
  intro:
    "Estos son los [[servicios que puedes sumar a tus anuncios]]: los que van antes, como tu marca y una web o landing que convierta, y los que van después, como Tiqsi, para atender y reservar a quien llega. Cada uno cubre una etapa: que te reconozcan, que te elijan, que te encuentren y que te reserven.",
  yours: "Tus anuncios",
  stage: 3,
  cards: [
    {
      stage: 1,
      href: "/servicios/branding",
      description: "Anuncios que se reconocen al momento, con tu imagen y tu tono.",
      more: "Con una marca clara, cada anuncio suma: la gente te recuerda y, la próxima vez que te ve, ya te reconoce.",
    },
    {
      stage: 3,
      href: "/servicios/publicidad",
      description: "Google, Instagram y Facebook, con medición e informe cada mes.",
      more: "Medimos formularios, llamadas y reservas antes de encender, y ajustamos o apagamos lo que no funciona.",
    },
    {
      stage: 2,
      href: "/servicios/landing-pages",
      description: "Antes de anunciarte: la página a la que llegan tus anuncios, pensada para que te escriban.",
      more: "No encendemos anuncios sin una página que convierta. Si te anuncias por un servicio o una campaña, una landing; si tienes varios, una web.",
    },
    {
      stage: 4,
      href: receptionist.href,
      description: "Que cada visita de tus anuncios pueda reservar al momento.",
      more: "Si trabajas con citas, Tiqsi responde y agenda a cualquier hora. No pierdes a quien llega de noche.",
    },
  ],
};
