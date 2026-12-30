import { useRef, useState } from "react";
import { m } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/transition/transition-link";
import { projects as allProjects } from "@/data/projects";
import { JumpingCharacter } from "@/components/sections/jumping-character";
import { ProjectTile } from "@/components/projects/project-tile";
import { mobileTextLink } from "@/components/ui/mobile-text-link";


// Home projects as a carousel: a large card with the next one peeking in from the right edge of the screen.
// Moved with the arrows, by swiping or with the trackpad; the counter in mono shows the current one.
export function Projects() {
  // Every project, newest first (as in data/projects.ts); only those without an image are skipped
  const slides = allProjects.filter((p) => p.image);
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const pad = (n: number) => String(n).padStart(2, "0");

  // Width of a step: one card plus the gap between cards
  const stepWidth = () => {
    const rail = railRef.current;
    const first = rail?.firstElementChild as HTMLElement | null;
    if (!rail || !first) return 0;
    const gap = Number.parseFloat(window.getComputedStyle(rail).columnGap) || 0;
    return first.offsetWidth + gap;
  };

  const onScroll = () => {
    const rail = railRef.current;
    const step = stepWidth();
    if (!rail || !step) return;
    const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
    const index = atEnd ? slides.length - 1 : Math.round(rail.scrollLeft / step);
    setActive((current) => (current === index ? current : index));
  };

  const goTo = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const next = Math.max(0, Math.min(slides.length - 1, index));
    rail.scrollTo({ left: next * stepWidth(), behavior: "smooth" });
  };

  const arrowClass =
    "flex h-11 w-11 md:h-14 md:w-14 items-center justify-center rounded-full border border-light/30 text-light transition-colors duration-300 hover:border-light hover:bg-light hover:text-dark disabled:pointer-events-none disabled:opacity-30";

  return (
    <section className="bg-dark py-16 border-t border-light/10 md:border-t-0 md:py-20 relative overflow-hidden">
      <div className="container mx-auto px-5 md:px-6 relative">
        {/* Header: title on the left; counter and arrows on the right */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 md:mb-10 flex items-end justify-between gap-6"
        >
          <div>
            <p
              className="text-[11px] uppercase mb-2 md:text-[13px] md:mb-5 md:font-medium font-mono text-light/60"
              style={{ letterSpacing: "0.13em" }}
            >
              <span className="hidden md:inline">03 / </span>NUESTRO TRABAJO
            </p>
            <h2 className="block normal-case text-section-title font-bold leading-none tracking-[-0.04em] text-light font-heading md:font-bold md:leading-[0.92] md:tracking-[-0.045em] md:text-[#ffffff]">
              Proyectos
            </h2>
          </div>

          {/* No arrows on mobile: swiping is enough */}
          <div className="hidden md:flex shrink-0 items-center gap-3 md:gap-5">
            <span data-project-counter className="hidden sm:inline font-mono text-[12px] md:text-[13px] text-light/60" aria-live="polite">
              <span className="text-light">{pad(active + 1)}</span> / {pad(slides.length)}
            </span>
            <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Proyecto anterior" className={arrowClass}>
              <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active === slides.length - 1}
              aria-label="Proyecto siguiente"
              className={arrowClass}
            >
              <ArrowRight className="h-4 w-4 md:h-5 md:w-5" strokeWidth={1.5} />
            </button>
          </div>
        </m.div>

        {/* The carousel leaves the container on the right, up to the edge of the screen,
            so the next card peeks in */}
        <div className="relative" style={{ marginRight: "calc(50% - 50vw)" }}>
          <JumpingCharacter rail={railRef} />
          <div
            ref={railRef}
            onScroll={onScroll}
            role="region"
            aria-label="Proyectos; desliza para ver más"
            className="hide-scrollbar relative z-10 flex snap-x snap-mandatory gap-4 md:gap-6 overflow-x-auto pb-2"
          >
            {slides.map((project, index) => (
              <div key={project.id} className="snap-start shrink-0 w-[80%] sm:w-[58%] lg:w-[46%]">
                <ProjectTile project={project} index={index} revealOnScroll={false} aspectClassName="aspect-[5/4] md:aspect-[3/2]" />
              </div>
            ))}
            {/* Final gap, so the last card can also align to the left */}
            <div aria-hidden className="shrink-0 w-[20%] sm:w-[42%] lg:w-[54%]" />
          </div>
        </div>

        {/* Progress bar and link to all the projects */}
        <div className="mt-6 md:mt-10 flex items-center gap-6 md:gap-10">
          <div className="flex flex-1 items-center gap-3">
            <span className="sm:hidden font-mono text-[11px] text-light/60">
              <span className="text-light">{pad(active + 1)}</span> / {pad(slides.length)}
            </span>
            <div
              role="progressbar"
              aria-label="Recorrido de proyectos"
              aria-valuemin={1}
              aria-valuemax={slides.length}
              aria-valuenow={active + 1}
              className="h-px flex-1 overflow-hidden bg-light/15"
            >
              <div className="h-full bg-light transition-[width] duration-300" style={{ width: `${((active + 1) / slides.length) * 100}%` }} />
            </div>
          </div>
          <TransitionLink
            to="/proyectos"
            className={`shrink-0 ${mobileTextLink}`}
            style={{ letterSpacing: "0.09em" }}
          >
            <span className="md:hidden">VER TODOS</span>
            <span className="hidden md:inline">VER TODOS LOS PROYECTOS</span>
            <ArrowRight className="hidden md:block h-4 w-4" strokeWidth={1.5} />
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
