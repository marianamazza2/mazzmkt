// Genera un HTML por ruta a partir del build de cliente (dist) y el de servidor (dist-ssr),
// y el sitemap.xml con esas mismas rutas.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const template = readFileSync(join(dist, "index.html"), "utf8");
const manifest = JSON.parse(readFileSync(join(dist, ".vite", "manifest.json"), "utf8"));

// Archivo de cada ruta en src/routes (la 404 no tiene trozo propio)
function routeSource(route) {
  if (route === "/") return "src/routes/index.tsx";
  if (route.startsWith("/proyectos/")) return "src/routes/proyectos/$slug.tsx";
  if (route === "/servicios" || route === "/proyectos") return `src/routes${route}/index.tsx`;
  return `src/routes${route}.tsx`;
}

// Trozos de JS de la página (y los que importa), para precargarlos junto al JS principal
function pagePreloads(route) {
  const files = new Set();
  const visit = (key) => {
    const entry = manifest[key];
    if (!entry || entry.isEntry || files.has(entry.file)) return;
    files.add(entry.file);
    (entry.imports ?? []).forEach(visit);
  };
  visit(`${routeSource(route)}?tsr-split=component`);
  return [...files].map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`);
}
const { render, routes } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);

// Sin el título y la descripción genéricos: cada página trae los suyos
const base = template
  .replace(/\s*<title>[\s\S]*?<\/title>/, "")
  .replace(/\s*<meta name="description"[^>]*>/, "");

for (const route of routes) {
  const rendered = await render(route);
  // React añade al principio las precargas de imágenes; van en <head>, no dentro de #root,
  // o la hidratación no coincide con el HTML.
  const preloads = rendered.html.match(/^(<link [^>]*\/>)+/)?.[0] ?? "";
  const html = rendered.html.slice(preloads.length);
  const head = [rendered.head, preloads, ...pagePreloads(route)].filter(Boolean).join("\n    ");
  const page = base
    .replace("</head>", `    ${head}\n  </head>`)
    // La 404 se sirve en cualquier dirección: se marca para montarla de nuevo en vez de hidratarla
    .replace('<div id="root"></div>', `<div id="root"${route === "/404" ? " data-not-found" : ""}>${html}</div>`);
  const file = route === "/" ? join(dist, "index.html") : join(dist, `${route.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page);
  console.log(`prerender ${route} → ${file.replace(dist, "dist")}`);
}

// Mapa del sitio con las mismas rutas del prerender (menos la 404), siempre con www
const SITE_URL = "https://www.mazzmkt.com";
// Fecha del último cambio de cada página: el último commit que tocó su archivo o sus datos.
// Sin historial de git (o sin commits de ese archivo), la dirección va sin fecha: mejor nada que una fecha falsa.
function lastmod(route) {
  const files = [routeSource(route)];
  if (route.startsWith("/proyectos/")) files.push("src/data/projects.ts");
  const data = { "/servicios": "src/data/services.ts", "/productos/recepcionista-ia": "src/data/receptionist-page.ts" }[route]
    ?? (route.startsWith("/servicios/") ? `src/data/${route.split("/")[2]}-page.ts` : null);
  if (data) files.push(data);
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files], { cwd: root, encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}
// Fuera del sitemap: la 404 y las páginas legales, que llevan noindex
const NOINDEX = ["/404", "/privacidad", "/aviso-legal", "/cookies"];
const urls = routes
  .filter((route) => !NOINDEX.includes(route))
  .map((route) => {
    const date = lastmod(route);
    return `  <url>\n    <loc>${SITE_URL}${route}</loc>${date ? `\n    <lastmod>${date}</lastmod>` : ""}\n  </url>`;
  })
  .join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
console.log(`sitemap ${routes.length - NOINDEX.length} direcciones → dist/sitemap.xml`);

rmSync(ssrDir, { recursive: true, force: true });
// El manifiesto solo sirve para el build: no se publica
rmSync(join(dist, ".vite"), { recursive: true, force: true });
