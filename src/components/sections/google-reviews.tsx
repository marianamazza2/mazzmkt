import { useEffect, useRef, useState } from "react";
import { ArrowRight, Star } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { mobileTextLink } from "@/components/ui/mobile-text-link";
import type { DatosResenas, Resena } from "../../../api/reviews";

// Home · Reseñas de Google (18/12). Fila de tarjetas oscuras que se desplaza sola en horizontal.
// Los datos los da /api/reviews (api/reviews.ts), que solo se llama cuando la sección está a punto de
// verse. Si no hay datos o algo falla, la sección no aparece: nunca enseña un error.
//
// Normas de Google Maps Platform que se cumplen aquí:
// - Atribución «Google Maps»: quitada por decisión de Mariana (18/12), avisada de que Google la exige
//   y de que sin ella puede retirar el acceso a la API. Si Google lo reclama, volver a ponerla.
// - En cada reseña, el nombre, la foto y el enlace del autor, y el enlace a la reseña en Google Maps.
// - El texto no se cambia: solo se recorta a la vista, con «Leer más» hacia Google Maps.
// - Aviso cuando Google ha traducido la reseña.
//
// Movimiento (18/12): bucle continuo hacia la izquierda; después de la última vuelve a salir la primera.
// Para el bucle la fila va duplicada, y las tarjetas se ensanchan lo justo para que una reseña haya
// salido de la pantalla antes de que entre su copia: nunca se ve la misma dos veces a la vez.
// Se para al pasar el ratón, al tocarla o al enfocar una tarjeta; en móvil se puede arrastrar.
// Con una sola reseña o con «reducir movimiento», no se mueve sola.
// Debajo, la misma barra de recorrido y el mismo botón que en proyectos.

const VELOCIDAD = 0.35; // píxeles por fotograma
const TRAMO = 0.08; // ancho del tramo blanco de la barra de recorrido

function Estrellas({ nota }: { nota: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${nota} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`h-3.5 w-3.5 ${n <= Math.round(nota) ? "fill-light text-light" : "text-light/30"}`} strokeWidth={1.5} />
      ))}
    </span>
  );
}

function Tarjeta({ r, copia, ejemplo, ancho }: { r: Resena; copia?: boolean; ejemplo: boolean; ancho: number | null }) {
  const enlace = copia ? { tabIndex: -1 } : {};
  return (
    <article
      className="flex w-[82vw] max-w-[380px] shrink-0 flex-col rounded-sm border border-light/13 bg-[#0d0d0d] p-6 md:p-8"
      style={ancho ? { width: ancho, maxWidth: "none" } : undefined}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase text-light/60" style={{ letterSpacing: "0.12em" }}>
          <span className="h-1.5 w-1.5 rounded-full bg-light" aria-hidden />
          {r.cuando}
        </span>
        <Estrellas nota={r.nota} />
      </div>

      {/* Caja de texto de 5 líneas exactas en todas las tarjetas, para que «Leer más» quede siempre a la
          misma altura. Si el texto es más largo, la quinta línea se desvanece. */}
      <p
        className="mt-6 overflow-hidden text-body text-light/85 whitespace-pre-line"
        style={{
          height: "calc(5 * 1lh)",
          maskImage: "linear-gradient(to bottom, #000 calc(100% - 1lh), transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 calc(100% - 1lh), transparent)",
        }}
      >
        {r.texto}
      </p>
      {r.url && (
        <a href={r.url} target="_blank" rel="noopener noreferrer" {...enlace} className="mt-4 mb-8 self-start border-b border-light/30 pb-0.5 text-[13px] text-light/70 transition-colors hover:border-light hover:text-light">
          Leer más
        </a>
      )}
      {r.traducida && <p className="mt-3 text-[12px] text-light/40">Traducida por Google</p>}

      <div className="mt-auto flex min-w-0 items-center gap-3 border-t border-light/13 pt-5">
        {r.autorFoto ? (
          <img src={r.autorFoto} alt="" referrerPolicy="no-referrer" loading="lazy" className="h-7 w-7 rounded-full" />
        ) : (
          <span className="h-7 w-7 rounded-full border border-light/20" aria-hidden />
        )}
        {r.autorUrl ? (
          <a href={r.autorUrl} target="_blank" rel="noopener noreferrer" {...enlace} className="truncate font-mono text-[11px] font-medium uppercase text-light transition-opacity hover:opacity-70" style={{ letterSpacing: "0.12em" }}>
            {r.autor}
          </a>
        ) : (
          <span className="truncate font-mono text-[11px] font-medium uppercase text-light" style={{ letterSpacing: "0.12em" }}>{r.autor}</span>
        )}
        {ejemplo && (
          <span className="ml-auto rounded-full border border-light/40 px-2 py-0.5 font-mono text-[10px] uppercase text-light">Ejemplo</span>
        )}
      </div>
    </article>
  );
}

export function GoogleReviews() {
  const seccion = useRef<HTMLElement>(null);
  const fila = useRef<HTMLDivElement>(null);
  const [datos, setDatos] = useState<DatosResenas | null>(null);
  const [ancho, setAncho] = useState<number | null>(null); // ancho de tarjeta para que el bucle no repita a la vista
  const [progreso, setProgreso] = useState(0);
  const pausa = useRef(false);
  const vuelta = useRef(0); // ancho de una tanda completa de tarjetas (distancia entre una tarjeta y su copia)

  // Pide las reseñas solo cuando la sección está cerca de verse (cada llamada a Google cuenta)
  useEffect(() => {
    const el = seccion.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        obs.disconnect();
        fetch("/api/reviews")
          .then((res) => (res.status === 200 ? res.json() : null))
          .then((d: DatosResenas | null) => d?.resenas?.length && setDatos(d))
          .catch(() => {});
      },
      { rootMargin: "600px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const enBucle = !!datos && datos.resenas.length > 1;

  // Ancho de tarjeta: el de siempre, o más si hace falta para que una tanda sea más ancha que la pantalla
  // más una tarjeta (así una reseña sale del todo antes de que entre su copia)
  useEffect(() => {
    const el = fila.current;
    if (!el || !datos || !enBucle) return;
    const n = datos.resenas.length;
    const medir = () => {
      const hueco = parseFloat(getComputedStyle(el).columnGap) || 0;
      const base = Math.min(window.innerWidth * 0.82, 380);
      const necesario = (el.clientWidth - n * hueco) / (n - 1);
      const w = Math.ceil(Math.max(base, necesario));
      setAncho(w);
      vuelta.current = n * (w + hueco);
    };
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [datos, enBucle]);

  // Barra de recorrido: sigue al scroll, también al arrastrar
  useEffect(() => {
    const el = fila.current;
    if (!el || !datos) return;
    const leer = () => {
      const v = vuelta.current;
      setProgreso(v > 0 ? (el.scrollLeft % v) / v : 0);
    };
    leer();
    el.addEventListener("scroll", leer, { passive: true });
    return () => el.removeEventListener("scroll", leer);
  }, [datos, ancho]);

  // Bucle continuo hacia la izquierda, con el scroll nativo: así en móvil se puede arrastrar
  useEffect(() => {
    const el = fila.current;
    if (!el || !enBucle || !ancho || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let pos = el.scrollLeft;
    const paso = () => {
      const v = vuelta.current;
      if (pausa.current) {
        // Al arrastrar, si se pasa de una tanda se recoloca sin que se note
        if (v > 0 && el.scrollLeft >= v) el.scrollLeft -= v;
        pos = el.scrollLeft;
      } else {
        pos += VELOCIDAD;
        if (v > 0 && pos >= v) pos -= v;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [enBucle, ancho]);

  const parar = () => (pausa.current = true);
  const seguir = () => (pausa.current = false);

  if (!datos) return <section ref={seccion} aria-hidden className="h-px" />;

  const nota = datos.nota.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section ref={seccion} id="resenas" className="bg-dark py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-6">
        {/* En móvil, la nota va en la línea del título, a la derecha y con su mismo tamaño */}
        <div className="flex flex-row items-end justify-between gap-4 md:gap-8">
          <SectionHeading number="05" hideNumberOnMobile label="Reseñas" title="Lo que comentan..." className="mb-0" />
          <div className="shrink-0 text-right">
            <p className="font-heading text-section-title md:text-[72px] font-bold leading-[1] md:leading-none tracking-[-0.04em] text-light">{nota}</p>
          </div>
        </div>
      </div>

      <div
        ref={fila}
        onMouseEnter={parar}
        onMouseLeave={seguir}
        onTouchStart={parar}
        onTouchEnd={seguir}
        onFocus={parar}
        onBlur={seguir}
        className="mt-10 md:mt-14 flex gap-4 md:gap-6 overflow-x-auto px-5 md:px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Reseñas de Google"
        role="region"
        tabIndex={0}
      >
        {datos.resenas.map((r, i) => (
          <Tarjeta key={`a${i}`} r={r} ejemplo={datos.ejemplo} ancho={ancho} />
        ))}
        {enBucle &&
          datos.resenas.map((r, i) => (
            <div key={`b${i}`} aria-hidden className="flex">
              <Tarjeta r={r} copia ejemplo={datos.ejemplo} ancho={ancho} />
            </div>
          ))}
      </div>

      {/* Barra de recorrido y enlace a todas las reseñas, como en proyectos */}
      <div className="container mx-auto px-5 md:px-6">
        <div className="mt-6 md:mt-10 flex items-center gap-6 md:gap-10">
          <div className="flex flex-1 items-center gap-3">
            <div
              role="progressbar"
              aria-label="Recorrido de reseñas"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progreso * 100)}
              className="h-px flex-1 overflow-hidden bg-light/15"
            >
              {/* Un tramo blanco fijo que se desplaza con la fila; el resto queda gris */}
              <div
                className="h-full bg-light"
                style={{ width: `${TRAMO * 100}%`, transform: `translateX(${(progreso * (1 - TRAMO)) / TRAMO * 100}%)` }}
              />
            </div>
          </div>
          <a href={datos.url} target="_blank" rel="noopener noreferrer" className={`shrink-0 ${mobileTextLink}`} style={{ letterSpacing: "0.09em" }}>
            <span className="md:hidden">VER TODAS</span>
            <span className="hidden md:inline">VER TODAS LAS RESEÑAS</span>
            <ArrowRight className="hidden md:block h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
