// Textos del auditor web (/auditor). El informe sale de api/auditor.ts.
// Regla de honestidad del módulo analyze-web: no afirmar lo que no se ha comprobado.
// Por eso se dice "preparada para el móvil" y no "se ve bien", y "el pie dice 2019" y no "es de 2019".

export type Reserva = "none" | "plataforma" | "propia" | "dudoso";

// SEO básico de la página de inicio (api/_lib/seo-basico.ts)
export type SeoBasico = {
  titulo: string | null;
  descripcion: number;
  h1: number;
  noindex: boolean;
  telefono: boolean;
  direccion: boolean;
  mapas: boolean;
  ficha: boolean;
  dinamica: boolean;
};

export type InformeAuditor = {
  estado: "ok" | "no_disponible" | "entrada_invalida";
  web: string | null;
  movil: boolean | null;
  https: boolean | null;
  reserva: Reserva;
  plataforma: string | null;
  cta: boolean | null;
  tipo: "plantilla" | "a_medida" | "dudoso";
  constructor: string | null;
  anio: number | null;
  // La web se monta con JavaScript al abrirse: lo que no vemos no se da por ausente
  dinamica: boolean;
  seo: SeoBasico | null;
  restantes: number;
};

export type Veredicto = "bien" | "mejorar" | "dudoso";

export type Punto = {
  id: string;
  etiqueta: string;
  veredicto: Veredicto;
  titular: string;
  texto: string;
};

export const veredictoLabel: Record<Veredicto, string> = {
  bien: "Bien",
  mejorar: "A mejorar",
  dudoso: "Sin confirmar",
};

export const mensajesCarga = [
  "Abriendo tu web",
  "Mirando cómo se ve en el móvil",
  "Buscando cómo se reserva",
  "Contando los botones de contacto",
  "Leyendo el pie de página",
  "Mirando qué lee Google",
  "Casi está",
];

export const errores: Record<string, string> = {
  url_invalida: "Esa dirección no parece una web. Prueba con algo como tuclinica.com.",
  no_disponible: "No hemos podido abrir tu web. Revisa que la dirección esté bien escrita o prueba en un rato.",
  limite: "Has hecho 10 análisis hoy, que es el máximo. Vuelve mañana o escríbenos y lo vemos contigo.",
  en_curso: "Ya estamos analizando una web tuya. Espera a que termine y prueba otra.",
  fallo: "Algo ha fallado por nuestra parte. Prueba de nuevo en un momento.",
  email_invalido: "Revisa tu correo: parece que falta algo.",
  privacidad: "Para enviarte el análisis necesitamos que aceptes la política de privacidad.",
};

const plataformas: Record<string, string> = {
  doctoralia: "Doctoralia",
  booksy: "Booksy",
  treatwell: "Treatwell",
  fresha: "Fresha",
  calendly: "Calendly",
  "cal.com": "Cal.com",
  simplybook: "SimplyBook",
  reservio: "Reservio",
  setmore: "Setmore",
  timify: "Timify",
  flowww: "Flowww",
  koibox: "Koibox",
};

const constructores: Record<string, string> = {
  wix: "Wix",
  squarespace: "Squarespace",
  framer: "Framer",
  webflow: "Webflow",
  wordpress: "WordPress",
};

function nombreConstructor(valor: string | null) {
  if (!valor) return null;
  const [base = "", tema] = valor.split(":");
  const nombre = constructores[base] ?? base;
  return tema ? `${nombre} con el tema ${tema.charAt(0).toUpperCase()}${tema.slice(1)}` : nombre;
}

const noComprobado = "No hemos podido comprobarlo desde aquí. Escríbenos y la miramos contigo.";
const montadaConJs =
  "Tu web se monta con JavaScript al abrirse, y esa parte no nos llega cuando la leemos desde aquí.";

export function puntosDelInforme(r: InformeAuditor, anioActual = new Date().getFullYear()): Punto[] {
  const constructor = nombreConstructor(r.constructor);
  const plataforma = r.plataforma ? plataformas[r.plataforma] ?? r.plataforma : null;

  return [
    {
      id: "movil",
      etiqueta: "Móvil",
      ...(r.movil === true
        ? {
            veredicto: "bien" as const,
            titular: "Preparada para el móvil",
            texto:
              "Tu web le pide al teléfono que la adapte a su pantalla (eso es el «viewport»). Lo que no podemos ver desde aquí es cómo queda: ábrela en tu móvil y compruébalo.",
          }
        : r.movil === false
          ? {
              veredicto: "mejorar" as const,
              titular: "No está preparada para el móvil",
              texto:
                "En el teléfono se verá en pequeño y habrá que hacer zoom. La mayoría de tus clientes te buscan desde el móvil.",
            }
          : { veredicto: "dudoso" as const, titular: "No lo sabemos", texto: noComprobado }),
    },
    {
      id: "https",
      etiqueta: "Seguridad",
      ...(r.https === true
        ? {
            veredicto: "bien" as const,
            titular: "Tiene el candado",
            texto: "Tu web usa «https», la conexión segura del candado. Los navegadores no avisan de nada raro.",
          }
        : r.https === false
          ? {
              veredicto: "mejorar" as const,
              titular: "No tiene el candado",
              texto:
                "Tu web no usa «https», la conexión segura. Algunos navegadores avisan de que no es segura, y eso espanta a cualquiera.",
            }
          : { veredicto: "dudoso" as const, titular: "No lo sabemos", texto: noComprobado }),
    },
    {
      id: "reserva",
      etiqueta: "Reserva online",
      ...(r.reserva === "plataforma" || r.reserva === "propia"
        ? {
            veredicto: "bien" as const,
            titular: "Tus clientes pueden reservar solos",
            texto: plataforma
              ? `Hemos encontrado reserva online con ${plataforma}. Nadie tiene que esperar a que contestes para pedir cita.`
              : "Hemos encontrado una forma de reservar desde la web. Nadie tiene que esperar a que contestes para pedir cita.",
          }
        : r.reserva === "none"
          ? {
              veredicto: "mejorar" as const,
              titular: "No tienes reserva online",
              texto:
                "Tu web dice que las citas son por teléfono o WhatsApp. Quien te escribe a las 11 de la noche tiene que esperar a mañana, y a veces reserva en otro sitio.",
            }
          : r.dinamica
            ? {
                veredicto: "dudoso" as const,
                titular: "No lo hemos podido ver",
                texto: `${montadaConJs} Si tienes reserva online, no hemos podido verla. Escríbenos y la miramos contigo.`,
              }
            : {
                veredicto: "dudoso" as const,
                titular: "No hemos encontrado cómo reservar",
                texto:
                  "No vemos ninguna forma de pedir cita desde la web. Si la tienes, puede que esté escondida: tus clientes tampoco la encontrarán fácil.",
              }),
    },
    {
      id: "cta",
      etiqueta: "Llamadas a la acción",
      ...(r.cta === true
        ? {
            veredicto: "bien" as const,
            titular: "Tiene botones para contactar",
            texto:
              "Hemos encontrado botones o enlaces para pedir cita o escribirte (las «llamadas a la acción»). Comprueba que se vean nada más entrar, sin tener que buscarlos.",
          }
        : r.cta === false
          ? {
              veredicto: "mejorar" as const,
              titular: "No hay botones para contactar",
              texto:
                "No hemos encontrado ningún botón para pedir cita o escribirte. Quien entra no sabe qué hacer después, y se va.",
            }
          : { veredicto: "dudoso" as const, titular: "No lo sabemos", texto: noComprobado }),
    },
    {
      id: "tipo",
      etiqueta: "Plantilla o a medida",
      ...(r.tipo === "a_medida"
        ? {
            veredicto: "bien" as const,
            titular: "Todo apunta a una web a medida",
            texto:
              "No hemos encontrado la huella de ningún constructor conocido, como Wix o Squarespace. Lo más probable es que esté hecha solo para ti.",
          }
        : r.tipo === "plantilla"
          ? {
              veredicto: "mejorar" as const,
              titular: "Hecha con plantilla",
              texto: `Tu web está hecha con ${constructor ?? "una plantilla"}. Funciona, pero se parece a otras miles y cuesta que transmita lo que vale tu negocio.`,
            }
          : {
              veredicto: "dudoso" as const,
              titular: "No lo tenemos claro",
              texto: constructor
                ? `Está hecha con ${constructor}, que se puede usar con plantilla o a medida. Desde aquí no lo sabemos.`
                : "No hemos podido saber cómo está hecha.",
            }),
    },
    {
      id: "anio",
      etiqueta: "Año de la web",
      ...(r.anio === null && r.dinamica
        ? {
            veredicto: "dudoso" as const,
            titular: "No hemos podido leer el pie",
            texto: `${montadaConJs} Baja hasta abajo del todo y mira si el «©» lleva el año actual.`,
          }
        : r.anio === null
          ? {
              veredicto: "dudoso" as const,
              titular: "Sin año a la vista",
              texto: "No hemos encontrado el año en el pie de tu web, ese «© 2024» que suele ir abajo del todo.",
            }
          : r.anio >= anioActual - 1
            ? {
                veredicto: "bien" as const,
                titular: `El pie dice ${r.anio}`,
                texto: "Es el año del «copyright», abajo del todo. Señal de que alguien la mantiene al día.",
              }
            : {
                veredicto: "mejorar" as const,
                titular: `El pie dice ${r.anio}`,
                texto: `Es el año del «copyright», abajo del todo. Si nadie lo ha cambiado desde ${r.anio}, lo más probable es que la web tampoco se haya tocado.`,
              }),
    },
    ...puntosSeo(r.seo),
  ];
}

const seoNoLeido = {
  veredicto: "dudoso" as const,
  titular: "No lo hemos podido leer",
  texto: "No hemos podido leer esta parte de tu web desde aquí. Escríbenos y la miramos contigo.",
};

function lista(partes: string[]) {
  return partes.length < 2 ? (partes[0] ?? "") : `${partes.slice(0, -1).join(", ")} y ${partes[partes.length - 1]}`;
}

// SEO básico: lo que Google lee en la página de inicio. Lo que no está en el HTML de una web
// montada con JavaScript queda «Sin confirmar», nunca «A mejorar».
function puntosSeo(seo: SeoBasico | null): Punto[] {
  if (!seo) {
    return [
      { id: "seo_titulo", etiqueta: "Título en Google", ...seoNoLeido },
      { id: "seo_descripcion", etiqueta: "Descripción en Google", ...seoNoLeido },
      { id: "seo_h1", etiqueta: "Titular principal", ...seoNoLeido },
      { id: "seo_local", etiqueta: "Tu negocio en Google", ...seoNoLeido },
    ];
  }
  const noVisto = (que: string) => ({
    veredicto: "dudoso" as const,
    titular: "No lo hemos podido ver",
    texto: `${montadaConJs} Puede que ${que} exista y no lo veamos.`,
  });
  const t = seo.titulo;
  const d = seo.descripcion;

  const titulo: Punto = {
    id: "seo_titulo",
    etiqueta: "Título en Google",
    ...(seo.noindex
      ? {
          veredicto: "mejorar" as const,
          titular: "Tu web le pide a Google que no la muestre",
          texto:
            "En el código hay una instrucción («noindex») que le dice a Google que no la enseñe en sus resultados. Si no es a propósito, es lo primero que hay que arreglar.",
        }
      : !t
        ? seo.dinamica
          ? noVisto("el título")
          : {
              veredicto: "mejorar" as const,
              titular: "No tiene título",
              texto:
                "Es el texto que sale en azul en Google y en la pestaña del navegador. Sin él, Google pone lo que le parece.",
            }
        : t.length < 15
          ? {
              veredicto: "mejorar" as const,
              titular: "El título es muy corto",
              texto: `Tu título es «${t}». Es lo primero que se lee en Google: conviene que diga qué haces, dónde y tu nombre.`,
            }
          : t.length > 65
            ? {
                veredicto: "mejorar" as const,
                titular: "El título es demasiado largo",
                texto: `Tiene ${t.length} caracteres y Google suele mostrar unos 60: el final se corta. Lo importante tiene que ir al principio.`,
              }
            : {
                veredicto: "bien" as const,
                titular: "Tiene título para Google",
                texto: `Tu título es «${t}». Es el texto que Google suele mostrar en azul en sus resultados.`,
              }),
  };

  const descripcion: Punto = {
    id: "seo_descripcion",
    etiqueta: "Descripción en Google",
    ...(d === 0
      ? seo.dinamica
        ? noVisto("la descripción")
        : {
            veredicto: "mejorar" as const,
            titular: "No tiene descripción para Google",
            texto:
              "Es el texto que sale debajo del título en Google. Sin ella, Google coge un trozo cualquiera de tu web.",
          }
      : d < 50
        ? {
            veredicto: "mejorar" as const,
            titular: "La descripción es muy corta",
            texto: `Tiene ${d} caracteres. Aprovecha ese espacio para contar qué haces y por qué elegirte: entre 120 y 160 caracteres va bien.`,
          }
        : d > 170
          ? {
              veredicto: "mejorar" as const,
              titular: "La descripción es demasiado larga",
              texto: `Tiene ${d} caracteres y Google suele cortar a partir de unos 160: el final no se verá.`,
            }
          : {
              veredicto: "bien" as const,
              titular: "Tiene descripción para Google",
              texto:
                "Es el texto que puede salir debajo del título en Google. A veces Google elige otro trozo, pero tenerla bien escrita ayuda.",
            }),
  };

  const h1: Punto = {
    id: "seo_h1",
    etiqueta: "Titular principal",
    ...(seo.h1 === 0
      ? seo.dinamica
        ? noVisto("el titular principal")
        : {
            veredicto: "mejorar" as const,
            titular: "No tiene titular principal",
            texto:
              "A Google le ayuda que cada página tenga un titular principal (la etiqueta «h1») que diga de qué va. Tu página de inicio no lo tiene.",
          }
      : {
          veredicto: "bien" as const,
          titular: "Tiene titular principal",
          texto:
            "Tu página de inicio tiene un titular principal (la etiqueta «h1»), que ayuda a Google a entender de qué va. Lo ideal es que diga qué haces.",
        }),
  };

  // Dónde está el negocio: teléfono que se pueda pulsar, Google Maps y la dirección en un formato que Google entiende
  const datos = [
    { ok: seo.telefono, texto: "un teléfono que se pueda pulsar" },
    { ok: seo.mapas, texto: "un enlace o mapa de Google Maps" },
    { ok: seo.direccion || seo.ficha, texto: "tu dirección en un formato que Google entiende" },
  ];
  const hay = datos.filter((x) => x.ok).map((x) => x.texto);
  const faltan = datos.filter((x) => !x.ok).map((x) => x.texto);
  const local: Punto = {
    id: "seo_local",
    etiqueta: "Tu negocio en Google",
    ...(faltan.length === 0
      ? {
          veredicto: "bien" as const,
          titular: "Dice dónde estás y cómo llamarte",
          texto: `Hemos encontrado ${lista(hay)}. Eso ayuda a salir cuando alguien busca un negocio como el tuyo cerca.`,
        }
      : hay.length === 0 && seo.dinamica
        ? noVisto("esa información")
        : hay.length === 0
          ? {
              veredicto: "mejorar" as const,
              titular: "No dice dónde estás",
              texto: `No hemos encontrado ${lista(faltan)} en tu página de inicio. Para salir cuando alguien busca «cerca de mí», Google necesita saber dónde estás.`,
            }
          : {
              veredicto: "mejorar" as const,
              titular: "Faltan datos de dónde estás",
              texto: `Hemos encontrado ${lista(hay)}, pero no ${lista(faltan)}. Cuanto más claro lo tenga Google, más fácil es que te muestre a quien busca cerca.`,
            }),
  };

  return [titulo, descripcion, h1, local];
}

// Regla de destino del plan: sin reserva online, a la página del Recepcionista IA; en cualquier otro caso, a la home
export function destinoDelInforme(r: InformeAuditor) {
  return r.reserva === "none" || r.reserva === "dudoso"
    ? { to: "/productos/recepcionista-ia", texto: "Que tus clientes reserven solos", label: "agentes_ia" }
    : { to: "/", texto: "Ver qué podemos hacer por tu web", label: "home" };
}
