import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { HelmetProvider } from "react-helmet-async";
import { createAppRouter } from "./router";
// Tipografías servidas desde la propia web (antes, Google Fonts): sin ir a otro servidor antes de pintar.
// Cada archivo lleva su rango de caracteres, así que el navegador solo descarga los que usa la página.
import "@fontsource-variable/dm-sans/opsz.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/inter-tight/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./styles/globals.css";

const router = createAppRouter();
const rootElement = document.getElementById("root")!;
const app = (
  <HelmetProvider>
    <RouterProvider router={router} />
  </HelmetProvider>
);

// Las páginas prerenderizadas ya traen el HTML: se carga la ruta y se hidrata.
// La 404 (404.html, servida en cualquier dirección que no existe) se monta desde cero,
// porque su HTML genérico no coincide con cada dirección (p. ej. el menú activo).
if (rootElement.hasChildNodes() && !("notFound" in rootElement.dataset)) {
  // Con `ssr` marcado, el router pinta el mismo árbol que en el prerender
  // (sin el Suspense de cliente) y no repite la carga al montar.
  router.ssr = { manifest: undefined };
  router.load().then(() => ReactDOM.hydrateRoot(rootElement, app));
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
