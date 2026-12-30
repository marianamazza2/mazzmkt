// Tiqsi product video: files, posters and the data for Google.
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
    src: "/videos/tiqsi-vertical-web.mp4",
    poster: "/images/tiqsi/tiqsi-vertical-portada.webp",
    /** The whole video as a silent animated image, for phones that block autoplay (made with ffmpeg and img2webp) */
    preview: "/images/tiqsi/tiqsi-vertical-preview.webp",
  },
  /** Length in seconds */
  duration: 110,
};
