import { ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/transition/transition-link";
import { webVsLanding, type WebOrLanding } from "@/data/web-vs-landing";
import { getServicePage, linkProps } from "@/data/service-pages";

// Comparación web / landing page de las páginas de servicio: la recomendación en grande
// y una tabla en filas separadas por líneas. `first` es la columna de la página en la que está
// (va primero y en blanco); el botón lleva a la página de la otra.
const mono = { letterSpacing: "0.08em" };

const otherPage: Record<WebOrLanding, { href: string; label: string }> = {
  web: { href: "/servicios/landing-pages", label: "VER LANDING PAGES" },
  landing: { href: "/servicios/desarrollo-web", label: "VER DESARROLLO WEB" },
};

export function WebVsLanding({ first }: { first: WebOrLanding }) {
  const order: WebOrLanding[] = first === "web" ? ["web", "landing"] : ["landing", "web"];
  const other = otherPage[first];

  return (
    <div className="mt-12 md:mt-20">
      <p className="font-mono text-[11px] md:text-[13px] font-medium uppercase text-light/60 mb-4 md:mb-6" style={{ letterSpacing: "0.13em" }}>
        {webVsLanding.title}
      </p>
      {/* La recomendación, en grande, antes de la comparación */}
      <div className="mb-8 md:mb-12 max-w-4xl font-heading text-[24px] md:text-[36px] font-bold leading-[1.1] tracking-[-0.035em]">
        <p className="text-light">{webVsLanding.advice[order[0]]}</p>
        <p className="text-light/50">{webVsLanding.advice[order[1]]}</p>
      </div>
      <div className="border-b border-light/13">
        <div className="hidden md:grid grid-cols-[10rem_1fr_1fr] gap-6 pb-4">
          <span />
          {order.map((key, i) => (
            <span
              key={key}
              className={`font-heading text-[20px] md:text-[24px] font-bold leading-[1.1] tracking-[-0.025em] ${i === 0 ? "text-light" : "text-light/50"}`}
            >
              {webVsLanding.columns[key]}
            </span>
          ))}
        </div>
        {webVsLanding.rows.map((row) => (
          <div key={row.label} className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-light/13 py-4 md:py-5 md:grid-cols-[10rem_1fr_1fr] md:gap-6">
            <span className="col-span-2 md:col-span-1 font-mono text-[12px] md:text-[13px] uppercase text-light/60" style={mono}>
              {row.label}
            </span>
            {order.map((key, i) => (
              <span key={key} className={`text-body ${i === 0 ? "text-light" : "text-[#a1a1a1]"}`}>
                <span className="md:hidden block font-mono text-[11px] uppercase text-light/40 mb-1" style={mono}>
                  {webVsLanding.columns[key]}
                </span>
                {row[key]}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-8 md:mt-10">
        <TransitionLink
          {...linkProps(getServicePage(other.href))}
          className="inline-flex items-center justify-center gap-3 rounded-[40px] border border-light/30 px-6 md:px-8 py-[15px] font-mono text-[13px] font-semibold uppercase text-light transition-colors hover:border-light"
          style={{ letterSpacing: "0.09em" }}
        >
          {other.label}
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </TransitionLink>
      </div>
    </div>
  );
}
