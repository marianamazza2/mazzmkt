import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { TransitionLink } from "@/components/transition/transition-link";
import { receptionist } from "@/data/products";
import { getServicePage, linkProps } from "@/data/service-pages";
import { trackEvent } from "@/lib/analytics";
import { Highlighted } from "@/components/ui/underline-mark";
import { firstMark } from "@/lib/first-mark";

// «Servicios que complementan…», at the end of every service page.
// The customer journey in 4 stages, one card per stage. The stage being viewed is marked «Estás aquí»
// (the only signal: all four cards look the same, with no highlighted border).
// Each card shows all its text, is a link as a whole (no button) and has the same height.
// Below, a dark card with a thin border that invites visitors to the free audit (/auditor).

export const STAGES = ["Que te reconozcan", "Que te elijan", "Que te encuentren", "Que te reserven"] as const;

export type RelatedCard = {
  /** Journey stage, 1 to 4 */
  stage: 1 | 2 | 3 | 4;
  /** Path of the service (data/service-pages.ts) or of Tiqsi, the AI receptionist */
  href: string;
  description: string;
  /** Second sentence, in grey: the detail */
  more: string;
  /** Card tag, e.g. «Junto a tu web». No longer shown (all four cards look the same) */
  chip?: string;
};

export type RelatedData = {
  /** Section label: «Servicios que complementan tu web» */
  label: string;
  title: string;
  /** What is being viewed: «Web a medida». No longer shown («Estás aquí» is enough) */
  viewing: string;
  /** Explanation; [[phrases]] are highlighted in white */
  intro: string;
  /** What gets added to each card: «Tu web» → «+ Tu web» */
  yours: string;
  /** Stage of this service, marked «Estás aquí». With no stage (custom development), none is marked */
  stage?: 1 | 2 | 3 | 4;
  /** The 4 cards, one per stage */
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
  const { title, kind, link } = cardInfo(card.href);
  const className = `group flex h-full cursor-pointer flex-col rounded-2xl border p-6 md:p-7 bg-[#141414] border-light/10 transition-colors duration-300 hover:border-light/40`;

  const content = (
    <>
      <span className={`${mono} whitespace-nowrap text-light/60`} style={{ letterSpacing: "0.12em" }}>
        {isSelf ? data.yours : `+ ${data.yours}`}
      </span>
      <h3 className="normal-case mt-3 text-[20px] md:text-[24px] font-bold leading-[1.1] tracking-[-0.025em] text-light">{title}</h3>
      {/* A product name (Tiqsi) shows what it is underneath */}
      {kind && (
        <p className={`${mono} mt-2 text-light`} style={{ letterSpacing: "0.12em" }}>
          {kind}
        </p>
      )}
      <p className="mt-3 text-body text-light/85">{card.description}</p>
      <p className="mt-3 text-body text-[#a1a1a1]">{card.more}</p>

    </>
  );

  // The whole card is the link: to its page or, for this same service, to what it includes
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

// Mobile: one row per service (name, sentence and arrow), like «Lo que hacemos» on the home page
function Row({ card, current }: { card: RelatedCard; current: string }) {
  const { title, link } = cardInfo(card.href);
  const className = "flex items-center justify-between gap-4 border-t border-light/13 py-5 last:border-b";
  const content = (
    <>
      <span className="flex flex-col gap-1">
        <span className="font-heading text-[20px] font-bold leading-[1.1] tracking-[-0.025em] text-light">{title}</span>
        <span className="text-[14px] leading-[1.45] text-[#a1a1a1]">{card.description}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-light" strokeWidth={1.5} />
    </>
  );
  return card.href === current ? (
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
    <section id="relacionados" className="scroll-mt-20 border-t border-light/13 py-16">
      {/* Header: title on the left, explanation on the right */}
      <div className="grid gap-6 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16 mb-6 md:mb-14">
        <SectionHeading number={number} hideNumberOnMobile label={data.label} title={data.title} className="" />
        {/* Explanation, desktop only: on mobile the rows speak for themselves */}
        <div className="hidden md:block">
          <p className="text-body text-[#a1a1a1]">
            <Highlighted text={firstMark(data.intro)} />
          </p>
        </div>
      </div>

      {/* The journey: one column per stage, with its dot, line and card */}
      {/* Rows on mobile, four columns on desktop */}
      <div className="md:hidden">
        {/* Leaves out the current page: no point suggesting Tiqsi on Tiqsi */}
        {cards
          .filter((card) => card.href !== current)
          .map((card) => (
            <Row key={card.stage} card={card} current={current} />
          ))}
      </div>

      <ol className="hidden md:grid md:grid-cols-4 md:gap-6">
        {cards.map((card) => {
          const here = card.stage === data.stage;
          return (
            <li key={card.stage} className="flex flex-col">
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
              {/* Fixed gap for the pill, so all cards start at the same height */}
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

      {/* Free audit. Dark card with a thin border: a link on mobile, the usual outlined button on desktop.
          No light strip, so it does not compete with the closing section */}
      <div className="mt-10 md:mt-16 flex flex-col gap-3 md:gap-6 rounded-2xl border border-light/13 p-6 md:p-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="normal-case max-md:font-heading text-[18px] md:text-[24px] font-bold leading-[1.1] tracking-[-0.025em] text-light">¿Tu web te está haciendo perder clientes?</p>
          <p className="md:hidden mt-2 text-[14px] leading-[1.5] text-[#a1a1a1]">Descúbrelo gratis: revisamos 10 puntos clave y te explicamos qué mejorar, sin tecnicismos.</p>
          <p className="hidden md:block mt-2 text-body text-[#a1a1a1]">
            Descúbrelo gratis. Revisamos 10 puntos clave: si se ve bien en el móvil, si pueden reservar o contactarte fácilmente, si Google entiende lo que haces… Y te explicamos qué mejorar, sin tecnicismos.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
          <TransitionLink
            to="/auditor"
            onClick={() => trackEvent("cta_click", { location, label: "auditor" })}
            className="self-start py-2 font-mono text-[12px] font-semibold uppercase text-light underline decoration-light/30 underline-offset-[6px] tracking-[0.09em] md:self-auto md:inline-flex md:items-center md:justify-center md:gap-3 md:rounded-[40px] md:border md:border-light/30 md:px-8 md:py-[15px] md:text-[13px] md:no-underline md:transition-colors md:hover:border-light"
          >
            <span className="md:hidden">Analizar mi web gratis</span>
            <span className="hidden md:inline">ANALIZAR MI WEB GRATIS</span>
            <ArrowRight className="hidden md:block h-4 w-4" strokeWidth={1.5} />
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
