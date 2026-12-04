export interface ServiceItem {
  title: string;
  subtitle: string;
  description: string;
}

export interface ServiceGroup {
  id: "disenamos" | "programamos" | "automatizamos";
  verb: string;
  title: string;
  intro: string;
  items: ServiceItem[];
}

export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  /** Título para Google y redes (sin « | MAZZMKT»): nombre + trabajo + sector */
  seoTitle?: string;
  /** Descripción para Google si la visible pasa de 160 caracteres */
  seoDescription?: string;
  about?: string;
  work?: string[];
  image: string;
  images?: string[];
  /** Texto alternativo de cada imagen de la galería, por nombre de archivo (qué se ve + proyecto) */
  imageAlts?: Record<string, string>;
  results: {
    metric: string;
    value: string;
  }[];
  services: string[];
  slug: string;
  featured: boolean;
  url?: string;
  urlDisabled?: boolean;
  /** Proyecto en marcha: sale en la web con «En proceso», sin página propia ni sitemap */
  comingSoon?: boolean;
}

export interface NavItem {
  title: string;
  href: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  image?: string;
}
