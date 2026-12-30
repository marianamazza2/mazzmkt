import { useRef } from "react";
import { bookingUrl } from "@/data/booking";
import { ArrowRight } from "lucide-react";
import { m, useInView } from "framer-motion";
import { TransitionLink } from "@/components/transition/transition-link";
import { trackEvent } from "@/lib/analytics";
import { MolinilloQueMira } from "@/components/brand/molinillo-que-mira";

function AnimatedText({
  text,
  delay = 0,
}: {
  text: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <span ref={ref} className="inline-block">
      {text.split("").map((char, i) => (
        <m.span
          key={i}
          className="inline-block"
          // Comienza por debajo de la máscara (más alta ahora por el margen de los trazos)
          initial={{ y: "130%", opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: "130%", opacity: 0 }}
          transition={{
            duration: 0.9,
            delay: delay + i * 0.055,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {char === " " ? " " : char}
        </m.span>
      ))}
    </span>
  );
}

// Closing CTA button: "Reservar llamada" opens Calendly in a new tab (when there is a booking link);
// "Comenzar" goes to /contacto.
function CtaLink({ bookCall, bookLabel, className }: { bookCall: boolean; bookLabel: string; className: string }) {
  const track = () => trackEvent("cta_click", { location: "page_cta", label: bookCall ? bookLabel.toLowerCase().replace(/\s+/g, "_") : "comenzar" });
  const content = (
    <>
      {bookCall ? bookLabel : "COMENZAR"}
      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
    </>
  );
  if (bookCall && bookingUrl) {
    return (
      <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={className} style={{ letterSpacing: "0.09em" }} onClick={track}>
        {content}
      </a>
    );
  }
  return (
    <TransitionLink to="/contacto" className={className} style={{ letterSpacing: "0.09em" }} onClick={track}>
      {content}
    </TransitionLink>
  );
}

// bookCall: en las páginas de servicio, el botón dice «Reservar llamada» (en móvil y en ordenador),
// el mismo con el que empieza la página
// lines: el titular, una línea por elemento; la última va junto al botón en escritorio
export function PageCTA({
  bookCall = false,
  bookLabel = "Reservar llamada",
  lines = ["Hagamos crecer", "tus ideas"],
}: {
  bookCall?: boolean;
  /** Button text when it opens the booking page */
  bookLabel?: string;
  lines?: string[];
}) {
  const firstLines = lines.slice(0, -1);
  const lastLine = lines[lines.length - 1];
  return (
    <section className={`relative overflow-hidden bg-dark py-16 border-t border-light/10 md:border-t-0 md:py-20`}>
      <div className="container mx-auto px-5 md:px-6 relative z-10">
        <div className="flex flex-col items-stretch gap-6 md:flex-row md:items-center md:justify-center md:gap-0">
          {/* En móvil, titular alineado a la izquierda como el resto de la página */}
          <div className="flex items-center gap-2.5 md:contents">
            <MolinilloQueMira className="hidden h-[36px] w-[36px] shrink-0 text-light md:mr-12 md:block md:h-[150px] md:w-[150px] lg:mr-16 lg:h-[190px] lg:w-[190px]" />
            <div className="min-w-0 text-left">
              <p className="sr-only">{lines.join(" ")}</p>
              <div
                aria-hidden
                className="font-bold normal-case text-[#ffffff]"
                style={{
                  fontSize: "var(--font-cta)",
                  fontFamily: "var(--font-heading)",
                  lineHeight: "var(--lh-cta)",
                  letterSpacing: "-0.045em",
                }}
              >
                {firstLines.map((line, i) => (
                  <div key={line} className="overflow-hidden pb-[0.16em] -mb-[0.16em] pr-[0.08em] -mr-[0.08em]">
                    <AnimatedText text={line} delay={i * 0.4} />
                  </div>
                ))}
              </div>
              {/* En escritorio el botón va justo después de "ideas", en la misma línea */}
              <div className="md:flex md:items-center md:gap-8 lg:gap-10">
                <div
                  aria-hidden
                  className="overflow-hidden pb-[0.16em] -mb-[0.16em] pr-[0.08em] -mr-[0.08em] font-bold normal-case text-[#ffffff]"
                  style={{
                    fontSize: "var(--font-cta)",
                    fontFamily: "var(--font-heading)",
                    lineHeight: "var(--lh-cta)",
                    letterSpacing: "-0.045em",
                  }}
                >
                  <AnimatedText text={lastLine} delay={firstLines.length * 0.4} />
                </div>
                <m.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  // Centrado con la altura de las minúsculas de "tus ideas"
                  className="hidden md:block shrink-0 md:translate-y-[calc(var(--font-cta)*0.09)]"
                >
                <CtaLink
                  bookCall={bookCall}
                  bookLabel={bookLabel}
                  className="inline-flex items-center justify-center gap-3 rounded-[40px] border border-light/30 px-4 py-[15px] text-[13px] font-semibold uppercase text-light transition-colors hover:border-light font-mono md:px-8"
                />
                </m.div>
              </div>
            </div>
          </div>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
            // En móvil el botón va debajo del titular
            className="shrink-0 md:hidden"
          >
            <CtaLink
              bookCall={bookCall}
              bookLabel={bookLabel}
              className="flex w-full items-center justify-center gap-3 rounded-[40px] border border-light bg-light px-4 py-[15px] text-[13px] font-semibold uppercase text-dark font-mono"
            />
          </m.div>
        </div>
      </div>
    </section>
  );
}
