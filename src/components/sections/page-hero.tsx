import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useRouterState } from "@tanstack/react-router";
import { TransitionLink } from "@/components/transition/transition-link";
import { Molinillo } from "@/components/brand/molinillo";
import { HeroGlow } from "@/components/sections/hero-glow";
import { Marks } from "@/components/ui/underline-mark";

type Crumb = { label: string; to?: string };

type PageHeroProps = {
  crumbs: Crumb[];
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  /** "cta" para títulos dinámicos largos (fichas de proyecto y servicio) */
  size?: "display" | "cta";
  compact?: boolean;
  glow?: boolean;
  /** Línea en mono bajo el subtítulo, solo en móvil: alcance y plazo («Hasta 5 páginas · 4 a 6 semanas») */
  meta?: string;
  /** En móvil, botones apilados: el principal a todo el ancho y el secundario como enlace debajo */
  stackActions?: boolean;
  /** Nombre de esta página en las migas para Google, si no es la última miga (p. ej. el nombre del proyecto) */
  pageName?: string;
};

const SITE_URL = "https://www.mazzmkt.com";

// Las mismas migas que se ven, como BreadcrumbList para Google: Inicio, las migas con enlace y esta página
function breadcrumbSchema(crumbs: Crumb[], pathname: string, pageName?: string) {
  const items = [
    { name: "Inicio", url: `${SITE_URL}/` },
    ...crumbs.slice(0, -1).filter((c) => c.to).map((c) => ({ name: c.label, url: `${SITE_URL}${c.to}` })),
    { name: pageName ?? crumbs[crumbs.length - 1].label, url: `${SITE_URL}${pathname.replace(/\/$/, "")}` },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  };
}

// Hero tipográfico común a todas las páginas interiores: ruta en mono, titular y subtítulo
export function PageHero({ crumbs, title, subtitle, actions, size = "display", compact = false, glow = true, meta, stackActions = false, pageName }: PageHeroProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <section className={`bg-dark relative overflow-hidden ${compact ? "pt-24 pb-6 md:pt-32 md:pb-10" : "pt-28 pb-10 md:pt-40 md:pb-20"}`}>
      {crumbs.length > 0 && (
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(breadcrumbSchema(crumbs, pathname, pageName))}</script>
        </Helmet>
      )}
      {/* La firma de luz de la home, más tenue */}
      {glow && <HeroGlow intensity={0.5} />}
      <div className="container mx-auto px-5 md:px-6 relative">
        {/* Entrada en CSS (clase enter): el titular se ve en cuanto llega el HTML, sin esperar al JavaScript */}
        <div className="enter max-w-5xl">
          {/* Migas: navegación, no titular; el h1 es siempre el titular grande */}
          <nav
            aria-label="Migas de pan"
            style={{ "--enter-x": "-20px", "--enter-y": "0px", "--enter-delay": "0.2s" } as React.CSSProperties}
            className="enter font-mono text-[11px] md:text-[13px] font-medium uppercase tracking-[0.13em] text-light/60 mb-4 md:mb-6 flex flex-wrap items-center gap-3"
          >
            <Molinillo className="h-[0.95em] w-[0.95em] opacity-50" alasClassName="molinillo-intro" />
            <span>MAZZMKT</span>
            {crumbs.map((crumb) => (
              <span key={crumb.label} className="contents">
                <span className="opacity-30">/</span>
                {crumb.to ? (
                  <TransitionLink to={crumb.to} className="text-light/60 hover:text-light transition-colors">
                    {crumb.label}
                  </TransitionLink>
                ) : (
                  <span>{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          <h1
            className="normal-case font-bold text-light"
            style={{
              fontSize: size === "cta" ? "var(--font-cta)" : "var(--font-display)",
              fontFamily: "var(--font-heading)",
              lineHeight: size === "cta" ? "var(--lh-cta)" : "var(--lh-display)",
              letterSpacing: "-0.045em",
            }}
          >
            {title}
          </h1>

          {subtitle && (
            // Si el subtítulo es un texto con [[frases]], esas frases se subrayan solas al cargar
            <motion.p
              initial="hidden"
              animate="shown"
              // Las variantes solo reparten "shown" a los subrayados; la entrada la hace la clase enter
              variants={{ hidden: {}, shown: {} }}
              style={{ "--enter-y": "20px", "--enter-delay": "0.35s" } as React.CSSProperties}
              className="enter text-body mt-5 md:mt-8 max-w-2xl lg:max-w-[60rem] text-light/67"
            >
              {typeof subtitle === "string" && subtitle.includes("[[") ? <Marks text={subtitle} /> : subtitle}
            </motion.p>
          )}

          {meta && (
            <p
              style={{ "--enter-y": "20px", "--enter-delay": "0.4s", letterSpacing: "0.08em" } as React.CSSProperties}
              className="enter md:hidden mt-4 font-mono text-[11px] font-medium uppercase text-light"
            >
              {meta}
            </p>
          )}

          {actions && (
            <div
              style={{ "--enter-y": "20px", "--enter-delay": "0.5s" } as React.CSSProperties}
              className={`enter flex ${stackActions ? "flex-col items-stretch gap-2 md:flex-row md:flex-wrap" : "flex-wrap gap-[10px]"} md:gap-3 ${compact ? "mt-4 md:mt-5" : "mt-7 md:mt-10"}`}
            >
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
