// Medición de la web: Google Analytics 4 y Microsoft Clarity.
//
// Consentimiento (17/12, tarea v4): nada se carga hasta que la persona acepta las cookies analíticas
// en el banner (components/ui/cookie-banner.tsx). Además, GA4 funciona con Consent Mode v2: el valor por
// defecto es «denied» para todo, y al aceptar solo pasa a «granted» analytics_storage. Los tres de
// publicidad (ad_storage, ad_user_data, ad_personalization) siguen en «denied»: el banner no tiene una
// categoría de publicidad. Si algún día se miden conversiones de anuncios, hay que añadir esa categoría
// al banner y a la política de cookies, y pasarlos a «granted» solo con ese permiso.
//
// Eventos: todos pasan por trackEvent, que añade la ruta (`pagina`). Nunca se envían datos personales
// (nombre, email, teléfono ni mensaje). Eventos clave hoy: formulario_enviado y whatsapp_click.
// Preparados para después, con trackEvent: llamada_reservada, auditoria_completada y demo_probada.

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    clarity: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

const GA_ID = "G-HHGW5C4PSN";
const CLARITY_ID = "wtm7mpy3hg";

export function loadGA4() {
  if (document.getElementById("ga4-script")) return;

  window.dataLayer = window.dataLayer || [];
  // GA4 requires Arguments objects in dataLayer, not plain arrays
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  // Consent Mode v2: primero todo denegado, y solo después lo que la persona ha aceptado
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("consent", "update", { analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.id = "ga4-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

export function loadClarity() {
  if (document.getElementById("clarity-script")) return;

  window.clarity = window.clarity || function (...args) {
    (window.clarity.q = window.clarity.q || []).push(args);
  };

  const script = document.createElement("script");
  script.id = "clarity-script";
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.appendChild(script);
}

// Solo se llama cuando la persona ha aceptado las cookies analíticas
export function loadAnalytics() {
  loadGA4();
  loadClarity();
}

type EventParams = Record<string, string | number | boolean | undefined>;

/**
 * Envía un evento a GA4 con la ruta actual en `pagina`.
 * Sin consentimiento, GA4 no está cargado y el evento no sale.
 * No pases nunca datos personales en los parámetros.
 */
export function trackEvent(eventName: string, params: EventParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, { pagina: window.location.pathname, ...params });
}

const WHATSAPP_LINK = /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i;

// Dónde está el enlace: el atributo data-ubicacion más cercano o, si no hay, la zona de la página
function ubicacionDe(link: HTMLElement) {
  const marcado = link.closest<HTMLElement>("[data-ubicacion]")?.dataset.ubicacion;
  if (marcado) return marcado;
  if (link.closest("header")) return "cabecera";
  if (link.closest("footer")) return "pie";
  return "contenido";
}

/**
 * whatsapp_click en cualquier enlace a WhatsApp (wa.me o api.whatsapp.com) de la web, también en los
 * que se añadan más adelante. Se instala una vez, en la raíz (routes/__root.tsx).
 */
export function installWhatsappTracking() {
  const onClick = (event: MouseEvent) => {
    const link = (event.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>("a[href]");
    if (!link || !WHATSAPP_LINK.test(link.href)) return;
    trackEvent("whatsapp_click", { ubicacion: ubicacionDe(link) });
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}
