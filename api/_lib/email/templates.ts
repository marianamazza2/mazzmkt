// The four auditor emails (task x2, texts approved by Mariana on 23/12/2026,
// estrategia_CRECIMIENTO/entregables/2026-12-23-secuencia-emails-auditor.md).
// Rules: no signature and never Mariana's name (MAZZMKT speaks, in plural); no promises of clients
// or growth; "preparada para el móvil", never "se ve bien". The report points come from the same
// code as the /auditor page, so the email and the page always say the same.

import { puntosDelInforme, type InformeAuditor, type Punto } from "../../../src/data/auditor.js";
import { bookingUrl } from "../../../src/data/booking.js";

export type SequenceStep = 1 | 2 | 3 | 4;

type Rendered = { subject: string; html: string; text: string };

// A block of the email body: a paragraph, a heading or a list of points
type Block =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "points"; items: { title: string; text?: string }[] }
  | { kind: "button"; text: string; href: string }
  | { kind: "link"; before: string; label: string; href: string };

// Email 2 picks the first two points "A mejorar" in this order of importance
const PRIORITY = ["movil", "https", "reserva", "cta", "seo_titulo", "seo_descripcion", "seo_h1", "seo_local", "anio", "tipo"];

const ADVICE: Record<string, string> = {
  movil:
    "La mayoría de la gente te busca desde el móvil. Lo primero es que tu web esté preparada para pantallas pequeñas: textos que se leen sin hacer zoom y botones que se pueden pulsar con el dedo.",
  https:
    "Tu web no usa la conexión segura («https»), y algunos navegadores avisan de que no es segura. Suele arreglarse activando un certificado gratuito desde tu alojamiento.",
  reserva:
    "No hemos visto forma de reservar desde la web. Un botón de reserva visible permite que te pidan cita a cualquier hora, sin esperar a que contestes.",
  cta: "No es fácil saber qué hacer al entrar: llamar, escribir o pedir cita. Un botón claro arriba del todo, y repetido al final, lo pone fácil.",
  seo_titulo:
    "Es lo primero que se lee en Google. Funciona bien así: qué haces, dónde y tu nombre. Por ejemplo, «Centro de estética en Gràcia · Nombre».",
  seo_descripcion:
    "Es el texto debajo del título en Google. Entre 120 y 160 caracteres que cuenten qué haces y por qué elegirte.",
  seo_h1:
    "Tu página de inicio no tiene un titular principal que diga de qué va. A Google y a quien entra les ayuda saberlo en la primera frase.",
  anio: "El año del pie no está al día. Es un detalle pequeño, pero da sensación de web abandonada.",
  tipo: "Tu web está hecha con una plantilla. Funciona, pero cuesta que transmita lo que vale tu negocio. Una web pensada para ti marca la diferencia.",
};

function escape(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// **bold** inside a paragraph
function inline(text: string) {
  return escape(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function plain(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, "$1");
}

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

function renderHtml(blocks: Block[], footer: string) {
  const body = blocks
    .map((b) => {
      switch (b.kind) {
        case "p":
          return `<p style="margin:0 0 16px">${inline(b.text)}</p>`;
        case "h":
          return `<p style="margin:24px 0 8px;font-weight:700">${inline(b.text)}</p>`;
        case "points":
          return `<ul style="margin:0 0 16px;padding-left:20px">${b.items
            .map(
              (i) =>
                `<li style="margin:0 0 8px"><strong>${escape(i.title)}</strong>${i.text ? `<br><span style="color:#444">${escape(i.text)}</span>` : ""}</li>`,
            )
            .join("")}</ul>`;
        case "link":
          return `<p style="margin:0 0 16px">${inline(b.before)}<a href="${escape(b.href)}" style="color:#0b0b0b">${escape(b.label)}</a></p>`;
        case "button":
          return `<p style="margin:24px 0"><a href="${escape(b.href)}" style="display:inline-block;background:#0b0b0b;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:40px;font-weight:600">${escape(b.text)}</a></p>`;
      }
    })
    .join("\n");
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;padding:0;background:#ffffff">
<div style="max-width:560px;margin:0 auto;padding:32px 20px;font-family:${FONT};font-size:15px;line-height:1.6;color:#0b0b0b">
${body}
<p style="margin:32px 0 0;padding-top:16px;border-top:1px solid #e6e4df;font-size:12px;line-height:1.5;color:#85837d">${footer}</p>
</div></body></html>`;
}

function renderText(blocks: Block[], footerText: string) {
  const body = blocks
    .map((b) => {
      switch (b.kind) {
        case "p":
          return plain(b.text);
        case "h":
          return plain(b.text);
        case "points":
          return b.items.map((i) => `- ${i.title}${i.text ? `\n  ${i.text}` : ""}`).join("\n");
        case "link":
          return `${plain(b.before)}${b.label}`;
        case "button":
          return `${b.text}: ${b.href}`;
      }
    })
    .join("\n\n");
  return `${body}\n\n--\n${footerText}`;
}

function footers(commercial: boolean, unsubscribe: string | null) {
  const why = commercial
    ? "Recibes este correo porque analizaste tu web en mazzmkt.com y aceptaste recibir novedades de MAZZMKT."
    : "Recibes este correo porque analizaste tu web en mazzmkt.com y pediste el informe.";
  const html = `MAZZMKT · Barcelona · <a href="https://www.mazzmkt.com" style="color:#85837d">mazzmkt.com</a><br>${why}${
    unsubscribe ? ` <a href="${escape(unsubscribe)}" style="color:#85837d">Darte de baja</a>.` : ""
  }`;
  const text = `MAZZMKT · Barcelona · mazzmkt.com\n${why}${unsubscribe ? `\nDarte de baja: ${unsubscribe}` : ""}`;
  return { html, text };
}

function toPointItems(points: Punto[], withText: boolean) {
  return points.map((p) => ({ title: `${p.etiqueta}: ${p.titular}`, ...(withText ? { text: p.texto } : {}) }));
}

function step1(report: InformeAuditor, site: string): { subject: string; blocks: Block[] } {
  const points = puntosDelInforme(report);
  const good = points.filter((p) => p.veredicto === "bien");
  const improve = points.filter((p) => p.veredicto === "mejorar");
  const unknown = points.filter((p) => p.veredicto === "dudoso");
  const blocks: Block[] = [
    { kind: "p", text: "Hola:" },
    { kind: "p", text: `Aquí tienes el informe de **${site}** que acabas de pedir en mazzmkt.com, para que lo tengas guardado.` },
  ];
  if (good.length) blocks.push({ kind: "h", text: "Lo que está bien" }, { kind: "points", items: toPointItems(good, false) });
  if (improve.length)
    blocks.push({ kind: "h", text: "Lo que se puede mejorar" }, { kind: "points", items: toPointItems(improve, true) });
  if (unknown.length)
    blocks.push({ kind: "h", text: "Lo que no hemos podido comprobar" }, { kind: "points", items: toPointItems(unknown, false) });
  blocks.push({
    kind: "p",
    text: "Es una revisión automática: mira lo que se puede ver desde fuera. Si algo no cuadra con lo que sabes de tu web, respóndenos a este correo y lo miramos.",
  });
  return { subject: `Tu informe de ${site}`, blocks };
}

function step2(report: InformeAuditor, site: string): { subject: string; blocks: Block[] } {
  const improve = puntosDelInforme(report).filter((p) => p.veredicto === "mejorar");
  const top = PRIORITY.map((id) => improve.find((p) => p.id === id)).filter((p): p is Punto => Boolean(p)).slice(0, 2);
  const blocks: Block[] = [{ kind: "p", text: "Hola:" }];
  if (top.length === 0) {
    blocks.push(
      { kind: "p", text: `Hace un par de días analizaste **${site}**. Hemos vuelto a mirar tu informe: tu web está en buena forma en los puntos que revisamos.` },
      {
        kind: "p",
        text: "Si quieres ir un paso más allá, lo siguiente sería medir quién te contacta desde la web o mejorar cómo sales en Google. Si te interesa, respóndenos a este correo y te contamos cómo lo haríamos.",
      },
    );
    return { subject: `Tu web, ${site}, está en buena forma`, blocks };
  }
  blocks.push({
    kind: "p",
    text: `Hace un par de días analizaste **${site}**. Hemos vuelto a mirar tu informe y, si tuviéramos que comenzar por algo, comenzaríamos por esto:`,
  });
  for (const p of top) {
    // Use the report's own explanation where the generic advice could be inaccurate: "noindex" is a
    // different problem from a short title, and "Tu negocio en Google" may miss only one of three things
    const specific = (p.id === "seo_titulo" && report.seo?.noindex) || p.id === "seo_local";
    const advice = specific ? p.texto : (ADVICE[p.id] ?? p.texto);
    blocks.push({ kind: "h", text: `${p.etiqueta}: ${p.titular}` }, { kind: "p", text: advice });
  }
  blocks.push({
    kind: "p",
    text: "Muchos de estos cambios los puedes hacer tú o quien lleve tu web. Si prefieres que lo hagamos nosotros, respóndenos a este correo y te contamos cómo lo haríamos.",
  });
  return { subject: `Lo primero que cambiaríamos en ${site}`, blocks };
}

function step3(site: string): { subject: string; blocks: Block[] } {
  return {
    subject: "Cómo trabajamos en MAZZMKT",
    blocks: [
      { kind: "p", text: "Hola:" },
      { kind: "p", text: `Te escribimos porque analizaste ${site} con nuestro auditor.` },
      {
        kind: "p",
        text: "En MAZZMKT hacemos webs, marcas y campañas pensadas para que tus clientes te encuentren, entiendan qué haces y te contacten fácilmente, no solo para que queden bonitas. Trabajamos con negocios como centros de estética, inmobiliarias, estudios de arquitectura y empresarias con su propio proyecto.",
      },
      { kind: "link", before: "Puedes ver algunos trabajos aquí: ", label: "mazzmkt.com/proyectos", href: "https://www.mazzmkt.com/proyectos" },
    ],
  };
}

function step4(site: string): { subject: string; blocks: Block[] } {
  return {
    subject: `¿Hablamos 30 minutos sobre ${site}?`,
    blocks: [
      { kind: "p", text: "Hola:" },
      {
        kind: "p",
        text: `Si quieres, vemos el análisis de ${site} en una videollamada de 30 minutos: repasamos tu informe, nos cuentas qué necesita tu negocio y te decimos por dónde comenzaríamos. Sin compromiso, y si después quieres avanzar, te preparamos una propuesta.`,
      },
      { kind: "button", text: "Reservar llamada", href: bookingUrl },
      { kind: "p", text: "Si ahora no es el momento, no pasa nada: el informe sigue siendo tuyo." },
    ],
  };
}

/**
 * Builds one email of the sequence. `site` is the analysed domain (e.g. "minegocio.com").
 * Steps 2 to 4 are commercial: callers only send them with consent and an unsubscribe link.
 */
export function renderSequenceEmail(
  step: SequenceStep,
  report: InformeAuditor,
  site: string,
  unsubscribe: string | null,
): Rendered {
  const { subject, blocks } =
    step === 1 ? step1(report, site) : step === 2 ? step2(report, site) : step === 3 ? step3(site) : step4(site);
  const footer = footers(step !== 1, unsubscribe);
  return { subject, html: renderHtml(blocks, footer.html), text: renderText(blocks, footer.text) };
}
