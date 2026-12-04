import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { TransitionLink } from "@/components/transition/transition-link";
import { Isotipo } from "@/components/brand/isotipo";
import type { Project } from "@/types";
import { imageSize } from "@/lib/image-size";

// Tarjeta de proyecto única para toda la web: imagen limpia firmada con el isotipo
// y, debajo, el nombre y la categoría.
export function ProjectTile({
  project,
  index,
  wide = false,
  revealOnScroll = true,
  aspectClassName,
  eager = false,
  headingLevel = 3,
}: {
  project: Project;
  index: number;
  /** Un proyecto por fila a todo el ancho: imagen apaisada */
  wide?: boolean;
  /** Anima la tarjeta al entrar en pantalla; se desactiva para previews parciales en carruseles. */
  revealOnScroll?: boolean;
  /** Proporción de la imagen, si la tarjeta necesita otra (p. ej. el carrusel de la home) */
  aspectClassName?: string;
  /** Imagen visible al cargar la página: se pide enseguida y con prioridad; las demás, al acercarse */
  eager?: boolean;
  /** h2 donde la tarjeta cuelga directamente del h1 (/proyectos); h3 bajo una sección (home) */
  headingLevel?: 2 | 3;
}) {
  const Name = headingLevel === 2 ? "h2" : "h3";
  const isOwnProject = project.client.toLowerCase().startsWith("proyecto propio");
  const imageRef = useRef<HTMLDivElement>(null);
  // La tarjeta flotante aparece cuando el proyecto llega al centro de la pantalla
  const isCentered = useInView(imageRef, { once: false, margin: "-25% 0px -25% 0px" });
  // Proyecto en proceso: sin página; al pulsar la tarjeta se avisa encima de la imagen
  const [soonShown, setSoonShown] = useState(false);
  const soon = Boolean(project.comingSoon);

  return (
    <motion.div
      initial={revealOnScroll ? { opacity: 0, y: 40 } : { opacity: 1, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
    >
      <TileWrapper
        project={project}
        onSoonClick={() => setSoonShown((v) => !v)}
        onSoonLeave={() => setSoonShown(false)}
      >
        <div ref={imageRef} className={cn("relative overflow-hidden rounded-sm bg-[#1a1a1a]", aspectClassName ?? (wide ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3]"))}>
          {project.image && (
            <img
              src={project.image}
              alt={`${project.title}, ${project.category} para ${project.client}`}
              {...imageSize(project.image)}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={eager ? "high" : undefined}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          )}
          {/* Vista ancha en escritorio: la misma imagen en pequeño, flotando en el centro,
              con un velo oscuro sobre el fondo para que destaque */}
          <AnimatePresence>
            {wide && isCentered && project.image && (
              <motion.div
                key="velo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="absolute inset-0 bg-dark/50 pointer-events-none hidden md:block"
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {wide && isCentered && project.image && (
              <motion.div
                initial={{ opacity: 0, scale: 0.88, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.88, rotate: 2 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[65%] h-[65%] shadow-xl overflow-hidden rounded-sm pointer-events-none hidden md:block"
              >
                <img src={project.image} alt="" aria-hidden="true" className="w-full h-full object-cover" />
              </motion.div>
            )}
          </AnimatePresence>
          {/* En proceso: etiqueta fija y, al pulsar, aviso sobre la imagen */}
          {soon && (
            <span
              className="absolute right-4 top-4 z-20 rounded-full border border-light/40 bg-dark/60 px-3 py-1.5 font-mono text-[10px] md:text-[11px] uppercase text-light backdrop-blur-sm"
              style={{ letterSpacing: "0.13em" }}
            >
              En proceso
            </span>
          )}
          <AnimatePresence>
            {soon && soonShown && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-dark/75 px-6 text-center backdrop-blur-[2px]"
                role="status"
              >
                <span className="font-mono text-[11px] md:text-[13px] uppercase text-light/70" style={{ letterSpacing: "0.13em" }}>
                  Work in progress
                </span>
                <span className="font-heading text-[28px] md:text-[40px] font-bold leading-none tracking-[-0.04em] text-light">
                  Próximamente
                </span>
                <span className="max-w-[30ch] text-[13px] md:text-[15px] leading-[1.5] text-light/70">
                  Estamos trabajando en este proyecto. Muy pronto podrás verlo completo.
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          <Isotipo className="absolute bottom-4 right-4 h-[26px] w-[28px] text-light/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]" />
        </div>
        <div className="flex flex-col gap-1 pt-3 md:flex-row md:items-baseline md:justify-between md:gap-4 md:pt-4">
          <Name className="normal-case text-[18px] md:text-[20px] font-bold tracking-[-0.025em] text-light">
            {project.title}
          </Name>
          <span className="font-mono text-[11px] md:text-[12px] uppercase tracking-[0.1em] text-left text-light/50 transition-colors group-hover:text-light md:text-right">
            {project.category}
            {!isOwnProject && ` · ${project.client}`}
          </span>
        </div>
      </TileWrapper>
    </motion.div>
  );
}

// Enlace a la página del proyecto o, si está en proceso, un botón que muestra el aviso
function TileWrapper({
  project,
  onSoonClick,
  onSoonLeave,
  children,
}: {
  project: Project;
  onSoonClick: () => void;
  onSoonLeave: () => void;
  children: React.ReactNode;
}) {
  if (project.comingSoon) {
    return (
      // div con rol de botón: un <button> no puede llevar dentro el titular ni bloques
      <div
        role="button"
        tabIndex={0}
        onClick={onSoonClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSoonClick();
          }
        }}
        onMouseLeave={onSoonLeave}
        onBlur={onSoonLeave}
        aria-label={`${project.title}: proyecto en proceso, próximamente`}
        className="group block w-full cursor-pointer text-left"
      >
        {children}
      </div>
    );
  }
  return (
    <TransitionLink to="/proyectos/$slug" params={{ slug: project.slug }} className="group block">
      {children}
    </TransitionLink>
  );
}
