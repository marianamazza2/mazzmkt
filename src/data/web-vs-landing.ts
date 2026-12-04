// Web frente a landing page: la misma comparación en /servicios/desarrollo-web y en
// /servicios/landing-pages. Cada página pone primero (y en blanco) su columna.
// Los precios salen de data/precios.ts.
import { formatPrecio, precios } from "@/data/precios";

export type WebOrLanding = "web" | "landing";

export const webVsLanding = {
  title: "¿Web o landing page?",
  columns: { web: "Web", landing: "Landing page" } as Record<WebOrLanding, string>,
  // La recomendación, antes de la comparación
  advice: {
    web: "¿Tienes dos servicios o más? Te recomendamos una web.",
    landing: "¿Uno solo, o una campaña concreta? Con una landing page te basta.",
  } as Record<WebOrLanding, string>,
  rows: [
    { label: "Páginas", web: "Varias, unidas por un menú", landing: "Una sola, de arriba abajo" },
    { label: "Objetivo", web: "Presentar todo tu negocio y que te conozcan", landing: "Una sola acción: que te escriban o reserven" },
    { label: "Cuándo", web: "Tu presencia de siempre: la que enlazas en Google, redes y tarjetas", landing: "Una campaña, un lanzamiento o un servicio concreto" },
    { label: "En Google", web: "Cada página puede salir en búsquedas distintas", landing: "Sale para una búsqueda concreta, a menudo con anuncios" },
    { label: "Desde", web: `${formatPrecio(precios.desarrolloWeb)} + IVA`, landing: `${formatPrecio(precios.landing)} + IVA` },
  ] as ({ label: string } & Record<WebOrLanding, string>)[],
};
