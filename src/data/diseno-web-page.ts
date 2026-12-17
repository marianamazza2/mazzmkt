// Contenido de la página /servicios/diseno-web (antes /servicios/desarrollo-web; redirección 301 en vercel.json).
// Palabras clave del 17/12 (entregables/2026-12-17-palabras-clave-por-pagina.md): «diseño web» y «diseño web a medida».
// Los precios salen de data/precios.ts: aquí no se escribe ninguno a mano.
// En los subtítulos, [[corchetes dobles]] marcan las frases que se subrayan solas.
import { formatPrecio, precios } from "@/data/precios";
import type { ServiceOverviewData } from "@/components/services/service-overview";
import type { ProcessStep } from "@/components/services/process-timeline";
import type { RelatedData } from "@/components/services/related-services";
import { receptionist } from "@/data/products";

const mantenimiento = formatPrecio(precios.mantenimientoWeb);

export const seo = {
  title: "Diseño web a medida en Barcelona | MAZZMKT",
  description:
    "Diseño web a medida para tu negocio: diseñamos y programamos tu web con código propio, sin plantillas, lista en 4 a 6 semanas. Desde Barcelona.",
};

export const hero = {
  // «a medida» siempre junto: que la «a» no quede sola al final de la línea
  title: "Diseño web a\u00a0medida",
  subtitle:
    "Diseño web a medida: diseñamos y programamos la web de tu negocio con [[código propio]], sin plantillas. [[Clara]], [[rápida]] y pensada para que tus clientes [[te escriban]].",
};

// Resumen (bajo el hero): qué hacemos, para quién, precio y la lista «Qué hacemos».
// Misma pieza en todas las páginas de servicio (components/services/service-overview.tsx).
export const overview: ServiceOverviewData = {
  statement: "Diseñamos y programamos webs a medida: estructura, diseño, código y SEO, de principio a fin.",
  audience:
    "Para negocios con dos servicios o más que quieren que los encuentren en Google y que su web les traiga clientes, no solo que esté.",
  note: "Hasta 5 páginas · 4 a 6 semanas",
  includes: ["Hasta 5 páginas", "Hasta 12 imágenes con IA", "Diseño a medida", "Código propio", "Pensada para el móvil", "SEO orgánico"],
  extras: `¿Necesitas más páginas o imágenes? Se suman a la propuesta, con su precio aparte. Si lo necesitas, también escribimos los textos y nos ocupamos del mantenimiento, desde ${mantenimiento}.`,
  // Las tres partes del servicio, siguiendo el proceso: estructura y estilo, implementación y publicación
  items: [
    {
      verb: "Estructura y estilo",
      tags: "Secciones | Identidad visual",
      description: "Definimos las secciones de tu web y su estilo. Si tu marca ya tiene identidad, nos la pasas; si no, decidimos juntos qué colores sí y qué colores no.",
    },
    {
      verb: "Implementación",
      tags: "Diseño | Funcionalidad | Código propio",
      description: "Implementamos el diseño y la funcionalidad con código propio, sin plantillas: rápida y pensada para el móvil.",
    },
    {
      verb: "Publicación",
      tags: "Dominio | Google | Publicación",
      description: "Publicamos tu web con tu dominio, preparada para Google, y te la entregamos a tu nombre.",
    },
  ],
};

// 01 · Qué es una web, y en qué se diferencia de una landing page. Siempre a la vista, sin desplegable.
export const whatIs = {
  title: "¿Qué es una web?",
  subtitle:
    "Una web son [[varias páginas]] unidas por un [[menú]]: inicio, servicios, sobre ti, contacto… Cada página habla de una sola cosa. Eso la hace útil para tus clientes, que encuentran rápido lo que buscan, y así [[Google]] sabe qué página enseñar cuando alguien busca.",
  // La diferencia con una landing page, por escrito, debajo del texto anterior
  vsLanding:
    "[[Una landing page, en cambio,]] es una sola página con un único objetivo: que te escriban o te reserven. Si tienes dos servicios o más, te recomendamos una web; para una campaña o un servicio concreto, te basta con una landing.",
};

// 02 · El proceso
export const steps: ProcessStep[] = [
  {
    title: "Reunión inicial",
    description: "Nos escribes y nos reunimos: definimos las secciones y la estructura de tu web, y su identidad visual, con referencias, colores que sí y colores que no.",
  },
  { title: "Primera entrega", description: "Preparamos una versión de prueba con lo que definimos en la reunión." },
  {
    title: "Tu revisión",
    description: "La revisas y nos dices qué ajustar: es el momento de los cambios grandes. Si aún no nos has pasado tus textos e imágenes, nos los envías ahora.",
  },
  {
    title: "Segunda entrega",
    description: "Aplicamos tus ajustes y tu contenido. A partir de aquí solo se ajustan detalles: ya no se añaden secciones ni cambia la distribución.",
  },
  { title: "Revisión final", description: "Le das el último vistazo a la web terminada." },
  { title: "Publicación", description: "La publicamos con tu dominio y te la entregamos, a tu nombre." },
];

// 03 · Servicios que complementan tu web (components/services/related-services.tsx)
export const related: RelatedData = {
  label: "Servicios que complementan tu web",
  title: "Qué más puedes sumar a tu web",
  viewing: "Web a medida",
  intro:
    "Estos son los [[servicios que puedes sumar a tu web]]: algunos van antes o a la vez, como la marca o una landing; otros, cuando ya está publicada, como los anuncios o Tiqsi. Cada uno cubre una etapa: que te reconozcan, que te elijan, que te encuentren y que te reserven.",
  yours: "Tu web",
  stage: 2,
  cards: [
    {
      stage: 1,
      href: "/servicios/branding",
      description: "Tu web nace con una imagen coherente y fácil de reconocer.",
      more: "Si aún no tienes marca, o la que tienes no te representa, comenzamos por ella. Así la web sale con tu logo, tus colores y tu tono desde el primer día.",
    },
    {
      stage: 3,
      href: "/servicios/publicidad",
      description: "Con tu web publicada, lleva visitas de Google e Instagram a ella.",
      more: "Mientras Google te va conociendo, los anuncios te traen visitas desde el primer mes. Y como cada servicio tiene su página, cada anuncio lleva a la página justa.",
    },
    {
      stage: 2,
      href: "/servicios/landing-pages",
      chip: "Junto a tu web",
      description: "Una página para una campaña o un servicio concreto, junto a tu web.",
      more: "Cuando lanzas algo nuevo o te anuncias por un solo servicio, una landing convierte mejor que la web entera: sin menú y con un solo botón.",
    },
    {
      stage: 4,
      href: receptionist.href,
      description: "Atiende y agenda las visitas de tu web, también fuera de horario.",
      more: "Si trabajas con citas, responde dudas y reserva al momento, con la voz de tu marca. Nadie se queda esperando tu respuesta.",
    },
  ],
};
