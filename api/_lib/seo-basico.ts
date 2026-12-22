// ============================================================================
// Auditor web · SEO básico de la home
// ============================================================================
// Comprobaciones sencillas de lo que Google lee en la página de inicio: título,
// descripción, titular principal, si la web pide no salir en Google y si dice
// dónde está el negocio (dirección, teléfono, Google Maps, ficha de negocio).
//
// No edita la copia de analyze-web (se mantiene en mazzmkt-leads, ver ORIGEN.md):
// solo reutiliza su descarga segura (bloquea destinos internos, limita tamaño y
// redirecciones) y su lector de HTML. Lee el HTML tal como llega, sin ejecutar
// JavaScript: si la web se monta con JavaScript, lo que falta no se da por ausente.

import { parse, type DefaultTreeAdapterTypes } from "parse5";
import { esDinamica } from "./analyze-web/web/detectar-senales.js";
import { descargarDocumento } from "./analyze-web/web/fetch-html.js";
import { analizarHtml } from "./analyze-web/web/parse-html.js";
import { crearTransporteNode, type Transporte } from "./analyze-web/analyze-web.js";

type Nodo = DefaultTreeAdapterTypes.Node;
type Elemento = DefaultTreeAdapterTypes.Element;

export type SeoBasico = {
  /** Título de la pestaña y de Google (<title>), recortado */
  titulo: string | null;
  /** Longitud de la descripción para Google (<meta name="description">), 0 si no hay */
  descripcion: number;
  /** Titulares principales (<h1>) con texto */
  h1: number;
  /** La web le pide a Google que no la muestre (robots noindex) */
  noindex: boolean;
  telefono: boolean;
  direccion: boolean;
  mapas: boolean;
  /** Ficha de negocio para Google (datos estructurados de negocio local) */
  ficha: boolean;
  /** La home se monta con JavaScript: lo que no está en el HTML puede existir */
  dinamica: boolean;
};

const TIPOS_NEGOCIO =
  /(LocalBusiness|Salon|Spa|Clinic|Dentist|Physician|MedicalBusiness|HealthAndBeautyBusiness|Store|ProfessionalService|Restaurant|Hotel)$/;

let transporte: Transporte | null = null;

export async function analizarSeoBasico(url: string, signal?: AbortSignal): Promise<SeoBasico | null> {
  let inicial: URL;
  try {
    inicial = new URL(url);
  } catch {
    return null;
  }
  const r = await descargarDocumento(
    inicial,
    (transporte ??= crearTransporteNode()),
    { maxRedirecciones: 3, timeoutDocumentoMs: 8_000, maxBytes: 1024 * 1024 },
    { total: AbortSignal.timeout(12_000), usuario: signal },
  );
  if (!r.ok) return null;
  return leerSeo(r.html, r.url_final);
}

export function leerSeo(html: string, urlFinal: URL): SeoBasico {
  const doc = analizarHtml(html, urlFinal);
  const extra = { h1: 0, noindex: false, direccion: false, telefono: false, ficha: false };
  recorrer(parse(html), extra);

  const enlaces = doc.enlaces.filter((e) => !e.oculto);
  const titulo = doc.titulo?.replace(/\s+/g, " ").trim() || null;

  return {
    titulo: titulo ? titulo.slice(0, 120) : null,
    descripcion: doc.metaDescripcion?.replace(/\s+/g, " ").trim().length ?? 0,
    h1: extra.h1,
    noindex: extra.noindex,
    telefono: extra.telefono || enlaces.some((e) => e.url.protocol === "tel:"),
    direccion: extra.direccion,
    mapas: enlaces.some((e) => esMapa(e.url)) || doc.iframes.some((i) => esMapa(i.url)),
    ficha: extra.ficha,
    dinamica: esDinamica(doc),
  };
}

// Enlaces o mapas incrustados de Google Maps (también los enlaces cortos que da Google al compartir)
function esMapa(u: URL) {
  const h = u.hostname.replace(/^www\./, "");
  return (
    /^maps\.google\.[a-z.]+$/.test(h) ||
    (/^google\.[a-z.]+$/.test(h) && u.pathname.startsWith("/maps")) ||
    h === "maps.app.goo.gl" ||
    (h === "goo.gl" && u.pathname.startsWith("/maps")) ||
    h === "g.page"
  );
}

type Extra = { h1: number; noindex: boolean; direccion: boolean; telefono: boolean; ficha: boolean };

function recorrer(nodo: Nodo, extra: Extra) {
  if ("tagName" in nodo) {
    const el = nodo as Elemento;
    const attr = (n: string) => el.attrs.find((a) => a.name === n)?.value ?? null;
    if (el.tagName === "h1" && texto(el).trim()) extra.h1 += 1;
    if (el.tagName === "address" && texto(el).trim()) extra.direccion = true;
    if (el.tagName === "meta") {
      const nombre = (attr("name") ?? "").toLowerCase();
      if ((nombre === "robots" || nombre === "googlebot") && /noindex/i.test(attr("content") ?? "")) extra.noindex = true;
    }
    if (el.tagName === "script" && (attr("type") ?? "").toLowerCase() === "application/ld+json") {
      leerJsonLd(texto(el), extra);
      return;
    }
    if (el.tagName === "template") return;
  }
  if ("childNodes" in nodo) for (const hijo of nodo.childNodes) recorrer(hijo, extra);
}

function texto(nodo: Nodo): string {
  if (nodo.nodeName === "#text") return (nodo as DefaultTreeAdapterTypes.TextNode).value;
  if (!("childNodes" in nodo)) return "";
  return nodo.childNodes.map(texto).join("");
}

// Datos estructurados (schema.org): cualquier objeto con tipo de negocio local cuenta como ficha;
// dirección y teléfono cuentan vengan del tipo que vengan (negocio u organización).
function leerJsonLd(json: string, extra: Extra) {
  let datos: unknown;
  try {
    datos = JSON.parse(json);
  } catch {
    return;
  }
  const pendientes: unknown[] = [datos];
  let vistos = 0;
  while (pendientes.length && vistos++ < 500) {
    const v = pendientes.pop();
    if (Array.isArray(v)) {
      pendientes.push(...v);
      continue;
    }
    if (!v || typeof v !== "object") continue;
    const o = v as Record<string, unknown>;
    const tipos = ([] as unknown[]).concat(o["@type"] ?? []).filter((t): t is string => typeof t === "string");
    if (tipos.some((t) => TIPOS_NEGOCIO.test(t))) extra.ficha = true;
    if (o.address) extra.direccion = true;
    if (typeof o.telephone === "string" && o.telephone.trim()) extra.telefono = true;
    for (const valor of Object.values(o)) if (valor && typeof valor === "object") pendientes.push(valor);
  }
}
