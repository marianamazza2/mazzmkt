// Free web auditor: POST /api/auditor with { email, url, privacidad, comercial }
// Analyses the site with analyze-web (copied from mazzmkt-leads, see _lib/analyze-web/ORIGEN.md)
// and returns only what the report shows. No cookies.
// Contacts (22/12/2026): if the visitor accepts the privacy policy, Supabase stores the email, the
// site, whether they accept commercial emails and the date, as /privacidad promises.
// Table and permissions: supabase/auditor_contactos.sql (+ auditor_email_sequence.sql).
// Variables: SUPABASE_URL and SUPABASE_SERVICE_KEY.
// Email 1 of the sequence (23/12/2026): the report goes by email through Resend right away.
// Emails 2 to 4 are sent by api/email-sequence.ts, only with commercial consent.
// If anything fails, the report is still returned and the failure stays in the Vercel logs.
// GET /api/auditor?url=... is kept (no email, nothing saved) for compatibility and tests.
// Limit: 10 analyses per IP per day. The IP is never stored: only a daily fingerprint.

import { createHmac } from "node:crypto";
import { getCache, ipAddress, waitUntil } from "@vercel/functions";
import { analyzeWeb } from "./_lib/analyze-web/analyze-web.js";
import type { ResultadoAnalisisWeb } from "./_lib/analyze-web/analyze-web.js";
import { analizarSeoBasico, type SeoBasico } from "./_lib/seo-basico.js";
import { sendEmail } from "./_lib/email/send.js";
import { renderSequenceEmail } from "./_lib/email/templates.js";
import { unsubscribeUrl } from "./_lib/email/links.js";
import { siteName } from "./_lib/email/contacts.js";
import { supabase, supabaseConfigured } from "./_lib/supabase.js";

export const config = { maxDuration: 30 };

const DAILY_LIMIT = 10;
const ONE_DAY = 24 * 60 * 60;
const MAX_URL = 300;

// One analysis at a time per IP on each instance
const inProgress = new Set<string>();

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
  // The home page is built with JavaScript: its HTML is not enough to call anything missing
  dinamica: boolean;
  /** Basic SEO of the home page; null if it could not be read */
  seo: SeoBasico | null;
  restantes: number;
};

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

// IP fingerprint with a secret key and the date: changes every day and cannot be turned back into the IP
function fingerprint(ip: string) {
  const day = new Date().toISOString().slice(0, 10);
  const secret = process.env.AUDITOR_SECRETO ?? "mazzmkt-auditor";
  return createHmac("sha256", secret).update(`${day}|${ip}`).digest("hex").slice(0, 32);
}

// People type "clinica.com" or "www.clinica.com": we add the protocol ourselves
function normalizeUrl(input: string) {
  const trimmed = input.trim();
  if (!trimmed || trimmed.length > MAX_URL) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withProtocol);
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function toReport(r: ResultadoAnalisisWeb, seo: SeoBasico | null, remaining: number): InformeAuditor {
  const read = r.estado === "completo" || r.estado === "parcial";
  return {
    estado: read ? "ok" : r.estado === "entrada_invalida" ? "entrada_invalida" : "no_disponible",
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
    seo: read ? seo : null,
    restantes: remaining,
  };
}

const VALID_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL = 254;

type Audit = { response: Response; report: InformeAuditor | null };

// Analyses a site applying the daily limit per IP
async function audit(request: Request, url: string): Promise<Audit> {
  const ip = ipAddress(request) ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconocida";
  const key = fingerprint(ip);
  const cache = getCache({ namespace: "auditor" });

  const used = Number((await cache.get(key)) ?? 0);
  if (used >= DAILY_LIMIT) return { response: json({ error: "limite" }, 429), report: null };
  if (inProgress.has(key)) return { response: json({ error: "en_curso" }, 429), report: null };

  inProgress.add(key);
  try {
    // Basic SEO runs in parallel and never breaks the report: if it fails, the report goes without it
    const [result, seo] = await Promise.all([
      analyzeWeb(url, { signal: AbortSignal.timeout(25_000) }),
      analizarSeoBasico(url, AbortSignal.timeout(15_000)).catch((error) => {
        console.error("auditor: basic SEO failed", error);
        return null;
      }),
    ]);
    const read = result.estado === "completo" || result.estado === "parcial";
    // Only sites that could be read count towards the limit
    const total = read ? used + 1 : used;
    if (read) await cache.set(key, total, { ttl: ONE_DAY, name: "" });
    const report = toReport(result, seo, DAILY_LIMIT - total);
    return { response: json(report), report };
  } catch (error) {
    console.error("auditor: unexpected failure", error);
    return { response: json({ error: "fallo" }, 500), report: null };
  } finally {
    inProgress.delete(key);
  }
}

type Contact = { email: string; url: string; commercial: boolean; report: InformeAuditor | null };

// Saves the contact in Supabase and returns its id (null if it could not be saved).
// Never blocks or breaks the report.
async function saveContact(contact: Contact): Promise<string | null> {
  if (!supabaseConfigured()) {
    console.error("auditor: SUPABASE_URL or SUPABASE_SERVICE_KEY missing; the contact was not saved");
    return null;
  }
  const now = new Date().toISOString();
  const r = contact.report;
  try {
    const rows = await supabase<{ id: string }[]>("auditor_contactos?select=id", {
      method: "POST",
      prefer: "return=representation",
      body: {
        email: contact.email,
        web: contact.url,
        privacidad_aceptada_en: now,
        comercial: contact.commercial,
        comercial_fecha: now,
        // What the report said, for the follow-up emails (data about the site, not the person)
        resultado: r
          ? {
              estado: r.estado, web: r.web, movil: r.movil, https: r.https, reserva: r.reserva, plataforma: r.plataforma,
              cta: r.cta, tipo: r.tipo, constructor: r.constructor, anio: r.anio, dinamica: r.dinamica, seo: r.seo,
            }
          : null,
      },
    });
    return rows[0]?.id ?? null;
  } catch (error) {
    console.error("auditor: could not save the contact", error);
    return null;
  }
}

// Email 1: the report, to everyone who asked for it (the form says the email is used to send it).
// Only for sites that could be read; Mariana gets the notice for the others and can write herself.
async function sendReportEmail(contact: Contact, id: string | null) {
  const report = contact.report;
  if (!report || report.estado !== "ok") return;
  const link = id ? unsubscribeUrl(id) : null;
  const email = renderSequenceEmail(1, report, siteName(report, contact.url), link);
  const ok = await sendEmail({ to: contact.email, ...email, ...(link ? { unsubscribeUrl: link } : {}) });
  if (ok && id) {
    await supabase(`auditor_contactos?id=eq.${id}`, {
      method: "PATCH",
      body: { emails_sent: 1, last_email_at: new Date().toISOString() },
    }).catch((error) => console.error("auditor: could not mark email 1 as sent", id, error));
  }
}

async function saveAndSendReport(contact: Contact) {
  const id = await saveContact(contact);
  await sendReportEmail(contact, id);
}

// Notice to Mariana by email (Formspree, the same form as the contact page) for every new contact,
// so she can write the same day. Like saveContact: never blocks or breaks the report.
const FORMSPREE_NOTICE = "https://formspree.io/f/mbdblpjq";
const BOOKING_TEXT: Record<string, string> = { si: "sí", no: "no", dudoso: "no se puede comprobar" };

async function notifyNewContact(contact: Contact) {
  const r = contact.report;
  const yesNo = (v: boolean | null | undefined) => (v == null ? "ND" : v ? "sí" : "no");
  const summary = !r
    ? "No se pudo leer la web."
    : r.estado === "ok"
      ? [
          `Móvil: ${yesNo(r.movil)}`,
          `HTTPS: ${yesNo(r.https)}`,
          `Reserva online: ${r.reserva ? (BOOKING_TEXT[r.reserva] ?? r.reserva) : "ND"}${r.plataforma ? ` (${r.plataforma})` : ""}`,
          `Llamada a la acción: ${yesNo(r.cta)}`,
          `Año visible: ${r.anio ?? "ND"}`,
          `Tipo de web: ${r.tipo ?? "ND"}${r.constructor ? ` (${r.constructor})` : ""}`,
          ...(r.dinamica ? ["Ojo: la web se monta con JavaScript; el análisis puede quedarse corto."] : []),
          ...(r.seo
            ? [
                "",
                "SEO básico:",
                `Título: ${r.seo.titulo ?? "no tiene"}`,
                `Descripción para Google: ${r.seo.descripcion ? `${r.seo.descripcion} caracteres` : "no tiene"}`,
                `Titulares principales (h1): ${r.seo.h1}`,
                `Teléfono: ${yesNo(r.seo.telefono)} · Dirección: ${yesNo(r.seo.direccion)} · Google Maps: ${yesNo(r.seo.mapas)} · Ficha de negocio: ${yesNo(r.seo.ficha)}`,
                ...(r.seo.noindex ? ["Ojo: la web le pide a Google que no la muestre (noindex)."] : []),
              ]
            : ["", "SEO básico: no se pudo leer."]),
        ].join("\n")
      : "No se pudo leer la web.";
  try {
    const res = await fetch(FORMSPREE_NOTICE, {
      method: "POST",
      // The site's origin, like a form submission: without it Formspree may flag it as spam
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Origin: "https://www.mazzmkt.com",
        Referer: "https://www.mazzmkt.com/auditor",
      },
      body: JSON.stringify({
        _subject: `Auditor web: nuevo contacto (${contact.url.replace(/^https?:\/\//, "")})`,
        origen: "Auditor web de mazzmkt.com",
        email: contact.email,
        web: contact.url,
        acepta_comunicaciones_comerciales: contact.commercial ? "sí" : "no",
        resultado: summary,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("auditor: Formspree responded", res.status, await res.text().catch(() => ""));
  } catch (error) {
    console.error("auditor: could not send the notice", error);
  }
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { email?: unknown; url?: unknown; privacidad?: unknown; comercial?: unknown }
    | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > MAX_EMAIL || !VALID_EMAIL.test(email)) return json({ error: "email_invalido" }, 400);
  // Without accepting the policy nothing is analysed or saved (the page does not submit without the box)
  if (body?.privacidad !== true) return json({ error: "privacidad" }, 400);
  const url = normalizeUrl(typeof body?.url === "string" ? body.url : "");
  if (!url) return json({ error: "url_invalida" }, 400);

  const { response, report } = await audit(request, url);
  // The email is saved even if the site could not be read: the person wants help.
  // Not saved when the daily limit was reached (it was saved with the earlier analyses).
  if (response.status !== 429) {
    const contact: Contact = { email, url, commercial: body?.comercial === true, report };
    waitUntil(Promise.all([saveAndSendReport(contact), notifyNewContact(contact)]));
  }
  return response;
}

export async function GET(request: Request) {
  const url = normalizeUrl(new URL(request.url).searchParams.get("url") ?? "");
  if (!url) return json({ error: "url_invalida" }, 400);
  return (await audit(request, url)).response;
}
