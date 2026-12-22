# Instrucciones para trabajar en la web de MAZZMKT

Repo de www.mazzmkt.com: Vite + React + TanStack Router, prerenderizado y publicado en Vercel. La estrategia y las decisiones viven en `../estrategia_CRECIMIENTO` (ver su `AGENTS.md` y `docs/DECISIONES.md`). Ante la duda, manda lo que diga Mariana en el chat.

## Git, PR y publicación

- Trabaja siempre en una rama `claude/<tema>` creada desde `main` actualizado. Nunca hagas push a `main`.
- **Commits, títulos y descripciones de PR, siempre en inglés.**
- **En los PR no escribas la línea «🤖 Generated with Claude Code» ni ninguna otra firma de herramienta.**
- No abras, fusiones ni publiques sin el OK expreso de Mariana. Hacer commit y push de la rama es la forma de dejarle el trabajo listo.
- `gh` no tiene sesión en este ordenador. Mariana crea y fusiona el PR ella misma desde `https://github.com/marianamazza2/mazzmkt/compare/main...<rama>`. Dale el título y la descripción en inglés listos para pegar, con los pasos: **Create pull request** → **Merge pull request** → **Confirm merge**.
- Vercel publica solo al fusionar en `main`. Las previews de Vercel están protegidas, así que para probar usa el build local (`npm run build` y `npm run preview`).
- Antes de entregar: `npm run build` sin errores (tipos, build, SSR y prerender). Se instala con `npm install --legacy-peer-deps`.

## Código

- **El código va siempre en inglés:** nombres de archivos, variables, funciones, tipos, propiedades y comentarios. Decisión de Mariana del 22/12/2026.
- Los textos que ve quien visita la web siguen en español de España (ver «Textos»).
- Excepciones: los nombres de eventos de GA4 ya publicados (`formulario_enviado`, `whatsapp_click`…) y las columnas de Supabase que ya existen se mantienen, porque cambiarlos rompe el histórico.
- El código que ya está en español no se traduce de golpe: se pasa a inglés cuando se toca ese archivo, o si Mariana lo pide.

## Textos

- Español de España, tuteo, tono cercano y concreto. **Sin guiones largos (—).**
- «Comenzar», nunca «empezar». «Propuesta» (o «propuesta económica»), nunca «presupuesto».
- En las fichas de proyecto, la sección se llama «El proceso», no «Qué hicimos».
- La clienta inmobiliaria se escribe **Group Casas** (slug `/proyectos/group-casas`).
- La Recepcionista IA se llama **Tiqsi** y siempre va con su descripción («recepcionista con IA»). No la renombres sin una decisión de Mariana.
- Público de Tiqsi: **centros de estética**. No escribas «clínicas» como público principal.
- No inventes precios, clientes, testimonios, cifras ni resultados.

## Diseño

- Blanco y negro puro. Titulares y números grandes en **blanco relleno**: sin contorno y sin mezclar blanco y gris.
- Respeta `prefers-reduced-motion` en todo lo que se mueva.

## SEO

- Título de cada página: **60 caracteres como máximo**, contando « | MAZZMKT». Meta description: **155 como máximo**.
- Las palabras clave por página salen de `../estrategia_CRECIMIENTO/entregables/2026-12-17-palabras-clave-por-pagina.md`, con datos del Planificador de Google Ads. Úsalas de forma natural, sin forzarlas.
- Para cambiar una URL: redirección 301 en `vercel.json`, y actualizar el menú (`src/data/navigation.ts`), los enlaces internos, el sitemap, la canonical y el schema. No dejes enlaces a la URL antigua.
- No crees páginas por sector. Las páginas nuevas se eligen con los datos de Search Console (decisión D-31).
- Después de publicar cambios de URL o de títulos, recuérdale a Mariana pedir la indexación en Search Console.

## Precios

- Solo se escriben en `src/data/precios.ts`. Las páginas y las FAQ los leen de ahí. `null` significa que no se muestra precio.
- Las cuotas mensuales no llevan descuento.

## Imágenes

- `public/images/og-image.jpg` tiene que seguir siendo JPG (es la imagen al compartir). El plugin `src/plugins/vite-plugin-webp.ts` convierte y borra los JPG en cada build, salvo los de la lista `KEEP`. Si añades otra imagen que deba quedarse en JPG, añádela a `KEEP`.

## Medición (GA4 y Consent Mode)

- GA4 (`G-HHGW5C4PSN`) y Clarity se cargan solo después de aceptar el banner de cookies.
- Consent Mode v2: las cuatro señales empiezan en `denied`. Al aceptar, solo pasa a `granted` `analytics_storage`, porque el banner solo pide permiso para analítica.
- Para medir conversiones de Google Ads hará falta añadir antes una categoría de publicidad al banner y describirla en `/cookies`.
- Los eventos se envían con `trackEvent` (`src/lib/analytics.ts`), con nombres en español y en snake_case: `formulario_enviado` (solo si Formspree responde bien) y `whatsapp_click` (con `pagina` y `ubicacion`). Están previstos `llamada_reservada`, `auditoria_completada` y `demo_probada`. El auditor ya envía `auditor_completado`: decide con Mariana si se renombra.
- Ningún evento lleva datos personales (nombre, email, teléfono ni mensaje).

## Reseñas de Google

- `api/reviews.ts` llama a Google Places API (New), Place Details. El Place ID de MAZZMKT (`ChIJ3c37nMxLto0RfObvqioWMag`) va por defecto en el código y la variable `GOOGLE_PLACE_ID` lo sustituye si existe. La clave va en `GOOGLE_PLACES_API_KEY`.
- Las normas de Google no permiten guardar en caché el contenido de las reseñas. Muestra el autor con su enlace y el texto sin cambios (recortarlo con «Leer más» está bien). Google da como máximo 5 reseñas.
- El texto de atribución «Google Maps» se quitó por decisión de Mariana (18/12/2026), sabiendo que las normas de Google lo piden y que pueden retirar el acceso a la API. No lo vuelvas a poner sin consultarle; si Google lo reclama, avísale.
- Diseño acordado: bucle continuo hacia la izquierda sin ver la misma reseña dos veces a la vez, 5 líneas de texto por tarjeta con la última desvanecida, «Leer más» a la misma altura en todas, título «Lo que comentan» y, debajo, la misma barra y el mismo botón que en proyectos.
- Si falla o no hay clave, en producción la sección no aparece y nunca muestra un error.
- Google Cloud (proyecto `mazzmkt-web`) está en prueba gratuita hasta mediados de marzo de 2027. Antes hay que pasar a la cuenta completa y poner el tope de peticiones diarias.

## Credenciales y datos

- Nunca pidas claves ni contraseñas por el chat, ni las escribas en archivos versionados, capturas o commits. Las variables de entorno las guarda Mariana en Vercel (Settings → Environment Variables).
- No uses datos reales de pacientes ni de clientes en demos o ejemplos.

## Contexto de negocio que afecta a la web

- Sin anuncios de pago por ahora (D-33, 17/12/2026): crecimiento orgánico.
- Destinos comerciales: Tiqsi en `/productos/recepcionista-ia`; servicios en `/servicios/*`; el auditor en `/auditor`.
