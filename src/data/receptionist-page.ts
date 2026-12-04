// Contenido de la página de Tiqsi, la recepcionista con IA (/productos/recepcionista-ia).
// Ficha del servicio (03/12): para negocios que viven de las citas (clínicas de estética, medicina
// estética, dentales). Atiende por chat 24 h, contesta y da cita en la agenda real con las reglas del
// negocio. Se presenta siempre como asistente virtual. Implantación + cuota mensual, permanencia mínima
// de 3 meses (sin piloto gratis ni ajustes gratis el primer mes en la web, 03/12). Plazo: 1 a 2 semanas desde el alta y la firma.
// Incluye agenda propia; la conexión con otras agendas (Google Calendar…) NO se promete.
// El panel interno de MAZZMKT (altas, conversaciones, gasto en IA) no sale en la web.
// Todo el texto vive aquí para poder ajustar plazos o añadir testimonios sin tocar la maqueta.

import { receptionist } from "@/data/products";
import type { ServiceOverviewData } from "@/components/services/service-overview";
import type { ProcessStep } from "@/components/services/process-timeline";
import type { RelatedData } from "@/components/services/related-services";

// Enlace de "Reservar llamada" (Calendly). Mientras esté vacío, el botón lleva a /contacto.
export const bookingUrl = "";

// Demo del chat: el caso de las 23:00 (se presenta como asistente virtual y confirma por email)
export const demo = {
  businessName: "Clínica Lúa · Estética",
  conversation: [
    { from: "user" as const, text: "Hola, ¿tenéis hueco para una limpieza facial el sábado?" },
    {
      from: "agent" as const,
      text: "¡Hola! Soy la asistente virtual de Clínica Lúa 😊 El sábado tengo libre a las 10:00, a las 11:30 o a las 13:00. ¿Cuál te va mejor?",
    },
    { from: "user" as const, text: "A las 11:30, perfecto" },
    {
      from: "agent" as const,
      text: "¡Reservada! ✅ Sábado a las 11:30, limpieza facial. Te acabo de enviar un email con el enlace a tu cita y la política de cancelación.",
    },
  ],
};

// Resumen (bajo el «¿Qué es Tiqsi?»): qué hace, para quién, qué incluye y el botón.
// Misma pieza que las páginas de servicio (components/services/service-overview.tsx).
// Sin precio: se da en la llamada.
export const overview: ServiceOverviewData = {
  statement: "Una recepcionista con IA en tu web, que contesta a tus clientes y les da cita en tu agenda, las 24 horas.",
  audience: "Para negocios que viven de las citas: clínicas de estética, de medicina estética y dentales.",
  note: "En marcha en 1 a 2 semanas · implantación y cuota mensual",
  itemsLabel: "Qué hace",
  includes: [
    "Burbuja de chat en tu web",
    "Agenda online incluida",
    "Alta guiada por chat",
    "Tu portal con la agenda",
    "Confirmaciones por email",
  ],
  // Lo esencial del portal, en texto (sin sección propia)
  extras:
    "Te das de alta hablando con un chat, en una tarde. Desde tu portal ves la agenda de cada profesional y pides cambios como «Núria no viene el jueves». Permanencia mínima de 3 meses.",
  items: [
    {
      verb: "Responde",
      tags: "Precios | Horarios | Tratamientos | Cuidados",
      short: "Precios, horarios, tratamientos y cuidados, a partir de tus documentos.",
      description:
        "Precios, servicios, horarios, dirección o cómo cancelar. También cómo es un tratamiento y sus cuidados, a partir de tus documentos: tu carta en PDF o la foto de un folleto.",
    },
    {
      verb: "Da cita",
      tags: "Huecos reales | Email | Cambios",
      short: "Solo en huecos reales, y confirma por email.",
      description:
        "Solo en huecos reales, con el horario de cada profesional, festivos y márgenes entre citas. Confirma por email y cambia o cancela con un código que llega al email de quien reservó.",
    },
    {
      verb: "Pasa al equipo",
      tags: "Salud | Hablar con una persona",
      short: "Preguntas de salud o quien quiera hablar con una persona.",
      description:
        "Las preguntas de salud, o cuando alguien quiere hablar con una persona, van a tu equipo. No da consejo médico ni promete resultados.",
    },
  ],
};

// 01 · Qué es Tiqsi
export const whatIs = {
  title: "¿Qué es Tiqsi?",
  subtitle:
    "Una [[recepcionista con inteligencia artificial (IA)]] para negocios que viven de las citas. Atiende por chat las 24 horas, contesta las dudas y [[da cita en tu agenda de verdad]], con las reglas de tu negocio.",
  note:
    "Va en tu web como una burbuja de chat: [[no hay que instalar nada]], basta con pegar una línea de código. Y se presenta siempre como asistente virtual: nunca se hace pasar por una persona.",
};

// 03 · El proceso: de la llamada a Tiqsi atendiendo
export const steps: ProcessStep[] = [
  { title: "Contacto", description: "Te enseñamos a Tiqsi funcionando y te damos la propuesta." },
  { title: "Tu acceso", description: "Te damos de alta en nuestro sistema y te enviamos el acceso a tu portal." },
  {
    title: "Alta de tu negocio",
    description: "Completas la información y las reglas de tu negocio, hablando con el chat o con formularios, como prefieras.",
  },
  { title: "Revisión", description: "Revisamos tu portal y ajustamos lo que haga falta." },
  { title: "En tu web", description: "Pegas una línea de código, aparece la burbuja de chat y la activamos." },
  { title: "Primer mes", description: "Tiqsi comienza a atender y se activa la cuota mensual." },
];

// Debajo de la línea de tiempo: condiciones del servicio
export const processNote =
  "[[Implantación y cuota mensual]], con una permanencia mínima de 3 meses.";

// 04 · Servicios que complementan a Tiqsi (components/services/related-services.tsx).
// Tiqsi es la etapa 4 del recorrido: «Que te reserven».
export const related: RelatedData = {
  label: "Servicios que complementan a Tiqsi",
  title: "Servicios que puedes sumar a Tiqsi",
  viewing: "Tiqsi",
  intro:
    "Tiqsi se encarga de que te reserven. Para que tenga a quién atender, puedes sumarle: [[branding]], para que hable con el tono de tu marca; [[desarrollo web]], si necesitas una web nueva con Tiqsi ya dentro; y [[publicidad]], para que lleguen más visitas a tu web.",
  yours: "Tiqsi",
  stage: 4,
  cards: [
    {
      stage: 1,
      href: "/servicios/branding",
      description: "Que Tiqsi hable con el tono de tu marca.",
      more: "Con tu marca definida, sabemos cómo habla tu negocio, y Tiqsi responde igual que lo harías tú.",
    },
    {
      stage: 3,
      href: "/servicios/publicidad",
      description: "Más visitas a tu web, y Tiqsi las atiende al momento.",
      more: "Los anuncios traen gente a tu web; Tiqsi les responde y les da cita, también fuera de horario.",
    },
    {
      stage: 2,
      href: "/servicios/desarrollo-web",
      description: "Una web pensada para reservar, con Tiqsi ya dentro.",
      more: "Si no tienes web o la tuya no te trae clientes, la hacemos nueva con Tiqsi integrada desde el primer día.",
    },
    {
      stage: 4,
      href: receptionist.href,
      description: "Contesta y da cita en tu agenda, las 24 horas.",
      more: "Va en tu web como una burbuja de chat, aprende tu negocio y se ocupa de que nadie se quede sin respuesta.",
    },
  ],
};

// Testimonios de clientes. La sección solo aparece cuando haya al menos uno.
export const testimonials: { quote: string; name: string; role: string }[] = [];
