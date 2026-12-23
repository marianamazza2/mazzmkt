// Site measurement: Google Analytics 4 and Microsoft Clarity.
//
// Consent (17/12, task v4): nothing loads until the visitor accepts analytics cookies in the banner
// (components/ui/cookie-banner.tsx). GA4 also runs with Consent Mode v2: everything defaults to "denied",
// and accepting only grants analytics_storage. The three advertising signals (ad_storage, ad_user_data,
// ad_personalization) stay "denied": the banner has no advertising category. If ad conversions are ever
// measured, add that category to the banner and the cookie policy, and grant them only with that consent.
//
// Events: all go through trackEvent, which adds the route (`pagina`). Never send personal data
// (name, email, phone or message). Key events today: formulario_enviado, whatsapp_click and
// reservar_llamada_click. Ready for later, with trackEvent: auditoria_completada and demo_probada.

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
  // Consent Mode v2: deny everything first, then grant only what the visitor accepted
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

// Only called once the visitor has accepted analytics cookies
export function loadAnalytics() {
  loadGA4();
  loadClarity();
}

type EventParams = Record<string, string | number | boolean | undefined>;

/**
 * Sends a GA4 event with the current route in `pagina`.
 * Without consent GA4 is not loaded, so the event is not sent.
 * Never pass personal data in the params.
 */
export function trackEvent(eventName: string, params: EventParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, { pagina: window.location.pathname, ...params });
}

// Outbound links measured as events: WhatsApp chats and the Calendly booking page
const LINK_EVENTS: { pattern: RegExp; event: string }[] = [
  { pattern: /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i, event: "whatsapp_click" },
  { pattern: /^https?:\/\/(www\.)?calendly\.com\//i, event: "reservar_llamada_click" },
];

// Where the link sits: the closest data-ubicacion attribute or, failing that, the page area
function locationOf(link: HTMLElement) {
  const tagged = link.closest<HTMLElement>("[data-ubicacion]")?.dataset.ubicacion;
  if (tagged) return tagged;
  if (link.closest("header")) return "cabecera";
  if (link.closest("footer")) return "pie";
  return "contenido";
}

/**
 * Sends whatsapp_click or reservar_llamada_click for any matching link on the site, including links
 * added later. reservar_llamada_click counts clicks on "Reservar llamada", not confirmed bookings:
 * those are in Calendly. Installed once, in the root (routes/__root.tsx).
 */
export function installLinkTracking() {
  const onClick = (event: MouseEvent) => {
    const link = (event.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>("a[href]");
    if (!link) return;
    const match = LINK_EVENTS.find(({ pattern }) => pattern.test(link.href));
    if (match) trackEvent(match.event, { ubicacion: locationOf(link) });
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}
