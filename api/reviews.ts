// Reseñas de Google en la home: GET /api/reviews
// Pide a Google Places API (New) la nota media, el número de reseñas y hasta 5 reseñas de la ficha de MAZZMKT.
// La clave vive en las variables de entorno de Vercel (GOOGLE_PLACES_API_KEY), nunca en el código.
// El ID de la ficha no es secreto: va por defecto aquí y GOOGLE_PLACE_ID, si existe, lo sustituye.
// Mientras la ficha esté sin verificar, Google podría no devolverla: entonces la sección no aparece.
//
// Sin caché a propósito (18/12): las condiciones de Google Maps Platform no permiten guardar reseñas ni
// notas, solo el Place ID. Para no gastar, la home solo llama cuando la sección está a punto de verse, y
// el límite diario de la clave en Google Cloud corta el gasto. Si Google falla o se pasa el límite, la
// sección no aparece.
//
// Sin clave: en local y en las previews devuelve 3 reseñas de ejemplo, marcadas como tales, para ver el
// diseño. En producción, nunca: responde sin datos y la sección no aparece.

export type Resena = {
  autor: string;
  autorUrl: string | null;
  autorFoto: string | null;
  nota: number;
  texto: string;
  /** Google la ha traducido: se avisa en la tarjeta */
  traducida: boolean;
  cuando: string;
  url: string | null;
};

export type DatosResenas = {
  ejemplo: boolean;
  nota: number;
  total: number;
  url: string;
  resenas: Resena[];
};

/** Ficha de Google de MAZZMKT («MazzMkt | Soluciones digitales») */
const PLACE_ID_MAZZMKT = "ChIJ3c37nMxLto0RfObvqioWMag";

const CAMPOS = "rating,userRatingCount,googleMapsUri,reviews";

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

const EJEMPLO: DatosResenas = {
  ejemplo: true,
  nota: 5,
  total: 12,
  url: "https://maps.google.com",
  resenas: [1, 2, 3].map((n) => ({
    autor: `Ejemplo ${n}`,
    autorUrl: null,
    autorFoto: null,
    nota: 5,
    texto:
      "Reseña de ejemplo para ver el diseño. Aquí irá el texto real de una reseña de Google, tal cual lo escribió su autor, sin cambiar nada. Si es largo, se corta y aparece «Leer más».",
    traducida: false,
    cuando: "Ejemplo",
    url: null,
  })),
};

type ReviewGoogle = {
  rating?: number;
  relativePublishTimeDescription?: string;
  publishTime?: string; // fecha ISO de publicación
  text?: { text?: string; languageCode?: string };
  originalText?: { text?: string; languageCode?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  googleMapsUri?: string;
};

export async function GET() {
  const clave = process.env.GOOGLE_PLACES_API_KEY;
  const lugar = process.env.GOOGLE_PLACE_ID || PLACE_ID_MAZZMKT;

  if (!clave) {
    // VERCEL_ENV: "production", "preview" o, en local, sin definir
    return process.env.VERCEL_ENV === "production" ? json(null, 204) : json(EJEMPLO);
  }

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(lugar)}?languageCode=es`, {
      headers: { "X-Goog-Api-Key": clave, "X-Goog-FieldMask": CAMPOS },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return json(null, 204);
    const lugarGoogle = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: ReviewGoogle[];
    };

    // Google las da por relevancia; se muestran de la más reciente (izquierda) a la más antigua (derecha)
    const fecha = (r: ReviewGoogle) => Date.parse(r.publishTime ?? "") || 0;
    const resenas: Resena[] = (lugarGoogle.reviews ?? [])
      .filter((r) => r.text?.text && r.authorAttribution?.displayName)
      .sort((a, b) => fecha(b) - fecha(a))
      .map((r) => ({
        autor: r.authorAttribution!.displayName!,
        autorUrl: r.authorAttribution?.uri ?? null,
        autorFoto: r.authorAttribution?.photoUri ?? null,
        nota: r.rating ?? 0,
        texto: r.text!.text!,
        traducida: !!r.originalText?.languageCode && r.originalText.languageCode !== r.text?.languageCode,
        cuando: r.relativePublishTimeDescription ?? "",
        url: r.googleMapsUri ?? null,
      }));

    if (!lugarGoogle.rating || !lugarGoogle.googleMapsUri || resenas.length === 0) return json(null, 204);

    const datos: DatosResenas = {
      ejemplo: false,
      nota: lugarGoogle.rating,
      total: lugarGoogle.userRatingCount ?? resenas.length,
      url: lugarGoogle.googleMapsUri,
      resenas,
    };
    return json(datos);
  } catch {
    return json(null, 204);
  }
}
