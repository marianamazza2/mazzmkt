import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import type { DatosResenas, Resena } from "../../../api/reviews";

// Home · Reseñas de Google (18/12). Fila de tarjetas oscuras que se desplaza sola en horizontal.
// Los datos los da /api/reviews (api/reviews.ts), que solo se llama cuando la sección está a punto de
// verse. Si no hay datos o algo falla, la sección no aparece: nunca enseña un error.
//
// Normas de Google Maps Platform que se cumplen aquí:
// - Atribución «Google Maps» como texto (Roboto, sin traducir, en una línea), en la línea de la nota (18/12).
// - En cada reseña, el nombre, la foto y el enlace del autor, y el enlace a la reseña en Google Maps.
// - El texto no se cambia: solo se recorta a la vista, con «Leer más» hacia Google Maps.
// - Aviso cuando Google ha traducido la reseña.
//
// Movimiento: avanza solo; se para al pasar el ratón, al tocarla o al enfocar una tarjeta; en móvil
// se puede arrastrar. Con «reducir movimiento» activado no se mueve sola.

const VELOCIDAD = 0.35; // píxeles por fotograma

function Estrellas({ nota }: { nota: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${nota} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`h-3.5 w-3.5 ${n <= Math.round(nota) ? "fill-light text-light" : "text-light/30"}`} strokeWidth={1.5} />
      ))}
    </span>
  );
}

function Tarjeta({ r, copia, ejemplo }: { r: Resena; copia?: boolean; ejemplo: boolean }) {
  const enlace = copia ? { tabIndex: -1 } : {};
  return (
    <article className="flex w-[82vw] max-w-[380px] shrink-0 flex-col rounded-sm border border-light/13 bg-[#0d0d0d] p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase text-light/60" style={{ letterSpacing: "0.12em" }}>
          <span className="h-1.5 w-1.5 rounded-full bg-light" aria-hidden />
          {r.cuando}
        </span>
        <Estrellas nota={r.nota} />
      </div>

      <p className="mt-6 line-clamp-6 text-body text-light/85 whitespace-pre-line">{r.texto}</p>
      {r.url && (
        <a href={r.url} target="_blank" rel="noopener noreferrer" {...enlace} className="mt-3 self-start border-b border-light/30 pb-0.5 text-[13px] text-light/70 transition-colors hover:border-light hover:text-light">
          Leer más
        </a>
      )}
      {r.traducida && <p className="mt-3 text-[12px] text-light/40">Traducida por Google</p>}

      <div className="mt-auto flex items-center gap-3 border-t border-light/13 pt-5">
        {r.autorFoto ? (
          <img src={r.autorFoto} alt="" referrerPolicy="no-referrer" loading="lazy" className="h-7 w-7 rounded-full" />
        ) : (
          <span className="h-7 w-7 rounded-full border border-light/20" aria-hidden />
        )}
        {r.autorUrl ? (
          <a href={r.autorUrl} target="_blank" rel="noopener noreferrer" {...enlace} className="font-mono text-[11px] font-medium uppercase text-light transition-opacity hover:opacity-70" style={{ letterSpacing: "0.12em" }}>
            {r.autor}
          </a>
        ) : (
          <span className="font-mono text-[11px] font-medium uppercase text-light" style={{ letterSpacing: "0.12em" }}>{r.autor}</span>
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
  const [bucle, setBucle] = useState(false);
  const pausa = useRef(false);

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

  // ¿Cabe todo en pantalla? Si no, se duplica la fila para el bucle sin saltos
  useEffect(() => {
    const el = fila.current;
    if (!el || !datos) return;
    const medir = () => setBucle((b) => (b ? el.scrollWidth / 2 : el.scrollWidth) > el.clientWidth + 8);
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [datos]);

  // Avance automático, con el scroll nativo: así en móvil se puede arrastrar
  useEffect(() => {
    const el = fila.current;
    if (!el || !bucle || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let pos = el.scrollLeft;
    const paso = () => {
      if (pausa.current) pos = el.scrollLeft;
      else {
        pos += VELOCIDAD;
        const mitad = el.scrollWidth / 2;
        if (pos >= mitad) pos -= mitad;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [bucle]);

  const parar = () => (pausa.current = true);
  const seguir = () => (pausa.current = false);

  if (!datos) return <section ref={seccion} aria-hidden className="h-px" />;

  const nota = datos.nota.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section ref={seccion} id="resenas" className="bg-dark py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading number="05" hideNumberOnMobile label="Reseñas" title="Comentan que…" className="mb-0" />
          <div className="shrink-0 md:text-right">
            <p className="font-heading text-[56px] md:text-[72px] font-bold leading-none tracking-[-0.04em] text-light">{nota}</p>
            <p className="mt-2 font-mono text-[12px] uppercase text-light/60" style={{ letterSpacing: "0.1em" }}>
              de 5 · {datos.total} {datos.total === 1 ? "reseña" : "reseñas"} en{" "}
              {/* Atribución obligatoria de Google: «Google Maps», sin traducir, sin mayúsculas forzadas, en una línea y en Roboto */}
              <span translate="no" className="whitespace-nowrap normal-case text-light" style={{ fontFamily: "Roboto, Arial, sans-serif", fontWeight: 400, letterSpacing: 0 }}>
                Google Maps
              </span>
            </p>
            <a href={datos.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 border-b border-light/40 pb-1 text-[14px] text-light/80 transition-colors hover:border-light hover:text-light">
              Ver todas las reseñas
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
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
          <Tarjeta key={`a${i}`} r={r} ejemplo={datos.ejemplo} />
        ))}
        {bucle &&
          datos.resenas.map((r, i) => (
            <div key={`b${i}`} aria-hidden className="flex">
              <Tarjeta r={r} copia ejemplo={datos.ejemplo} />
            </div>
          ))}
      </div>

      {datos.ejemplo && (
        <div className="container mx-auto mt-6 px-5 md:px-6">
          <span className="font-mono text-[11px] uppercase text-light/60">Reseñas de ejemplo · solo en preview</span>
        </div>
      )}
    </section>
  );
}
