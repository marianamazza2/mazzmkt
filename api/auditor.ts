// Auditor web gratuito: POST /api/auditor con { email, url, privacidad, comercial }
// Analiza la web con analyze-web (copiado de mazzmkt-leads, ver _lib/analyze-web/ORIGEN.md)
// y devuelve solo lo que pinta el informe. Sin cookies.
// Contactos (22/12/2026): si la persona acepta la política de privacidad, se guardan en Supabase
// el correo, la web, si acepta comunicaciones comerciales y la fecha, como promete /privacidad.
// Tabla y permisos: supabase/auditor_contactos.sql. Variables: SUPABASE_URL y SUPABASE_SERVICE_KEY.
// Si faltan o Supabase falla, el informe se entrega igual y el fallo queda en los logs de Vercel.
// GET /api/auditor?url=... se mantiene (sin email ni guardado) por compatibilidad.
// Límite: 10 auditorías por IP al día. La IP nunca se guarda: solo una huella diaria.

import { createHmac } from "node:crypto";
import { getCache, ipAddress, waitUntil } from "@vercel/functions";
import { analyzeWeb } from "./_lib/analyze-web/analyze-web.js";
import type { ResultadoAnalisisWeb } from "./_lib/analyze-web/analyze-web.js";
import { analizarSeoBasico, type SeoBasico } from "./_lib/seo-basico.js";

export const config = { maxDuration: 30 };

const LIMITE_DIARIO = 10;
const UN_DIA = 24 * 60 * 60;
const MAX_URL = 300;

// Una auditoría a la vez por IP en cada instancia
const enCurso = new Set<string>();

export type InformeAuditor = {
  estado: "ok" | "no_disponible" | "entrada_invalida";
  web: string | null;
  movil: boolean | null;
  https: boolean | null;
  reserva: ResultadoAnalisisWeb["reserva_online"];
  plataforma: string | null;
  cta: boolean | null;
  tipo: ResultadoAnalisisWeb["tipo_web"];
  constructor: string | null;
  anio: number | null;
  // La home se monta con JavaScript: su HTML no basta para dar por ausente nada
  dinamica: boolean;
  /** SEO básico de la home; null si no se pudo leer */
  seo: SeoBasico | null;
  restantes: number;
};

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

// Huella de la IP con una clave secreta y la fecha: cambia cada día y no permite recuperar la IP
function huella(ip: string) {
  const dia = new Date().toISOString().slice(0, 10);
  const secreto = process.env.AUDITOR_SECRETO ?? "mazzmkt-auditor";
  return createHmac("sha256", secreto).update(`${dia}|${ip}`).digest("hex").slice(0, 32);
}

// La gente escribe "clinica.com" o "www.clinica.com": añadimos el protocolo nosotros
function normalizarUrl(texto: string) {
  const limpio = texto.trim();
  if (!limpio || limpio.length > MAX_URL) return null;
  const conProtocolo = /^https?:\/\//i.test(limpio) ? limpio : `https://${limpio}`;
  try {
    const url = new URL(conProtocolo);
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function aInforme(r: ResultadoAnalisisWeb, seo: SeoBasico | null, restantes: number): InformeAuditor {
  const leida = r.estado === "completo" || r.estado === "parcial";
  return {
    estado: leida ? "ok" : r.estado === "entrada_invalida" ? "entrada_invalida" : "no_disponible",
    web: r.url_final ? new URL(r.url_final).hostname : null,
    movil: r.responsive,
    https: r.https,
    reserva: r.reserva_online,
    plataforma: r.plataforma_reserva,
    cta: r.cta_html,
    tipo: r.tipo_web,
    constructor: r.tema_wordpress ? `wordpress:${r.tema_wordpress}` : r.constructor_web,
    anio: r.copyright_anio,
    dinamica: r.limitaciones.includes("contenido_dinamico"),
    seo: leida ? seo : null,
    restantes,
  };
}

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL = 254;

type Auditoria = { respuesta: Response; informe: InformeAuditor | null };

// Analiza una web aplicando el límite diario por IP
async function auditar(request: Request, url: string): Promise<Auditoria> {
  const ip = ipAddress(request) ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconocida";
  const clave = huella(ip);
  const cache = getCache({ namespace: "auditor" });

  const usadas = Number((await cache.get(clave)) ?? 0);
  if (usadas >= LIMITE_DIARIO) return { respuesta: json({ error: "limite" }, 429), informe: null };
  if (enCurso.has(clave)) return { respuesta: json({ error: "en_curso" }, 429), informe: null };

  enCurso.add(clave);
  try {
    // El SEO básico va en paralelo y nunca tumba el informe: si falla, sale sin ese bloque
    const [resultado, seo] = await Promise.all([
      analyzeWeb(url, { signal: AbortSignal.timeout(25_000) }),
      analizarSeoBasico(url, AbortSignal.timeout(15_000)).catch((error) => {
        console.error("auditor: fallo en el SEO básico", error);
        return null;
      }),
    ]);
    const leida = resultado.estado === "completo" || resultado.estado === "parcial";
    // Solo cuentan las webs que se han podido leer
    const total = leida ? usadas + 1 : usadas;
    if (leida) await cache.set(clave, total, { ttl: UN_DIA, name: "" });
    const informe = aInforme(resultado, seo, LIMITE_DIARIO - total);
    return { respuesta: json(informe), informe };
  } catch (error) {
    console.error("auditor: fallo inesperado", error);
    return { respuesta: json({ error: "fallo" }, 500), informe: null };
  } finally {
    enCurso.delete(clave);
  }
}

// Guarda el contacto en Supabase (API REST, sin dependencias). Nunca bloquea ni rompe el informe.
async function guardarContacto(datos: { email: string; url: string; comercial: boolean; informe: InformeAuditor | null }) {
  const base = process.env.SUPABASE_URL;
  const clave = process.env.SUPABASE_SERVICE_KEY;
  if (!base || !clave) {
    console.error("auditor: faltan SUPABASE_URL o SUPABASE_SERVICE_KEY; el contacto no se ha guardado");
    return;
  }
  const ahora = new Date().toISOString();
  const i = datos.informe;
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/rest/v1/auditor_contactos`, {
      method: "POST",
      headers: {
        apikey: clave,
        Authorization: `Bearer ${clave}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        email: datos.email,
        web: datos.url,
        privacidad_aceptada_en: ahora,
        comercial: datos.comercial,
        comercial_fecha: ahora,
        // Lo que dijo el informe, para preparar el seguimiento (datos de la web, no de la persona)
        resultado: i ? { estado: i.estado, web: i.web, movil: i.movil, https: i.https, reserva: i.reserva, plataforma: i.plataforma, cta: i.cta, anio: i.anio, seo: i.seo } : null,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("auditor: Supabase respondió", res.status, await res.text().catch(() => ""));
  } catch (error) {
    console.error("auditor: no se pudo guardar el contacto", error);
  }
}

// Aviso a Mariana por email (Formspree, el mismo que el formulario de contacto) de cada contacto nuevo,
// para poder escribirle el mismo día. Como guardarContacto: nunca bloquea ni rompe el informe.
const FORMSPREE_AVISO = "https://formspree.io/f/mbdblpjq";
const TEXTO_RESERVA: Record<string, string> = { si: "sí", no: "no", dudoso: "no se puede comprobar" };

async function avisarContacto(datos: { email: string; url: string; comercial: boolean; informe: InformeAuditor | null }) {
  const i = datos.informe;
  const sino = (v: boolean | null | undefined) => (v == null ? "ND" : v ? "sí" : "no");
  const resumen = !i
    ? "No se pudo leer la web."
    : i.estado === "ok"
      ? [
          `Móvil: ${sino(i.movil)}`,
          `HTTPS: ${sino(i.https)}`,
          `Reserva online: ${i.reserva ? (TEXTO_RESERVA[i.reserva] ?? i.reserva) : "ND"}${i.plataforma ? ` (${i.plataforma})` : ""}`,
          `Llamada a la acción: ${sino(i.cta)}`,
          `Año visible: ${i.anio ?? "ND"}`,
          `Tipo de web: ${i.tipo ?? "ND"}${i.constructor ? ` (${i.constructor})` : ""}`,
          ...(i.dinamica ? ["Ojo: la web se monta con JavaScript; el análisis puede quedarse corto."] : []),
          ...(i.seo
            ? [
                "",
                "SEO básico:",
                `Título: ${i.seo.titulo ?? "no tiene"}`,
                `Descripción para Google: ${i.seo.descripcion ? `${i.seo.descripcion} caracteres` : "no tiene"}`,
                `Titulares principales (h1): ${i.seo.h1}`,
                `Teléfono: ${sino(i.seo.telefono)} · Dirección: ${sino(i.seo.direccion)} · Google Maps: ${sino(i.seo.mapas)} · Ficha de negocio: ${sino(i.seo.ficha)}`,
                ...(i.seo.noindex ? ["Ojo: la web le pide a Google que no la muestre (noindex)."] : []),
              ]
            : ["", "SEO básico: no se pudo leer."]),
        ].join("\n")
      : "No se pudo leer la web.";
  try {
    const res = await fetch(FORMSPREE_AVISO, {
      method: "POST",
      // Origen de la web, como un envío del formulario: sin él Formspree puede tomarlo por spam
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Origin: "https://www.mazzmkt.com",
        Referer: "https://www.mazzmkt.com/auditor",
      },
      body: JSON.stringify({
        _subject: `Auditor web: nuevo contacto (${datos.url.replace(/^https?:\/\//, "")})`,
        origen: "Auditor web de mazzmkt.com",
        email: datos.email,
        web: datos.url,
        acepta_comunicaciones_comerciales: datos.comercial ? "sí" : "no",
        resultado: resumen,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("auditor: Formspree respondió", res.status, await res.text().catch(() => ""));
  } catch (error) {
    console.error("auditor: no se pudo enviar el aviso", error);
  }
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { email?: unknown; url?: unknown; privacidad?: unknown; comercial?: unknown }
    | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > MAX_EMAIL || !EMAIL_VALIDO.test(email)) return json({ error: "email_invalido" }, 400);
  // Sin aceptar la política no se analiza ni se guarda nada (la página no deja enviar sin la casilla)
  if (body?.privacidad !== true) return json({ error: "privacidad" }, 400);
  const url = normalizarUrl(typeof body?.url === "string" ? body.url : "");
  if (!url) return json({ error: "url_invalida" }, 400);

  const { respuesta, informe } = await auditar(request, url);
  // El correo se guarda aunque la web no se haya podido leer: la persona quiere que la ayudemos.
  // No se guarda si ha llegado al límite diario (ya se guardó en sus análisis anteriores).
  if (respuesta.status !== 429) {
    const contacto = { email, url, comercial: body?.comercial === true, informe };
    waitUntil(Promise.all([guardarContacto(contacto), avisarContacto(contacto)]));
  }
  return respuesta;
}

export async function GET(request: Request) {
  const url = normalizarUrl(new URL(request.url).searchParams.get("url") ?? "");
  if (!url) return json({ error: "url_invalida" }, 400);
  return (await auditar(request, url)).respuesta;
}
