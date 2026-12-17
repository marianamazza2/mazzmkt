// Contenido de la página /servicios/automatizacion (decidida por Mariana el 25/11).
// Recoge lo que salió de programación a medida: integraciones y tareas automáticas, y la IA aplicada a procesos.
// Sin precio por ahora: no está en la nota «Oferta». Se explica que hay una propuesta económica tras ver el proceso.
// Las siglas se explican en la misma frase (IA).
// En los subtítulos, [[corchetes dobles]] marcan las frases que se subrayan solas.
import { receptionist } from "@/data/products";
import type { ServiceOverviewData } from "@/components/services/service-overview";
import type { ProcessStep } from "@/components/services/process-timeline";
import type { RelatedData } from "@/components/services/related-services";

export const seo = {
  title: "Automatización de procesos para empresas | MAZZMKT",
  description:
    "Conectamos tus herramientas y automatizamos lo que hoy haces a mano: copiar datos, avisos o informes. Menos errores y más tiempo para tu negocio.",
};

export const hero = {
  title: "Automatización de procesos",
  subtitle:
    "Que tus herramientas [[hablen entre sí]] y lo que hoy haces a mano [[suceda solo]]: menos copiar y pegar, y más [[tiempo para tu negocio]].",
};

// Resumen (bajo el «¿Qué se puede automatizar?»): qué hacemos, para quién, qué incluye y el botón.
// Misma pieza en todas las páginas de servicio (components/services/service-overview.tsx).
export const overview: ServiceOverviewData = {
  statement: "Conectamos tus herramientas y automatizamos lo que hoy se hace a mano, para que tu equipo dedique el tiempo a lo que importa.",
  audience:
    "Para negocios que pasan horas copiando datos de un sitio a otro, mandando los mismos avisos o montando informes a mano.",
  note: "Auditoría previa · propuesta económica por escrito",
  includes: [
    "Auditoría de tus procesos",
    "Propuesta económica por escrito",
    "Conexión con lo que ya usas",
    "Pruebas antes de encender",
    "Puesta en marcha",
    "Te enseñamos cómo funciona",
  ],
  extras: "Cada automatización es distinta: te damos la propuesta económica cuando hemos visto cómo trabajas.",
  // Las tres cosas que automatizamos
  items: [
    {
      verb: "Integraciones",
      tags: "Excel | Web | Agenda | Email",
      description: "Hacemos que tus herramientas hablen entre sí. Por ejemplo, que tu web se actualice sola desde el Excel donde ya llevas tus datos.",
    },
    {
      verb: "Tareas automáticas",
      tags: "Avisos | WhatsApp | Altas | Informes",
      description: "Lo que se repite cada semana, que suceda solo: mandar avisos y recordatorios, las respuestas automáticas de WhatsApp Business, dar de alta a un cliente o preparar el informe del viernes.",
    },
    {
      verb: "IA en tus procesos",
      tags: "Facturas | Emails | Documentos",
      description: "Usamos inteligencia artificial (IA) para lo que antes tenía que leer una persona: sacar los datos de una factura, ordenar los emails o resumir un documento.",
    },
  ],
};

// 01 · Qué se puede automatizar, por qué y cómo comenzamos
export const whatIs = {
  title: "¿Qué se puede automatizar?",
  subtitle:
    "Casi todo lo que haces igual cada vez. Si te suenan frases como «paso los pedidos del email al Excel», «mando el mismo recordatorio a cada cliente» o «los viernes monto el informe a mano», se puede [[automatizar]].",
};

// 02 · El proceso: como en programación a medida, comienza por una auditoría de los procesos
// para entender cómo se trabaja y proponer qué se puede automatizar y cómo.
export const steps: ProcessStep[] = [
  { title: "Contacto", description: "Nos cuentas qué tareas te quitan tiempo." },
  {
    title: "Auditoría de procesos",
    description: "En una o dos reuniones, presenciales u online, vemos paso a paso cómo trabaja tu equipo y con qué herramientas.",
  },
  { title: "Qué automatizar", description: "Detectamos las tareas repetitivas que más tiempo cuestan y cuáles se pueden automatizar." },
  { title: "Propuesta", description: "Te proponemos qué automatizar, cómo y en qué orden, con la propuesta económica cerrada." },
  { title: "Montaje y pruebas", description: "Conectamos tus herramientas y lo probamos contigo antes de encenderlo." },
  { title: "Puesta en marcha", description: "Lo dejamos funcionando y te enseñamos cómo va." },
];

// 03 · Servicios que complementan tu automatización (components/services/related-services.tsx).
// La automatización no es una etapa del recorrido: sin «Estás aquí» ni tarjeta resaltada.
export const related: RelatedData = {
  label: "Servicios que complementan tu automatización",
  title: "Qué más puedes sumar a tu automatización",
  viewing: "Automatización",
  intro:
    "La automatización te devuelve tiempo. Estos son los [[servicios que puedes sumar]] para convertirlo en clientes: tu marca, una web conectada a tus datos, anuncios que traigan contactos y Tiqsi para atenderlos. Cada uno cubre una etapa: que te reconozcan, que te elijan, que te encuentren y que te reserven.",
  yours: "Tu automatización",
  cards: [
    {
      stage: 1,
      href: "/servicios/branding",
      description: "Que lo que se envía solo lleve tu imagen y tu tono.",
      more: "Los emails y avisos automáticos también hablan por ti. Con tu marca definida, suenan a ti y no a una máquina.",
    },
    {
      stage: 3,
      href: "/servicios/publicidad",
      description: "Más contactos, y cada uno guardado solo donde toca.",
      more: "Los anuncios traen contactos y la automatización los pasa a tu lista de clientes sin copiar nada.",
    },
    {
      stage: 2,
      href: "/servicios/diseno-web",
      description: "Una web que se actualiza sola desde tus datos.",
      more: "Si tu web enseña productos, horarios o disponibilidad, la conectamos con donde ya los llevas para que esté siempre al día.",
    },
    {
      stage: 4,
      href: receptionist.href,
      description: "Que atienda y agende sola, también fuera de horario.",
      more: "Tiqsi responde dudas y reserva citas desde tu web a cualquier hora, con su propia agenda.",
    },
  ],
};
