import { SectionHeading } from "@/components/sections/section-heading";
import { TransitionLink } from "@/components/transition/transition-link";
import { receptionist } from "@/data/products";
import { getServicePage, linkProps } from "@/data/service-pages";
import { trackEvent } from "@/lib/analytics";
import { Highlighted } from "@/components/ui/underline-mark";

// «Servicios que complementan…», al final de cada página de servicio.
// El recorrido del cliente en 4 etapas (que te reconozcan, te elijan, te encuentren y te reserven),
// con una tarjeta por etapa. La etapa del servicio que se está viendo lleva «Estás aquí»; su tarjeta
// (resaltada con borde blanco) es el servicio hermano, si lo hay, o el propio servicio.
// Cada tarjeta enseña todo su texto, es entera un enlace a su servicio (sin botón abajo, más limpia)
// y todas miden lo mismo.
// Debajo, una franja clara: «¿No sabes qué servicio necesitas?», con el botón del auditor.

export const STAGES = ["Que te reconozcan", "Que te elijan", "Que te encuentren", "Que te reserven"] as const;

export type RelatedCard = {
  /** Etapa del recorrido, de 1 a 4 */
  stage: 1 | 2 | 3 | 4;
  /** Dirección del servicio (data/service-pages.ts) o de Tiqsi, la recepcionista con IA */
  href: string;
  description: string;
  /** Segunda frase, en gris: el detalle */
  more: string;
  /** Etiqueta en la esquina de la tarjeta resaltada, por ejemplo «Junto a tu web» */
  chip?: string;
};

export type RelatedData = {
  /** Etiqueta de la sección: «Servicios que complementan tu web» */
  label: string;
  title: string;
  /** Lo que se está viendo, en la pastilla: «Web a medida» */
  viewing: string;
  /** Explicación; las [[frases]] van destacadas en blanco */
  intro: string;
  /** Lo que se le suma a cada tarjeta: «Tu web» → «+ Tu web» */
  yours: string;
  /** Etapa de este servicio, la de «Estás aquí». Sin etapa (programación a medida), no se resalta ninguna */
  stage?: 1 | 2 | 3 | 4;
  /** Las 4 tarjetas, una por etapa */
  cards: RelatedCard[];
};

const mono = "font-mono text-[11px] md:text-[12px] font-medium uppercase";

function cardInfo(href: string) {
  if (href === receptionist.href) return { title: receptionist.name, kind: receptionist.kind, link: { to: receptionist.href } };
  const page = getServicePage(href);
  return { title: page.title, kind: undefined, link: linkProps(page) };
}

function Card({ card, data, current }: { card: RelatedCard; data: RelatedData; current: string }) {
  const isSelf = card.href === current;
  const highlighted = card.stage === data.stage;
  const { title, kind, link } = cardInfo(card.href);
  const className = `group flex h-full cursor-pointer flex-col rounded-2xl border p-6 md:p-7 bg-[#141414] transition-colors duration-300 ${
    highlighted ? "border-light" : "border-light/10 hover:border-light/40"
  }`;

  const content = (
    <>
      <div className="flex min-h-7 items-center justify-between gap-3">
        <span className={`${mono} whitespace-nowrap text-light/60`} style={{ letterSpacing: "0.12em" }}>
          {isSelf ? data.yours : `+ ${data.yours}`}
        </span>
        {card.chip && (
          <span className={`${mono} whitespace-nowrap rounded-full border border-light px-2.5 py-1 text-[10px] md:text-[11px] text-light`} style={{ letterSpacing: "0.1em" }}>
            {card.chip}
          </span>
        )}
      </div>
      <h3 className="normal-case mt-3 text-[20px] md:text-[24px] font-bold leading-[1.1] tracking-[-0.025em] text-light">{title}</h3>
      {/* Un nombre propio (Tiqsi) lleva debajo qué es */}
      {kind && (
        <p className={`${mono} mt-2 text-light`} style={{ letterSpacing: "0.12em" }}>
          {kind}
        </p>
      )}
      <p className="mt-3 text-body text-light/85">{card.description}</p>
      <p className="mt-3 text-body text-[#a1a1a1]">{card.more}</p>

    </>
  );

  // Toda la tarjeta es el enlace: a su página o, si es este mismo servicio, a lo que incluye
  return isSelf ? (
    <a href="#incluye" className={className}>
      {content}
    </a>
  ) : (
    <TransitionLink {...link} className={className}>
      {content}
    </TransitionLink>
  );
}

export function RelatedServices({ number, data, current, location }: { number: string; data: RelatedData; current: string; location: string }) {
  const cards = [...data.cards].sort((a, b) => a.stage - b.stage);

  return (
    <section id="relacionados" className="scroll-mt-20 border-t border-light/13 py-10 md:py-16">
      {/* Cabecera: el titular a la izquierda; a la derecha, qué estás viendo y la explicación */}
      <div className="grid gap-6 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16 mb-10 md:mb-14">
        <SectionHeading number={number} label={data.label} title={data.title} className="" />
        <div>
          <p className={`${mono} flex flex-wrap items-center gap-3 text-light/60`} style={{ letterSpacing: "0.12em" }}>
            Estás viendo
            <span className="rounded-full bg-light px-3 py-1 text-dark">{data.viewing}</span>
          </p>
          <p className="mt-4 text-body text-[#a1a1a1]">
            <Highlighted text={data.intro} />
          </p>
        </div>
      </div>

      {/* El recorrido: una columna por etapa, con su punto, su línea y su tarjeta */}
      {/* En móvil, las tarjetas son un carrusel que se desliza (la siguiente asoma por el borde);
          en ordenador, cuatro columnas */}
      <ol className="hide-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0">
        {cards.map((card) => {
          const here = card.stage === data.stage;
          return (
            <li key={card.stage} className="flex w-[82%] shrink-0 snap-start flex-col sm:w-[60%] md:w-auto">
              <div className="flex items-center">
                <span
                  className={`block h-[11px] w-[11px] shrink-0 rounded-full bg-light ${here ? "ring-4 ring-light/25" : ""}`}
                  aria-hidden
                />
                <span className="h-px flex-1 bg-light/20" aria-hidden />
              </div>
              <p className={`${mono} mt-4 text-light/70`} style={{ letterSpacing: "0.12em" }}>
                {String(card.stage).padStart(2, "0")} · {STAGES[card.stage - 1]}
              </p>
              {/* Hueco fijo para la pastilla, para que todas las tarjetas empiecen a la misma altura */}
              <div className="mt-3 mb-5 md:mb-6 min-h-0 md:min-h-7">
                {here && (
                  <span className={`${mono} inline-block rounded-full bg-light px-3 py-1 text-[10px] md:text-[11px] text-dark`} style={{ letterSpacing: "0.1em" }}>
                    {data.yours} · Estás aquí
                  </span>
                )}
              </div>
              <div className="flex-1">
                <Card card={card} data={data} current={current} />
              </div>
            </li>
          );
        })}
      </ol>

      {/* ¿No sabes qué servicio necesitas? */}
      <div className="mt-14 md:mt-16 flex flex-col gap-6 rounded-2xl bg-light p-7 md:flex-row md:items-center md:justify-between md:p-10">
        <div>
          <p className="normal-case text-[20px] md:text-[24px] font-bold leading-[1.1] tracking-[-0.025em] text-dark">¿No sabes qué servicio necesitas?</p>
          <p className="mt-2 text-body text-dark/70">
            Puedes <strong className="font-semibold text-dark">comenzar con tu web</strong>. Si ya tienes una, <strong className="font-semibold text-dark">analízala gratis</strong> y en <strong className="font-semibold text-dark">1 minuto</strong> tendrás un <strong className="font-semibold text-dark">diagnóstico</strong> con lo que necesitas mejorar.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
          <TransitionLink
            to="/auditor"
            onClick={() => trackEvent("cta_click", { location, label: "auditor" })}
            className="inline-flex items-center justify-center rounded-full bg-dark px-6 py-4 text-[15px] font-semibold text-light transition-opacity hover:opacity-85"
          >
            Analizar mi web gratis
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
