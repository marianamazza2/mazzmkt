// Contenido de la página /servicios/landing-pages.
// Los precios salen de data/precios.ts: aquí no se escribe ninguno a mano.
// En los subtítulos, [[corchetes dobles]] marcan las frases que se subrayan solas.
import { formatPrecio, precios } from "@/data/precios";
import type { ServiceOverviewData } from "@/components/services/service-overview";
import type { ProcessStep } from "@/components/services/process-timeline";
import type { RelatedData } from "@/components/services/related-services";
import { receptionist } from "@/data/products";

const ampliada = formatPrecio(precios.landingAmpliada);

export const seo = {
  title: "Landing pages a medida para tus campañas | MAZZMKT",
  description:
    "Landing pages para tus campañas de Google e Instagram: claras, rápidas y pensadas para que te escriban. Listas en 2 a 3 semanas, desde Barcelona.",
};

export const hero = {
  title: "Landing pages a\u00a0medida",
  subtitle:
    "Una sola página, con [[un mensaje claro]] y [[un solo botón]]: pensada para que quien llega desde tus anuncios [[te escriba]] o [[reserve]].",
};

// Resumen (bajo el hero): qué hacemos, para quién, alcance y la lista «Qué hacemos».
// Misma pieza en todas las páginas de servicio (components/services/service-overview.tsx).
export const overview: ServiceOverviewData = {
  statement: "Diseñamos y programamos landing pages a medida: una página, un mensaje y una sola acción.",
  audience:
    "Para negocios con un servicio concreto, una campaña en Google o Instagram o un lanzamiento, que necesitan que quien llega les escriba o reserve.",
  note: "Una página · 2 a 3 semanas",
  includes: ["Una página", "5 imágenes con IA", "Diseño a medida", "Código propio", "Pensada para el móvil", "A tu nombre"],
  extras: `¿Quieres contar 2 o 3 servicios? La landing ampliada, con 8 imágenes, sale desde ${ampliada} + IVA. Si lo necesitas, también escribimos los textos.`,
  // Las tres cosas que hacemos en cada landing, con un verbo cada una
  items: [
    {
      verb: "Diseñamos",
      tags: "Mensaje | Diseño a medida",
      description: "Ordenamos lo que ofreces en una sola página, de arriba abajo, con un mensaje claro y un solo botón.",
    },
    {
      verb: "Programamos",
      tags: "Código propio | Móvil | Velocidad",
      description: "La desarrollamos con código propio: carga rápido, porque en una campaña cada segundo cuenta, y se ve bien en el móvil.",
    },
    {
      verb: "Conectamos",
      tags: "Anuncios | Formulario | WhatsApp",
      description: "La dejamos lista para recibir las visitas de tus anuncios y para que te escriban por formulario o WhatsApp.",
    },
  ],
};

// 01 · Qué es una landing page, y en qué se diferencia de una web. Siempre a la vista, sin desplegable.
export const whatIs = {
  title: "¿Qué es una landing page?",
  subtitle:
    "Una landing page es [[una sola página]], sin menú, que habla de [[una sola cosa]]: un servicio, una oferta o un lanzamiento. Quien llega desde un anuncio encuentra justo lo que buscaba y [[un botón]] para escribirte o reservar.",
  // La diferencia con una web, por escrito, debajo del texto anterior
  vsWeb:
    "[[Una web, en cambio,]] tiene varias páginas unidas por un menú y presenta todo tu negocio, con una página para cada servicio. Si tienes un solo servicio o una campaña concreta, te basta con una landing; con dos servicios o más, te recomendamos una web.",
};

// 02 · El proceso
// Los mismos pasos que la web (data/desarrollo-web-page.ts)
export const steps: ProcessStep[] = [
  {
    title: "Reunión inicial",
    description: "Nos escribes y nos reunimos: definimos qué cuenta tu landing y en qué orden, y su identidad visual, con referencias, colores que sí y colores que no.",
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
  { title: "Revisión final", description: "Le das el último vistazo a la landing terminada." },
  { title: "Publicación", description: "La publicamos con tu dominio, lista para tus anuncios, y te la entregamos a tu nombre." },
];

// 03 · Servicios que complementan tu landing (components/services/related-services.tsx)
export const related: RelatedData = {
  label: "Servicios que complementan tu landing",
  title: "Qué más puedes sumar a tu landing",
  viewing: "Landing pages",
  intro:
    "Estos son los [[servicios que puedes sumar a tu landing]]: algunos van antes o a la vez, como la marca; otros, cuando ya está publicada, como los anuncios o Tiqsi. Y cuando crezcas, tu landing puede convertirse en una web. Cada uno cubre una etapa: que te reconozcan, que te elijan, que te encuentren y que te reserven.",
  yours: "Tu landing",
  stage: 2,
  cards: [
    {
      stage: 1,
      href: "/servicios/branding",
      description: "Que quien llega te reconozca y se fíe a primera vista.",
      more: "Quien llega desde un anuncio decide en segundos. Con una marca clara, tu landing transmite confianza desde el primer vistazo.",
    },
    {
      stage: 3,
      href: "/servicios/publicidad",
      description: "Con tu landing publicada, le llevamos visitas desde Google e Instagram.",
      more: "Una landing sin visitas no convierte. Montamos tus anuncios, medimos cada contacto y te contamos cada mes qué trae cada euro.",
    },
    {
      stage: 2,
      href: "/servicios/desarrollo-web",
      chip: "Cuando crezcas",
      description: "Cuando tengas dos servicios o más, el siguiente paso.",
      more: "Tu landing puede convertirse en la portada de tu web: el diseño ya está hecho, y cada servicio suma su propia página para salir en Google.",
    },
    {
      stage: 4,
      href: receptionist.href,
      description: "Que quien llega pueda reservar al momento, sin esperar tu respuesta.",
      more: "Atiende dudas y agenda citas desde tu landing, también de noche y en fin de semana, cuando tú no estás.",
    },
  ],
};
