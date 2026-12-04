import { receptionist } from "@/data/products";

// Las páginas de servicio, en el orden del desplegable «Servicios» del menú.
// Se van publicando de una en una: mientras una no tiene página (`ready: false`),
// su enlace lleva al bloque de /servicios donde hoy se cuenta.
export type ServicePageLink = {
  title: string;
  href: string;
  /** Una línea para el panel del menú */
  summary: string;
  ready: boolean;
  /** Dónde enlazar mientras la página no existe */
  fallback: string;
  /** Producto anunciado sin página todavía: sale en el menú sin enlace y con «Próximamente» */
  soon?: boolean;
};

export const servicePages: ServicePageLink[] = [
  { title: "Desarrollo web", href: "/servicios/desarrollo-web", summary: "Webs a medida, con diseño y código propios.", ready: true, fallback: "/servicios#programamos" },
  { title: "Landing pages", href: "/servicios/landing-pages", summary: "Una página clara para cada campaña.", ready: true, fallback: "/servicios#programamos" },
  { title: "Branding", href: "/servicios/branding", summary: "Estrategia e identidad para tu marca.", ready: true, fallback: "/servicios#disenamos" },
  { title: "Publicidad", href: "/servicios/publicidad", summary: "Anuncios en Google e Instagram que traen clientes.", ready: true, fallback: "/servicios#automatizamos" },
  { title: "Programación a medida", href: "/servicios/desarrollo-a-medida", summary: "Herramientas y CRM a medida para tu negocio.", ready: true, fallback: "/servicios#programamos" },
  { title: "Automatización", href: "/servicios/automatizacion", summary: "Tus herramientas conectadas y las tareas repetidas, solas.", ready: true, fallback: "/servicios#automatizamos" },
];

// Desplegable «Productos». Sin página /productos mientras solo haya un producto publicado.
export const productPages: ServicePageLink[] = [
  // Tiqsi: la línea dice qué es (recepcionista con IA). La dirección sigue siendo /productos/recepcionista-ia
  { title: receptionist.name, href: receptionist.href, summary: `${receptionist.kind}: responde consultas y agenda las citas de tu negocio.`, ready: true, fallback: receptionist.href },
  // Arke (25/11): aún sin página ni producto público. Sin enlace, fuera del sitemap y del schema hasta que exista
  { title: "Arke", href: "/productos/arke", summary: "Automatización de la estrategia de marca para consultoras de branding.", ready: false, fallback: "", soon: true },
];

/** Props de TransitionLink para enlazar hoy: la página si ya existe, o su bloque en /servicios */
export const linkProps = (page: ServicePageLink) => {
  const [to, hash] = (page.ready ? page.href : page.fallback).split("#");
  return hash ? { to, hash } : { to };
};

export const getServicePage = (href: string) => servicePages.find((page) => page.href === href)!;
