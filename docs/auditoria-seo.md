# Auditoría SEO de mazzmkt.com

Fecha: 4 de diciembre de 2026. Rama: `claude/fase3-desarrollo-web`.

Cómo se ha hecho: se compiló la web (`npm run build`), que genera un HTML por página, y se analizó ese HTML con un script, que es lo que recibe Google en su primera lectura. Se revisaron las 32 páginas (31 del sitemap más la 404), y además la web publicada (redirecciones, sitemap y respuesta 404).

---

## 1. Qué hacer primero (resumen)

| Prioridad | Problema | Páginas | Impacto |
|---|---|---|---|
| 🔴 1 | Las respuestas de las FAQs y los textos de los proyectos **no están en el HTML**: solo aparecen al abrir el acordeón | FAQs, 15 proyectos | Google no lee ese texto. Es el mayor fallo |
| 🔴 2 | La home se presenta como **«Digital Studio»** en el título y la descripción | Home | Contradice «Soluciones digitales» y es lo que se ve en Google |
| 🔴 3 | **Todas las imágenes se precargan** a la vez (15 en la home, hasta 23 en un proyecto) y ninguna tiene ancho y alto | Home, Proyectos, 15 proyectos | Carga lenta (LCP) y saltos de diseño (CLS), que cuentan para el ranking |
| 🔴 4 | El texto alternativo de las galerías es genérico: «Mía, imagen 1» | 15 proyectos (unas 180 imágenes) | Se pierde Google Imágenes y accesibilidad |
| 🟠 5 | H1 sin palabras clave: «Branding», «Publicidad», «MAZZMKT/Contacto»… | Casi todas | El H1 es la señal de tema más fuerte de la página |
| 🟠 6 | Jerarquía de H rota en varias páginas (H2 duplicados, saltos de H1 a H3, H3 repetidos) | Home, Proyectos, Branding, FAQs | Estructura confusa para Google |
| 🟠 7 | Fichas de proyecto pobres: ~20 palabras visibles, título solo con el nombre, imagen social genérica, El Calambrito sin descripción | 15 proyectos | No posicionan por nada |
| 🟠 8 | Una imagen de 2,9 MB y 20 archivos con espacios, «·» y «@3x» en el nombre | Gallego Prada, Group Casas, Laura Serafini | Peso y URLs de imagen poco legibles |
| 🟡 9 | Datos estructurados incompletos (sin migas, sin teléfono ni correo en la empresa) | Todas | Menos resultados enriquecidos |
| 🟡 10 | FAQs con textos de otra variante del español y de servicios que ya no existen (SEO, redes, Analytics) | FAQs | Incoherencia y señales de tema equivocadas |
| 🟡 11 | Páginas con poco texto: Contacto (50 palabras), Proyectos (89), Servicios (146) | 3 | Poco contenido que posicionar |
| 🟡 12 | Detalles técnicos: barra final duplicada, descripciones largas, imagen social en WebP, sitemap sin fechas | Varias | Pulido |

---

## 2. Lo que ya está bien

- Cada página se genera como HTML completo (prerender): Google ve el contenido sin ejecutar JavaScript, salvo lo que está dentro de acordeones cerrados (ver problema 1).
- Título y descripción propios en todas las páginas, **sin duplicados** entre ellas.
- Canonical en todas las páginas indexables, siempre con `www` y sin barra final.
- `mazzmkt.com` redirige a `www.mazzmkt.com` con 308. Las direcciones antiguas (`/sobre-mi`, `/servicios/growth-marketing`…) redirigen con 301.
- Las páginas legales y la 404 llevan `noindex, follow`, y una dirección inexistente devuelve un 404 real.
- `robots.txt` correcto y con el sitemap. El sitemap se genera solo con las mismas rutas del prerender.
- Un solo H1 por página en todas.
- Open Graph y Twitter Card en todas las páginas, con `og:locale es_ES`.
- Datos estructurados: `ProfessionalService` en todas, `WebSite` en la home, `Service` en cada servicio y en Tiqsi, `CreativeWork` en cada proyecto y `FAQPage` en FAQs. Todos con JSON válido.
- Todas las imágenes tienen atributo `alt` (ninguna sin él). El logo es un SVG con `aria-label`.
- Imágenes en WebP y fuentes cargadas sin bloquear la primera pintura.
- Las páginas de servicio tienen buen volumen de texto (600 a 830 palabras).

---

## 3. Problemas en detalle y cómo arreglarlos

### 🔴 1. Texto escondido en acordeones

**Qué pasa.** En `src/routes/faqs.tsx` (línea 538) y en `src/routes/proyectos/$slug.tsx` (línea 364) el contenido se pinta con `{isOpen && (...)}`. Si el acordeón está cerrado, el texto **no existe** en el HTML.

Comprobado en el HTML generado:
- FAQs: las 38 respuestas no están en la página; solo aparecen dentro del JSON-LD. Google exige que el contenido del `FAQPage` sea visible, así que además el schema queda inválido a sus ojos.
- Proyectos: la descripción, «El punto de partida» y «El proceso» no están. Cada ficha tiene unas 20 palabras visibles.

**Cómo se arregla.** Que el contenido esté siempre en el HTML y solo se oculte visualmente:
1. Quitar el `{isOpen && ...}` y renderizar siempre el bloque.
2. Ocultarlo con CSS cuando esté cerrado (por ejemplo la técnica `grid-template-rows: 0fr → 1fr`, que además anima la apertura) o con el atributo `hidden="until-found"`, que permite que Google y la búsqueda del navegador lo encuentren.
3. Mantener `aria-expanded` en el botón y `aria-controls` apuntando al bloque.

**Cuándo está hecho.** Al compilar, `grep -c "Sí. Para reservar tu lugar" dist/faqs.html` devuelve 2 (respuesta visible + JSON-LD) y la ficha de Aromas Andru pasa de 20 a más de 100 palabras.

### 🔴 2. «Digital Studio» en la home

**Qué pasa.** En `src/routes/index.tsx`:
- Título actual: `MAZZMKT | Digital Studio Barcelona`
- Descripción actual (167 caracteres, se corta en Google): `Digital Studio en Barcelona. Diseñamos webs…`

Y en `index.html` el título por defecto es `MAZZMKT | Estrategia & Creatividad`.

**Propuesta.**
- Título (54): `MAZZMKT | Soluciones digitales en Barcelona: webs y marcas`
- Descripción (150): `Soluciones digitales en Barcelona: diseño web con código propio, branding y automatización con IA. Hacemos lo que tu negocio necesita para crecer.`
- `index.html`: el mismo título que la home.

### 🔴 3. Precarga de todas las imágenes y falta de dimensiones

**Qué pasa.** Las `<img>` no llevan `loading="lazy"` ni `width`/`height`. React 19 añade entonces un `<link rel="preload">` por cada imagen al `<head>`: la home precarga las 15 portadas y la ficha de Mía, sus 23 imágenes. El navegador las pide todas antes que nada, y la imagen principal (LCP) llega tarde. Sin dimensiones, la página salta al cargar (CLS).

**Cómo se arregla.**
1. En `src/components/projects/project-tile.tsx` y en la galería de `src/routes/proyectos/$slug.tsx`: `loading="lazy"` y `decoding="async"` en todas las imágenes salvo la primera visible.
2. La primera imagen visible de cada página: `fetchPriority="high"` y sin lazy.
3. Añadir `width` y `height` reales. El plugin `src/plugins/vite-plugin-project-images.ts` ya recorre las imágenes al compilar: puede leer el tamaño con `sharp` y exponerlo junto a la ruta.

**Cuándo está hecho.** `grep -c 'rel="preload" as="image"' dist/index.html` devuelve 0 o 1.

### 🔴 4. Textos alternativos genéricos

**Qué pasa.** En las galerías el alt es «Mía, imagen 1», «Mía, imagen 2»… (con guion largo en lugar de coma) No describe nada.

**Cómo se arregla.** Añadir en `src/data/projects.ts` un texto por imagen. Patrón: qué se ve + proyecto + tipo de trabajo. Ejemplos:
- `mia/03-brand-manifesto.webp` → `Manifiesto de marca de Mía, consultora para empresarias`
- `group-casas/10 · Búsqueda con mapa` → `Buscador de propiedades con mapa en la web de Group Casas`
- `julian-ortega/05-moviles.webp` → `Web del psicólogo Julián Ortega en el móvil`

Donde el nombre del archivo ya dice qué es (Mía, Julián Ortega, Group Casas, Laura Serafini) se puede generar casi solo; los que se llaman `01.webp`, `02.webp` necesitan mirarlos uno a uno.

En las portadas de la home el alt ya es bueno («Group Casas, web para inmobiliaria»); solo conviene cambiar el guion largo por una coma.

### 🟠 5. H1 sin palabra clave

El diseño puede seguir mostrando un título corto: la palabra clave puede ir en el H1 con una segunda línea más pequeña, o el H1 puede ser la frase completa con la parte secundaria en otro estilo. Las migas («MAZZMKT/») deben salir del H1 y ir en un `<nav aria-label="Migas">` aparte.

| Página | H1 actual | H1 propuesto |
|---|---|---|
| Home | Diseñamos, programamos y automatizamos tu negocio digital | Bien. Opcional: añadir «en Barcelona» en una línea pequeña |
| /servicios | Lo que hacemos | Servicios digitales: webs, marcas y automatización |
| /servicios/desarrollo-web | Desarrollo web a medida | Diseño y desarrollo web a medida en Barcelona |
| /servicios/landing-pages | Landing pages | Landing pages a medida para tus campañas |
| /servicios/branding | Branding | Branding e identidad de marca en Barcelona |
| /servicios/publicidad | Publicidad | Gestión de Google Ads y Meta Ads |
| /servicios/desarrollo-a-medida | Programación a medida | Aplicaciones web y programación a medida |
| /servicios/automatizacion | Automatización | Automatización de procesos e integraciones |
| /productos/recepcionista-ia | Tiqsi, tu recepcionista con IA | Bien |
| /proyectos | MAZZMKT/Proyectos | Proyectos de diseño web y branding |
| /proyectos/[slug] | Nombre del cliente | Nombre + trabajo: «Aromas Andru: branding de una marca de aromas» |
| /sobre-mazzmkt | MAZZMKT/Sobre MAZZMKT | Sobre MAZZMKT: soluciones digitales en Barcelona |
| /contacto | MAZZMKT/Contacto | Contacto: cuéntanos tu proyecto |
| /faqs | Preguntas frecuentes | Bien |
| /auditor | ¿Tu web trabaja por ti? | Auditor web gratuito: ¿tu web trabaja por ti? |

### 🟠 6. Jerarquía de H

- **Home:** el bloque de Tiqsi existe dos veces en el HTML (versión móvil y de escritorio), así que hay dos H2 «Un recepcionista que no duerme.» y dos H3 «Tiqsi». Una de las dos versiones debe usar `<p>` o un `<div>` con el mismo estilo, o unificar las dos en un solo bloque responsive.
- **/proyectos:** del H1 se salta a los H3 de cada proyecto. Añadir un H2 (puede ser visualmente oculto: «Todos los proyectos») o pasar los nombres a H2.
- **/servicios/branding:** tres H3 «Identidad visual» y un H3 «Branding» dentro de la propia página de branding. Revisar `src/data/branding-page.ts` para que cada H3 sea distinto.
- **/servicios/publicidad:** en «Qué más puedes sumar a tus anuncios» aparece un H3 «Publicidad». Comprobar que no se enlace a sí misma.
- **FAQs:** 38 H2 planos. Mejor un H2 por categoría (Proceso, Web, Branding, Tiqsi…) y un H3 por pregunta.
- **Todas las páginas:** el cierre «Hagamos crecer tus ideas» es un H2 repetido en 30 páginas. Pasarlo a `<p>` con el mismo estilo; no aporta tema a ninguna.

### 🟠 7. Fichas de proyecto

Una vez resuelto el punto 1:
- **Título:** `Aromas Andru | MAZZMKT` → `Aromas Andru: branding para marca de aromas | MAZZMKT`. Mismo patrón para todos (nombre + trabajo + sector).
- **Descripción:** El Calambrito no tiene `description` en `src/data/projects.ts`; su meta description sale vacía. Encuentra tu libro (191) y TrainX (169) pasan de 160 caracteres.
- **Imagen social:** todas usan la genérica. Pasar `image={project.image}` a `SEOHead` para que al compartir salga la portada del proyecto.
- **Schema `CreativeWork`:** `url` apunta a la web del cliente. Debe ser la URL de la ficha, y la web del cliente puede ir en `sameAs` o `about`.
- **Enlaces internos:** cada ficha debería enlazar al servicio que muestra (branding, desarrollo web…), y cada servicio a dos o tres proyectos de ejemplo. Ahora no hay enlaces entre ambos.

### 🟠 8. Peso y nombres de imágenes

- `public/images/projects/gallego-prada/010.webp`: **2,9 MB**. Redimensionar a un máximo de 2000 px de ancho y calidad 80 (debería quedar por debajo de 300 KB). Revisar también `gallego-prada/07.webp` (584 KB).
- 20 archivos en `group-casas/` y `laura-serafini-arteterapia/` tienen espacios, «·», tildes y «@3x» en el nombre, por ejemplo `10 · Búsqueda con mapa@3x.webp`. Renombrar a `10-busqueda-con-mapa.webp`. El nombre del archivo es una pequeña señal para Google Imágenes y evita URLs con `%20`.
- `hero-home.webp` (763 KB), `hero-pattern.webp`, `logo-cropped.webp` e `isotipo.webp` no se usan en ninguna página: se pueden borrar para no publicarlos.

### 🟡 9. Datos estructurados

En `src/routes/__root.tsx`, al `ProfessionalService`:
- Añadir `@id: "https://www.mazzmkt.com/#empresa"` para que el resto de schemas lo referencien.
- Añadir `email`, `telephone` (el mismo número de WhatsApp), `image` (la imagen social), `founder` (Mariana) y `priceRange` («€€»).
- Usar como `logo` un PNG cuadrado del logotipo (el favicon de 560 px sirve, pero mejor el logo completo).

Nuevos:
- `BreadcrumbList` en servicios, proyectos y Tiqsi, con las mismas migas que ya se ven en pantalla.
- En la ficha de la fundadora (Sobre MAZZMKT), un `Person` con nombre, cargo y foto.

Nota: Google ya solo enseña el desplegable de FAQ en resultados de webs de salud y administración. El schema `FAQPage` no hace daño, pero no esperes ese resultado enriquecido.

### 🟡 10. Textos de las FAQs

En `src/routes/faqs.tsx`:
- «¿Se pide una **seña** inicial?» y «solicitamos una seña del 50%» → «señal».
- «editar mi web yo **mism@**» → «yo misma o yo mismo», o «¿Podré editar la web por mi cuenta?».
- «¿**Usan** inteligencia artificial?» → «¿Usáis inteligencia artificial?».
- «a **mediano**-largo plazo» → «a medio y largo plazo».
- Hay preguntas sobre **SEO**, **redes sociales** y **Analytics & Tracking**, servicios que ya no tienen página (las direcciones antiguas redirigen a Publicidad). O se eliminan, o se reescriben como parte de los servicios actuales (por ejemplo «¿La web incluye SEO básico?» dentro de Desarrollo web).
- En la respuesta sobre revisiones hay un doble espacio donde faltaba un signo: «inicial  briefing, investigación…».

### 🟡 11. Páginas con poco texto

- **Contacto (50 palabras):** añadir dos o tres frases sobre qué pasa después de escribir, plazos de respuesta y zona de trabajo («Barcelona y en remoto para toda España»).
- **Proyectos (89):** un párrafo de introducción con palabras clave («diseño web, branding y aplicaciones para negocios en Barcelona y otros países») y filtros por tipo si los hay.
- **Servicios (146):** una frase por servicio debajo de cada nombre y enlace a cada página.

### 🟡 12. Detalles técnicos

- **Barra final:** `https://www.mazzmkt.com/servicios/` devuelve 200 en vez de redirigir. El canonical lo mitiga, pero conviene añadir `"trailingSlash": false` en `vercel.json`.
- **Descripciones largas** (más de 160 caracteres): Home (167), Encuentra tu libro (191), TrainX (169).
- **Imagen social:** `og-image.webp` mide 1200×630 (bien), pero WhatsApp y algunas versiones de LinkedIn no muestran WebP. Exportar también en JPG y usar esa. Añadir `og:image:width`, `og:image:height` y `og:image:alt` en `SEOHead.tsx`.
- **Sitemap:** añadir `<lastmod>` con la fecha del último cambio de cada página (se puede sacar de `git log`) en `scripts/prerender.mjs`.
- **JavaScript:** el archivo principal pesa 529 KB sin comprimir (framer-motion, lenis, router). No es SEO directo, pero afecta al INP y al LCP en móvil.
- **Iconos:** falta `apple-touch-icon` y `theme-color`.

---

## 4. Ficha por página

Leyenda: T = longitud del título (ideal 30 a 60), D = longitud de la descripción (ideal 120 a 160), Pal. = palabras visibles en el HTML.

| Página | Título | T | D | Pal. | Notas |
|---|---|---|---|---|---|
| / | MAZZMKT \| Digital Studio Barcelona | 34 | 167 | 392 | «Digital Studio»; descripción larga; 15 imágenes precargadas; H2 y H3 de Tiqsi duplicados |
| /servicios | Servicios \| MAZZMKT | 19 | 133 | 146 | Título sin palabra clave; H1 «Lo que hacemos»; poco texto |
| /servicios/desarrollo-web | Desarrollo y diseño web a medida \| MAZZMKT | 42 | 142 | 760 | Bien; H1 sin «Barcelona» |
| /servicios/landing-pages | Landing pages a medida para tus campañas \| MAZZMKT | 50 | 145 | 725 | Bien; H1 de dos palabras |
| /servicios/branding | Branding e identidad de marca a medida \| MAZZMKT | 48 | 151 | 759 | H1 «Branding»; H3 repetidos |
| /servicios/publicidad | Gestión de Google Ads y Meta Ads \| MAZZMKT | 42 | 134 | 834 | H1 «Publicidad»; se enlaza a sí misma en relacionados |
| /servicios/desarrollo-a-medida | Aplicaciones web y programación a medida \| MAZZMKT | 50 | 142 | 656 | Bien |
| /servicios/automatizacion | Automatización de procesos e integraciones \| MAZZMKT | 52 | 145 | 616 | H1 de una palabra |
| /productos/recepcionista-ia | Tiqsi, recepcionista con IA para tu web \| MAZZMKT | 49 | 153 | 787 | Bien; añadir migas |
| /proyectos | Proyectos \| MAZZMKT | 19 | 131 | 89 | Título genérico; H1 con migas; salto H1 → H3; 15 imágenes precargadas |
| /proyectos/* (15 fichas) | «Nombre \| MAZZMKT» | 13 a 28 | 0 a 191 | 16 a 21 | Texto oculto; alt genéricos; título sin trabajo ni sector; imagen social genérica |
| /proyectos/el-calambrito | El Calambrito \| MAZZMKT | 23 | **0** | 16 | Sin descripción |
| /sobre-mazzmkt | Sobre MAZZMKT \| Soluciones digitales | 36 | 156 | 492 | Bien; H1 con migas; añadir `Person` |
| /contacto | Contacto \| MAZZMKT | 18 | 124 | 50 | Poco texto; H1 con migas |
| /faqs | FAQs - Preguntas Frecuentes \| MAZZMKT | 37 | 131 | 292 | Respuestas fuera del HTML; textos a corregir |
| /auditor | Auditor web gratuito \| MAZZMKT | 30 | 133 | 179 | Bien; H1 sin palabra clave |
| /privacidad, /aviso-legal, /cookies | Legales | 21 a 32 | 121 a 147 | 550 a 590 | Correctas con noindex |
| /404 | Página no encontrada \| MAZZMKT | 30 | 87 | 38 | Correcta con noindex y 404 real |

Títulos propuestos para las páginas genéricas:
- /servicios → `Servicios de diseño web, branding y automatización | MAZZMKT`
- /proyectos → `Proyectos de diseño web y branding | MAZZMKT`
- /contacto → `Contacto: pide presupuesto para tu web o marca | MAZZMKT`
- /faqs → `Preguntas frecuentes sobre webs, branding y Tiqsi | MAZZMKT`

---

## 5. Plan de trabajo por fases

Cada fase se puede pedir a Claude Code en esta misma carpeta con el prompt indicado. Después de cada fase: `npm run build` y volver a pasar la auditoría.

### Fase 1: lo crítico ✅ Hecha el 4 de diciembre

Resultado: FAQs pasa de 292 a 2.671 palabras visibles para Google; cada ficha de proyecto, de ~20 a entre 185 y 335; la home ya no precarga ninguna imagen (antes 15) y la ficha de Mía, 2 (antes 23); todas las imágenes llevan ancho y alto. También se cambió «Digital Studio» en la etiqueta del hero de escritorio.


Prompt:
> Aplica las fases críticas de `docs/auditoria-seo.md`: puntos 1, 2 y 3. Acordeones de FAQs y proyectos con el contenido siempre en el HTML; título y descripción de la home con «Soluciones digitales»; imágenes con lazy, fetchPriority en la primera y width/height reales. Compila y comprueba con grep que se cumplen los criterios de «Cuándo está hecho».

### Fase 2: jerarquía y fichas ✅ Hecha el 4 de diciembre (sin publicar)

Hecho:
- Las migas ya no son H1 en ninguna página; el H1 es siempre el titular grande.
- H1 nuevos: Servicios digitales · Branding e identidad de marca · Landing pages a medida · Publicidad en Google y Meta · Aplicaciones web a medida · Automatización de procesos · Nuestros proyectos. Contacto, Sobre MAZZMKT, Desarrollo web, FAQs, Tiqsi y auditor se quedan como estaban.
- Home: el bloque de Tiqsi ya no repite H2 y H3. El cierre «Hagamos crecer tus ideas» deja de ser H2 en todas las páginas.
- Servicios: la lista «Qué hacemos» tiene su H2 (antes sus H3 colgaban de «¿Qué es…?»).
- /proyectos: los nombres de los proyectos pasan a H2.
- Fichas: título con trabajo y sector, descripción para El Calambrito, Encuentra tu libro y TrainX ajustadas a 160, imagen social = portada, schema con la URL de la ficha, y etiquetas de servicio que enlazan a su página.

Te toca a ti:
- Revisar la descripción nueva de El Calambrito en `src/data/projects.ts` (la escribí sin datos del proyecto).
- Decidir si los servicios enlazan a proyectos de ejemplo (sería una sección nueva en cada página de servicio).

Pendiente para la fase 4: agrupar las FAQs por categoría (depende de qué categorías se queden).


Prompt:
> Aplica los puntos 5, 6 y 7 de `docs/auditoria-seo.md`: H1 propuestos, migas fuera del H1, jerarquía de H corregida, títulos y descripciones de proyectos, imagen social por proyecto y enlaces entre proyectos y servicios. Enséñame los H1 nuevos antes de publicar.

### Fase 3: imágenes ✅ Hecha el 4 de diciembre (sin publicar)

Hecho:
- 167 textos alternativos propios, uno por imagen de las galerías, escritos mirando cada imagen (`imageAlts` en `src/data/projects.ts`).
- 20 archivos renombrados sin espacios, «·», tildes ni «@3x» (Group Casas y Laura Serafini).
- Gallego Prada: `010.webp` pasa a `10.webp` (antes salía la segunda de la galería; ahora la última) y baja de 2,9 MB a 100 KB; `06`, `07` y `09` también reducidas.
- Borradas cuatro imágenes que no usaba ninguna página. La carpeta de imágenes pasa de 24 MB a 19 MB.
- El Calambrito: descripción y título corregidos tras ver las imágenes (cantina mexicana, redes sociales).

Te toca a ti: repasar los textos alternativos en `src/data/projects.ts` y cambiar los que no describan bien la imagen.


Prompt:
> Aplica los puntos 4 y 8 de `docs/auditoria-seo.md`: renombra las imágenes con espacios, comprime gallego-prada/010.webp y propón un alt para cada imagen de las galerías en `src/data/projects.ts`. Mira cada imagen antes de escribir su alt.

Te toca a ti: revisar que los alt describen bien cada imagen.

### Fase 4: schema y textos ✅ Hecha el 4 de diciembre (sin publicar)

Hecho:
- Schema de la empresa completo: correo hola@mazzmkt.com, teléfono +34 672 340 061, imagen, rango de precios y fundadora. Todas las páginas de servicio y Tiqsi apuntan a la misma empresa (`#empresa`).
- Migas de pan (BreadcrumbList) en todas las páginas interiores; en las fichas de proyecto, con el nombre del proyecto.
- Sobre MAZZMKT: ficha de Mariana como persona (Person) unida a la empresa.
- FAQs: erratas corregidas (WhatsApp, «señal», «comenzar»...), sin «agencia». Las preguntas de SEO, redes sociales y Analytics se reescriben y pasan a Web, Branding y Publicidad. Quedan 32 preguntas en 5 categorías.
- Contacto: un único correo en toda la web (hola@mazzmkt.com) y un párrafo nuevo sobre qué pasa después de escribir.
- Proyectos: subtítulo más completo. Servicios: el texto de cada servicio ya está en el HTML (de 146 a 444 palabras) con enlaces a sus páginas.
- Imagen para redes en JPG (1200 × 630) con su tamaño y texto alternativo; icono para iPhone y color de la barra del navegador.
- Sitemap con fecha de último cambio por página y sin las páginas legales (llevan noindex). `trailingSlash: false` en Vercel.

No hecho, a propósito: agrupar las FAQs bajo un H2 por categoría. Cambiaría el diseño y las preguntas como H2 ya son una jerarquía correcta.

Te toca a ti:
- Comprobar que recibes los correos de hola@mazzmkt.com, porque el formulario y el schema ya lo usan.
- Las imágenes para redes de cada proyecto siguen en WebP (las portadas). WhatsApp y LinkedIn las muestran bien; si alguna no sale, se pueden pasar a JPG.

### Fase 5: después de publicar

1. En Google Search Console: Sitemaps → volver a enviar `https://www.mazzmkt.com/sitemap.xml`.
2. Inspección de URL → pegar `https://www.mazzmkt.com/faqs` → «Probar URL publicada» → «Ver página probada» y comprobar que se ven las respuestas.
3. Pasar la home y una ficha de proyecto por https://search.google.com/test/rich-results y por PageSpeed Insights (móvil). Objetivo: LCP por debajo de 2,5 s y CLS por debajo de 0,1.
4. Revisar en Search Console, en un mes, el informe de Rendimiento por página.
