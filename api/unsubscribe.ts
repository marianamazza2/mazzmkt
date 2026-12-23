// Unsubscribe from MAZZMKT emails: /api/unsubscribe?id=<contact id>&t=<signature>
// GET shows a confirmation button (so link scanners that open every link don't unsubscribe anyone);
// POST unsubscribes. Email clients' one-click button (List-Unsubscribe-Post) also sends a POST.
// Unsubscribing withdraws commercial consent for every analysis made with that email.

import { validUnsubscribeToken } from "./_lib/email/links.js";
import { supabase } from "./_lib/supabase.js";

function page(title: string, body: string, status = 200) {
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${title} · MAZZMKT</title></head>
<body style="margin:0;background:#0b0b0b;color:#f0efec;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif">
<main style="max-width:520px;margin:0 auto;padding:80px 24px;line-height:1.6">
<p style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#85837d;margin:0 0 16px">MAZZMKT</p>
<h1 style="font-size:28px;margin:0 0 16px">${title}</h1>
${body}
</main></body></html>`;
  return new Response(html, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

const invalid = () =>
  page(
    "Enlace no válido",
    `<p>Este enlace de baja no es válido o está incompleto. Escríbenos a <a href="mailto:hola@mazzmkt.com" style="color:#f0efec">hola@mazzmkt.com</a> y te damos de baja nosotros.</p>`,
    400,
  );

function params(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get("id") ?? "";
  const token = url.searchParams.get("t") ?? "";
  return { id, token, valid: /^[0-9a-f-]{36}$/i.test(id) && validUnsubscribeToken(id, token) };
}

export async function GET(request: Request) {
  const { id, token, valid } = params(request);
  if (!valid) return invalid();
  const action = `/api/unsubscribe?id=${encodeURIComponent(id)}&t=${encodeURIComponent(token)}`;
  return page(
    "Darte de baja",
    `<p>Si confirmas, no te enviaremos más correos de MAZZMKT.</p>
<form method="post" action="${action}"><button type="submit" style="margin-top:16px;background:#f0efec;color:#0b0b0b;border:0;border-radius:40px;padding:14px 26px;font:inherit;font-weight:600;cursor:pointer">Confirmar la baja</button></form>`,
  );
}

export async function POST(request: Request) {
  const { id, valid } = params(request);
  if (!valid) return invalid();
  try {
    const rows = await supabase<{ email: string }[]>(`auditor_contactos?select=email&id=eq.${id}`);
    const email = rows[0]?.email;
    if (email) {
      await supabase(`auditor_contactos?email=eq.${encodeURIComponent(email)}`, {
        method: "PATCH",
        body: { comercial: false, unsubscribed_at: new Date().toISOString() },
      });
    }
  } catch (error) {
    console.error("unsubscribe: could not save", id, error);
    return page(
      "No hemos podido darte de baja",
      `<p>Algo ha fallado por nuestra parte. Escríbenos a <a href="mailto:hola@mazzmkt.com" style="color:#f0efec">hola@mazzmkt.com</a> y te damos de baja nosotros.</p>`,
      500,
    );
  }
  return page("Listo", "<p>Te hemos dado de baja. No te enviaremos más correos de MAZZMKT.</p>");
}
