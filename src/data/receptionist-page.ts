// Content of the page for Tiqsi, the AI receptionist (/productos/recepcionista-ia).
// For beauty centres and other businesses that run on appointments. Answers by chat 24 h and books
// in the real calendar following the business's rules. Always presented as a virtual assistant.
// Terms: setup fee + monthly fee, no minimum commitment, 30 days' notice to cancel (Mariana, 30/12/2026).
// No free trial and no free first-month adjustments mentioned on the web. Live in 1 to 2 weeks from sign-up and signature.
// Own calendar included, mirrored to Google Calendar (live in the product since 23/12/2026).
// MAZZMKT's internal panel (sign-ups, conversations, AI spend) is not shown on the web.
// All the copy lives here, so timings or testimonials can change without touching the layout.

import { receptionist } from "@/data/products";
import type { TiqsiSummaryData } from "@/components/product/tiqsi-summary";
import type { TiqsiFeature } from "@/components/product/tiqsi-features";
import type { ProcessStep } from "@/components/services/process-timeline";
import type { RelatedData } from "@/components/services/related-services";

// Product close-ups, with screens taken from the video (components/product/tiqsi-features.tsx)
export const features: TiqsiFeature[] = [
  {
    image: "/images/tiqsi/chat.webp",
    alt: "Chat de Tiqsi en la web de un negocio, con una cita ya reservada",
    title: "Contesta y da cita",
    text: "Un chat en tu web que responde precios, horarios, tratamientos y cuidados a partir de tus documentos. Solo ofrece huecos libres de tu agenda y confirma por email.",
  },
  {
    image: "/images/tiqsi/agenda.webp",
    alt: "Agenda del día en el portal de Tiqsi, con una columna por profesional",
    title: "Tu agenda, siempre al día",
    text: "Las citas entran solas, con un color por profesional. ¿Mover una? La arrastras y tu clienta recibe un email con el cambio.",
  },
  {
    image: "/images/tiqsi/asistente.webp",
    alt: "El Asistente de Tiqsi enseña un cambio de precio antes de guardarlo",
    title: "¿Cambia algo? Díselo",
    text: "«El peeling pasa a costar 130 €». Se lo escribes como a una compañera, te lo enseña y no guarda nada hasta que dices que sí.",
  },
  {
    image: "/images/tiqsi/google-calendar.webp",
    alt: "La misma cita en la agenda de Tiqsi y en Google Calendar",
    title: "A la par con Google Calendar",
    text: "Conectas tu cuenta y cada cita se copia sola en tu calendario. Si la mueves en uno, cambia en el otro.",
  },
];

export const featuresNote = "Pantallas reales de Tiqsi. El negocio, sus clientas y las conversaciones son inventados.";

// Summary: only what the video and the close-ups do not say (components/product/tiqsi-summary.tsx).
// No price: it is given on the call.
export const summary: TiqsiSummaryData = {
  blocks: [
    { label: "Para quién es", text: "Para centros de estética y otros negocios que viven de las citas." },
    {
      label: "Cuándo pasa a tu equipo",
      text: "Con las preguntas de salud, o cuando alguien quiere hablar con una persona. Tiqsi no da consejo médico ni promete resultados.",
    },
  ],
  includesLabel: "Incluye",
  includes: [
    "Burbuja de chat en tu web",
    "Agenda online",
    "Conexión con Google Calendar",
    "Alta guiada por chat",
    "Tu portal con la agenda",
    "Confirmaciones por email",
  ],
  note: "En marcha en 1 a 2 semanas · Implementación y cuota mensual · Sin permanencia mínima",
};

// 01 · What Tiqsi is
export const whatIs = {
  title: "¿Qué es Tiqsi?",
  subtitle:
    "Una [[recepcionista con inteligencia artificial (IA)]] para negocios que viven de las citas. Atiende por chat las 24 horas, contesta las dudas y [[da cita en tu agenda de verdad]], con las reglas de tu negocio.",
  note:
    "Va en tu web como una burbuja de chat: [[no hay que instalar nada]], basta con pegar una línea de código. Y se presenta siempre como asistente virtual: nunca se hace pasar por una persona.",
};

// 03 · The process: from the call to Tiqsi answering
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

// Below the timeline: terms of the service
export const processNote =
  "[[Implementación y cuota mensual, sin permanencia mínima.]] Si quieres darte de baja, solo tienes que avisarnos con 30 días de antelación.";

// 04 · Services that complement Tiqsi (components/services/related-services.tsx).
// Tiqsi is stage 4 of the journey: «Que te reserven».
export const related: RelatedData = {
  label: "Servicios que complementan a Tiqsi",
  title: "Servicios que puedes sumar a Tiqsi",
  viewing: "Tiqsi",
  intro:
    "Tiqsi se encarga de que te reserven. Para que tenga a quién atender, puedes sumarle: [[branding]], para que hable con el tono de tu marca; [[diseño web]], si necesitas una web nueva con Tiqsi ya dentro; y [[publicidad]], para que lleguen más visitas a tu web.",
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
      href: "/servicios/diseno-web",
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

// Client testimonials. The section only shows once there is at least one.
export const testimonials: { quote: string; name: string; role: string }[] = [];
