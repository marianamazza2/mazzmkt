// Contenido de la página /servicios/desarrollo-a-medida (en el menú, «Programación a medida»).
// Sin precio en la web (decisión del 15/05): se explica el diagnóstico, que se descuenta si contrata
// (nota «Oferta», 21/11). El importe del diagnóstico sale de data/precios.ts.
// Las siglas se explican en la misma frase (CRM).
// En los subtítulos, [[corchetes dobles]] marcan las frases que se subrayan solas.
import { formatPrecio, precios } from "@/data/precios";
import { receptionist } from "@/data/products";
import type { ServiceOverviewData } from "@/components/services/service-overview";
import type { ProcessStep } from "@/components/services/process-timeline";
import type { RelatedData } from "@/components/services/related-services";

const diagnostico = formatPrecio(precios.diagnosticoAMedida);

export const seo = {
  title: "Aplicaciones web y programación a medida | MAZZMKT",
  description:
    "Si tu negocio funciona con Excel y a mano, programamos la herramienta: área de clientes, buscador, gestión de clientes o de pedidos. A medida.",
};

export const hero = {
  // «a medida» siempre junto: que la «a» no quede sola al final de la línea
  title: "Aplicaciones web a\u00a0medida",
  subtitle:
    "Si tu negocio funciona con [[Excel]] y a mano, programamos [[la herramienta que te falta]], hecha a la medida de [[cómo trabajas]].",
};

// Resumen (bajo el «¿Qué problemas resuelve?»): qué hacemos, para quién, qué incluye y el botón.
// Misma pieza en todas las páginas de servicio (components/services/service-overview.tsx).
export const overview: ServiceOverviewData = {
  statement: "Programamos la herramienta que tu negocio necesita, a partir de cómo trabajas hoy.",
  audience:
    "Para pymes con un proceso que se hace a mano o una herramienta que se les ha quedado corta: inmobiliarias, distribuidoras, servicios técnicos…",
  note: "Auditoría previa · entregas cada mes o mes y medio",
  includes: [
    "Auditoría de tu sistema o procesos",
    "Entregas por fases",
    "Propuesta económica cerrada",
    "Diseño y código propios",
    "Pensada para el móvil",
    "Conectada con lo que ya usas",
  ],
  extras: `La auditoría inicial cuesta ${diagnostico} + IVA y se descuenta si después nos encargas el sistema.`,
  // Las tres cosas que programamos. Las integraciones y automatizaciones van en su propia página (Automatización)
  items: [
    {
      verb: "Web apps",
      tags: "Áreas de clientes | Buscadores | Portales",
      description: "Programas que se usan desde el navegador, sin instalar nada: un área para tus clientes, un buscador de tus productos o un portal para tu equipo.",
    },
    {
      verb: "Sistemas a medida",
      tags: "Base de datos | Avisos | Paneles | Objetivos",
      description: "Todo tu negocio conectado en un solo sistema, no en archivos y Excels sueltos: avisos de lo importante del día, paneles diarios y el control de los objetivos del equipo.",
    },
    {
      verb: "Gestión interna",
      tags: "Pedidos | Stock | Partes de trabajo",
      description: "La herramienta donde tu equipo lleva el día a día: pedidos, almacén, partes de trabajo o reservas, en un solo sitio y desde el móvil.",
    },
  ],
};

// 01 · Qué problemas resuelve, por qué a medida y cuánto cuesta.
// El caso de Grup Casas se quitó el 25/11, de momento (vuelve con la fase 4, como caso con cifra).
export const whatIs = {
  title: "¿Qué problemas resuelve?",
  subtitle:
    "Si alguna de estas frases te suena, hay algo que se puede [[programar]]: «lo apuntamos todo en un Excel», «cada técnico rellena los partes en papel» o «el programa que usamos no hace lo que necesitamos».",
};

// 02 · El proceso: auditoría, puntos de dolor y entregas por fases (cada mes o mes y medio),
// para que el cliente use el sistema desde el principio y no espere un año a tenerlo entero.
export const steps: ProcessStep[] = [
  { title: "Contacto", description: "Nos cuentas qué necesitas y qué te quita tiempo." },
  {
    title: "Auditoría",
    description: "En una o dos reuniones, presenciales u online, auditamos tu sistema actual o el día a día de tu equipo.",
  },
  { title: "Puntos de dolor", description: "Lo analizamos y detectamos los problemas que más le cuestan a tu equipo." },
  { title: "Propuesta por fases", description: "Definimos el sistema y lo dividimos en fases, comenzando por lo que más duele." },
  {
    title: "Entregas cada mes",
    description: "Cada mes o mes y medio, una entrega. La pruebas y, con tu OK, la ponemos en marcha.",
  },
  { title: "Sistema completo", description: "Fase a fase, hasta tenerlo al 100 %. Sin esperar un año para usarlo." },
];

// 03 · Servicios que complementan tu sistema (components/services/related-services.tsx).
// La programación a medida no es una etapa del recorrido: sin «Estás aquí» ni tarjeta resaltada.
export const related: RelatedData = {
  label: "Servicios que complementan tu sistema",
  title: "Qué más puedes sumar a tu sistema",
  viewing: "Programación a medida",
  intro:
    "Tu sistema ordena lo de dentro. Estos son los [[servicios que puedes sumar]] para cuidar lo de fuera: tu marca, una web donde viva tu sistema, anuncios que traigan clientes y Tiqsi para atenderlos. Cada uno cubre una etapa: que te reconozcan, que te elijan, que te encuentren y que te reserven.",
  yours: "Tu sistema",
  cards: [
    {
      stage: 1,
      href: "/servicios/branding",
      description: "Que tu sistema tenga tu imagen, igual que tu web.",
      more: "Si tu marca necesita un repaso, lo hacemos antes, y el sistema sale con tus colores y tu tono.",
    },
    {
      stage: 3,
      href: "/servicios/publicidad",
      description: "Más clientes llegando a tu sistema desde Google e Instagram.",
      more: "Si tu sistema lo usan tus clientes, como un buscador de productos, los anuncios les llevan a él y medimos cuántos llegan.",
    },
    {
      stage: 2,
      href: "/servicios/desarrollo-web",
      description: "La web donde vive tu sistema, preparada para Google.",
      more: "Muchos sistemas viven dentro de una web, como un buscador de productos o un área de clientes. Diseñamos los dos juntos.",
    },
    {
      stage: 4,
      href: receptionist.href,
      description: "Que tus clientes resuelvan dudas y reserven, a cualquier hora.",
      more: "Si trabajas con citas, Tiqsi responde y agenda desde tu web, también fuera de horario.",
    },
  ],
};
