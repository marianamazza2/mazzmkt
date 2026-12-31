// Tiqsi product video: files, posters and the data for Google.
// Browsers keep /videos for a day (vercel.json): a new cut needs a new file name, and the old name
// a rewrite to the new one, because pages already open still ask for it.
export const tiqsiVideo = {
  title: "Tiqsi, recepcionista con IA: cómo funciona",
  description:
    "Cómo se prepara Tiqsi, cómo atiende con el negocio cerrado, cómo da cita en la agenda y cómo se sincroniza con Google Calendar.",
  /** Small print under the video */
  disclaimer: "Clínica Miravela y sus clientas son inventadas. Las conversaciones son de ejemplo.",
  isoDuration: "PT1M50S",
  uploadDate: "2026-12-30",
  desktop: { src: "/videos/tiqsi-web.mp4", poster: "/images/tiqsi/tiqsi-portada.webp" },
  mobile: {
    src: "/videos/tiqsi-vertical-720.mp4",
    poster: "/images/tiqsi/tiqsi-vertical-portada.webp",
  },
};
