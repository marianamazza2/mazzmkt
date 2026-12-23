// Minimal Supabase REST client for the server (service key, bypasses RLS). No dependencies.
// Variables: SUPABASE_URL (https://<ref>.supabase.co) and SUPABASE_SERVICE_KEY, only in Vercel.

export function supabaseConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY);
}

/**
 * Calls the REST API. `path` starts after /rest/v1/, e.g. "auditor_contactos?id=eq.123".
 * Returns the parsed JSON (or null for empty bodies). Throws on HTTP errors.
 */
export async function supabase<T = unknown>(
  path: string,
  init: { method?: string; body?: unknown; prefer?: string } = {},
): Promise<T> {
  const base = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!base || !key) throw new Error("SUPABASE_URL or SUPABASE_SERVICE_KEY missing");
  const headers: Record<string, string> = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
  if (init.prefer) headers.Prefer = init.prefer;
  const res = await fetch(`${base.replace(/\/$/, "")}/rest/v1/${path}`, {
    method: init.method ?? "GET",
    headers,
    ...(init.body === undefined ? {} : { body: JSON.stringify(init.body) }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text().catch(() => "")}`);
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}
