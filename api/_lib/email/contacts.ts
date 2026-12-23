// Auditor contacts as stored in Supabase (table auditor_contactos, see supabase/*.sql).
// Existing column names are Spanish and stay as they are; the sequence columns are English.

import type { InformeAuditor } from "../../../src/data/auditor.js";

export type StoredResult = Partial<Omit<InformeAuditor, "restantes">> | null;

export type ContactRow = {
  id: string;
  creado_en: string;
  email: string;
  web: string;
  comercial: boolean;
  resultado: StoredResult;
  emails_sent: number;
};

/**
 * Rebuilds the report from what was stored. Rows saved before 23/12/2026 lack some fields:
 * unknown means "dudoso" and "dynamic site", so nothing is claimed as missing without proof.
 */
export function reportFromStored(r: StoredResult): InformeAuditor | null {
  if (!r || r.estado !== "ok") return null;
  return {
    estado: "ok",
    web: r.web ?? null,
    movil: r.movil ?? null,
    https: r.https ?? null,
    reserva: r.reserva ?? "dudoso",
    plataforma: r.plataforma ?? null,
    cta: r.cta ?? null,
    tipo: r.tipo ?? "dudoso",
    constructor: r.constructor ?? null,
    anio: r.anio ?? null,
    dinamica: r.dinamica ?? true,
    seo: r.seo ?? null,
    restantes: 0,
  };
}

/** The domain shown in subjects and texts, e.g. "minegocio.com" */
export function siteName(report: InformeAuditor | null, url: string) {
  const host = report?.web ?? (() => {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  })();
  return host.replace(/^www\./, "");
}
