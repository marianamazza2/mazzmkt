import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, m } from "framer-motion";
import { ArrowDown, ArrowRight, RotateCcw } from "lucide-react";
import { SEOHead } from "@/components/seo/SEOHead";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { TransitionLink } from "@/components/transition/transition-link";
import { trackEvent } from "@/lib/analytics";
import {
  destinoDelInforme,
  errores,
  mensajesCarga,
  puntosDelInforme,
  veredictoLabel,
  type InformeAuditor,
  type Veredicto,
} from "@/data/auditor";

export const Route = createFileRoute("/auditor")({
  component: AuditorPage,
});

// Auditor web gratuito: el negocio deja su correo y su web, y recibe un informe de diez puntos (seis de la web y cuatro de SEO básico).
// El correo se guarda solo si acepta la política de privacidad; las comunicaciones comerciales
// van en una casilla aparte, opcional y sin marcar (RGPD y LSSI). Sin cookies nuevas.
// El análisis y el guardado los hace api/auditor.ts; los textos están en data/auditor.ts.

type Estado =
  | { fase: "inicio" }
  | { fase: "analizando" }
  | { fase: "informe"; informe: InformeAuditor }
  | { fase: "error"; mensaje: string };

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "min-w-0 rounded-[40px] border border-light/30 bg-transparent px-6 py-[14px] text-[16px] text-light placeholder:text-light/40 outline-none transition-colors focus:border-light disabled:opacity-50";
const checkClass = "flex cursor-pointer items-start gap-3 text-[13px] md:text-[14px] leading-snug text-light/70";
const boxClass = "mt-[2px] h-4 w-4 shrink-0 cursor-pointer accent-white";

const pillClass =
  "inline-flex items-center justify-center gap-3 rounded-[40px] border px-6 md:px-8 py-[15px] text-[13px] font-semibold uppercase transition-colors font-mono";

// Bien: relleno en blanco. A mejorar: borde blanco. Sin confirmar: borde discontinuo y tenue.
const veredictoClass: Record<Veredicto, string> = {
  bien: "bg-light text-dark border-light",
  mejorar: "border-light text-light",
  dudoso: "border-dashed border-light/40 text-light/60",
};

function MensajeCarga() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => Math.min(v + 1, mensajesCarga.length - 1)), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div role="status" aria-live="polite" className="border-t border-light/13 py-10 md:py-16 flex items-center gap-4">
      <span className="relative flex h-3 w-3 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-light opacity-60" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-light" />
      </span>
      <AnimatePresence mode="wait">
        <m.p
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="font-mono text-[12px] md:text-[13px] uppercase text-light/80"
          style={{ letterSpacing: "0.13em" }}
        >
          {mensajesCarga[i]}…
        </m.p>
      </AnimatePresence>
    </div>
  );
}

function Informe({ informe, onReiniciar }: { informe: InformeAuditor; onReiniciar: () => void }) {
  const puntos = puntosDelInforme(informe);
  const destino = destinoDelInforme(informe);
  const aMejorar = puntos.filter((p) => p.veredicto === "mejorar").length;
  const porRevisar = puntos.filter((p) => p.veredicto === "dudoso").length;
  const titulo =
    aMejorar > 0
      ? aMejorar === 1
        ? "Un punto a mejorar"
        : `${aMejorar} puntos a mejorar`
      : porRevisar > 0
        ? porRevisar === 1
          ? "Bien, con un punto por revisar"
          : `Bien, con ${porRevisar} puntos por revisar`
        : "Pinta muy bien";

  return (
    <div>
      <SectionHeading
        number="03"
        label={informe.web ?? "Tu web"}
        title={titulo}
        subtitle="Esto es lo que hemos visto en tu web. Arriba lo importante, debajo qué significa para tu negocio."
      />

      <ol>
        {puntos.map((p, index) => (
          <m.li
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="border-t border-light/13 last:border-b py-6 md:py-8 grid gap-3 md:grid-cols-[180px_1fr_auto] md:gap-8 md:items-start"
          >
            <span className="font-mono text-[12px] md:text-[13px] uppercase text-light/50" style={{ letterSpacing: "0.08em" }}>
              {String(index + 1).padStart(2, "0")} / {p.etiqueta}
            </span>
            <div className="min-w-0">
              <h3 className="normal-case text-[20px] md:text-[24px] leading-[1.1] tracking-[-0.025em] font-bold text-light">
                {p.titular}
              </h3>
              <p className="text-body text-[#a1a1a1] mt-2 max-w-2xl">{p.texto}</p>
            </div>
            <span
              className={`order-first md:order-none justify-self-start inline-flex items-center rounded-full border px-3 py-[5px] font-mono text-[11px] md:text-[12px] uppercase ${veredictoClass[p.veredicto]}`}
              style={{ letterSpacing: "0.08em" }}
            >
              {veredictoLabel[p.veredicto]}
            </span>
          </m.li>
        ))}
      </ol>

      <div className="mt-10 md:mt-14 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="text-body text-light max-w-xl">
          {destino.label === "agentes_ia"
            ? "Con Tiqsi, una recepcionista con IA en tu web, tus clientes piden cita a cualquier hora y tú no tienes que estar pendiente del teléfono."
            : "Si quieres una web que se parezca a tu negocio y funcione sola, nos ocupamos de todo."}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <TransitionLink
            to={destino.to}
            className={`${pillClass} bg-light text-dark border-light hover:bg-light/90`}
            style={{ letterSpacing: "0.09em" }}
            onClick={() => trackEvent("cta_click", { location: "auditor", label: destino.label })}
          >
            {destino.texto}
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          </TransitionLink>
          <button
            type="button"
            onClick={onReiniciar}
            className={`${pillClass} border-light/30 text-light hover:border-light`}
            style={{ letterSpacing: "0.09em" }}
          >
            Probar otra web
            <RotateCcw className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <p className="mt-10 md:mt-14 font-mono text-[11px] md:text-[12px] uppercase text-light/40 max-w-2xl" style={{ letterSpacing: "0.08em" }}>
        Este informe lee el código de tu web, no la ve como una persona. Si algo no cuadra, cuéntanoslo.
        {informe.restantes <= 3 && ` Te quedan ${informe.restantes} análisis hoy.`}
      </p>
    </div>
  );
}

function AuditorPage() {
  const [email, setEmail] = useState("");
  const [url, setUrl] = useState("");
  const [privacidad, setPrivacidad] = useState(false);
  const [comercial, setComercial] = useState(false);
  const listo = EMAIL_VALIDO.test(email.trim()) && url.trim() !== "" && privacidad;
  const [estado, setEstado] = useState<Estado>({ fase: "inicio" });
  const resultadoRef = useRef<HTMLDivElement>(null);

  const analizar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!listo || estado.fase === "analizando") return;
    setEstado({ fase: "analizando" });
    requestAnimationFrame(() => resultadoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));

    try {
      const res = await fetch("/api/auditor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), url: url.trim(), privacidad, comercial }),
      });
      const body = await res.json().catch(() => ({ error: "fallo" }));
      if (!res.ok) {
        setEstado({ fase: "error", mensaje: errores[body.error] ?? errores.fallo });
        return;
      }
      const informe = body as InformeAuditor;
      if (informe.estado !== "ok") {
        setEstado({ fase: "error", mensaje: errores[informe.estado === "entrada_invalida" ? "url_invalida" : "no_disponible"] });
        return;
      }
      trackEvent("auditor_completado", { reserva: informe.reserva });
      setEstado({ fase: "informe", informe });
    } catch {
      setEstado({ fase: "error", mensaje: errores.fallo });
    }
  };

  // Al probar otra web se mantienen el correo y las casillas
  const reiniciar = () => {
    setUrl("");
    setEstado({ fase: "inicio" });
    document.getElementById("analizar")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <SEOHead
        title="Auditor web gratuito | MAZZMKT"
        description="Analiza tu web y tu SEO básico gratis: en menos de un minuto te decimos qué está bien y qué se puede mejorar: móvil, seguridad, reservas, contacto y Google."
      />

      <PageHero
        crumbs={[{ label: "Auditor web" }]}
        title={
          <>
            ¿Tu web trabaja
            <br />
            por ti?
          </>
        }
        subtitle="Escribe tu web y tu correo. En menos de un minuto te decimos [[qué está bien y qué se puede mejorar]]: si está preparada para el móvil, si es segura, si tus clientes pueden reservar solos, si es fácil contactarte y si Google entiende de qué va y dónde estás. [[Gratis y sin compromiso]]."
        actions={
          <a
            href="#analizar"
            className={`${pillClass} bg-light text-dark border-light hover:bg-light/90`}
            style={{ letterSpacing: "0.09em" }}
          >
            Analizar mi web
            <ArrowDown className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          </a>
        }
      />

      <section className="bg-dark">
        <div className="container mx-auto px-5 md:px-6">
          {/* 01 · Qué miramos: primero se ve qué se analiza y después el formulario */}
          <div className="pb-10 md:pb-16">
            <SectionHeading
              number="01"
              label="Qué miramos"
              title="Ocho cosas que tus clientes y Google notan"
              subtitle="Sin tecnicismos: te decimos qué está bien, qué se puede mejorar y qué significa para tu negocio."
            />
            <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
              {["Si está preparada para el móvil", "Si es segura", "Si tus clientes pueden reservar solos", "Si tiene botones para contactar", "Si es plantilla o a medida", "Cuándo se tocó por última vez", "Si Google entiende de qué va", "Si Google sabe dónde estás"].map(
                (item, index) => (
                  <li key={item} className="border-t border-light/13 py-5 flex gap-4 items-baseline">
                    <span className="font-mono text-[13px] text-light/50">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-body text-light">{item}</span>
                  </li>
                ),
              )}
            </ul>

            {/* Qué recibes: lo que se lleva la persona, para que el análisis se entienda antes de dar el correo */}
            <div className="mt-10 md:mt-14">
              <p className="font-mono text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.09em] text-light/60">Qué recibes</p>
              <ul className="mt-4 grid gap-x-6 gap-y-6 md:grid-cols-3">
                {[
                  { titulo: "Un informe al momento", texto: "Aquí mismo, en pantalla, con cada punto marcado como «Bien» o «A mejorar»." },
                  { titulo: "Qué significa para tu negocio", texto: "Sin tecnicismos: por qué importa cada punto y qué puedes hacer." },
                  { titulo: "Ayuda, si la quieres", texto: "Si te interesa, te escribimos para contarte cómo mejorarlo. Sin compromiso." },
                ].map(({ titulo, texto }) => (
                  <li key={titulo} className="rounded-2xl border border-light/13 p-6">
                    <p className="text-body font-semibold text-light">{titulo}</p>
                    <p className="mt-2 text-body text-[#a1a1a1]">{texto}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 02 · El formulario: correo, web, botón y las dos casillas */}
          <div id="analizar" className="scroll-mt-20 border-t border-light/13 py-10 md:py-16">
            <SectionHeading
              number="02"
              label="Tu web"
              title="Analiza tu web"
              subtitle="Escribe tu web y tu correo. En menos de un minuto tienes el informe aquí debajo."
            />
              <form id="auditor-form" onSubmit={analizar} className="w-full max-w-2xl flex flex-col gap-4">
                <label htmlFor="auditor-email" className="sr-only">
                  Tu correo electrónico
                </label>
                <input
                  id="auditor-email"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="tu@correo.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={estado.fase === "analizando"}
                  className={inputClass}
                />
                <div className="flex flex-col gap-4 sm:flex-row">
                  <label htmlFor="auditor-url" className="sr-only">
                    Dirección de tu web
                  </label>
                  <input
                    id="auditor-url"
                    type="text"
                    inputMode="url"
                    autoComplete="url"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="tuweb.com"
                    required
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    disabled={estado.fase === "analizando"}
                    className={`${inputClass} flex-1`}
                  />
                  <button
                    type="submit"
                    disabled={!listo || estado.fase === "analizando"}
                    className={`${pillClass} bg-light text-dark border-light hover:bg-light/90 disabled:opacity-40 disabled:cursor-not-allowed`}
                    style={{ letterSpacing: "0.09em" }}
                  >
                    Analizar mi web
                    <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  </button>
                </div>

                {/* Dos casillas separadas: la de privacidad es obligatoria; la comercial, opcional y sin marcar */}
                <div className="mt-4 flex flex-col gap-4">
                  <label className={checkClass}>
                    <input type="checkbox" required checked={privacidad} onChange={(e) => setPrivacidad(e.target.checked)} className={boxClass} />
                    <span>
                      He leído y acepto la{" "}
                      <a href="/privacidad" target="_blank" className="underline underline-offset-2 text-light/80 hover:text-light">
                        política de privacidad
                      </a>
                      .
                    </span>
                  </label>
                  <label className={checkClass}>
                    <input type="checkbox" checked={comercial} onChange={(e) => setComercial(e.target.checked)} className={boxClass} />
                    <span>Quiero recibir novedades y ofertas de MAZZMKT por correo. Es opcional y puedes darte de baja cuando quieras.</span>
                  </label>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-light/45 max-w-xl">
                  Guardamos tu correo y la web analizada para enviarte el informe y
                  ponernos en contacto contigo sobre él. No los cedemos a terceros. Puedes acceder a tus datos, corregirlos o pedir
                  que los borremos escribiéndonos. Más información en la política de privacidad.
                </p>
              </form>
          </div>
        </div>
      </section>

      <section ref={resultadoRef} className="bg-dark pb-16 md:pb-28 scroll-mt-20">
        <div className="container mx-auto px-5 md:px-6">
          {estado.fase === "analizando" && <MensajeCarga />}

          {estado.fase === "error" && (
            <div role="alert" className="border-t border-light/13 py-10 md:py-16 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <p className="normal-case font-heading text-[22px] md:text-[32px] font-bold leading-[1.15] tracking-[-0.03em] text-light max-w-3xl">
                {estado.mensaje}
              </p>
              <button
                type="button"
                onClick={reiniciar}
                className={`${pillClass} self-start border-light/30 text-light hover:border-light`}
                style={{ letterSpacing: "0.09em" }}
              >
                Probar otra web
                <RotateCcw className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </button>
            </div>
          )}

          {estado.fase === "informe" && <Informe informe={estado.informe} onReiniciar={reiniciar} />}
        </div>
      </section>
    </>
  );
}
