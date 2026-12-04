// Precios «desde» de cada servicio, sin IVA. Cerrados el 21/11/2026.
// Es el único sitio donde se escriben: las páginas y las FAQ los leen de aquí.
// `null` significa «no mostrar»: el bloque de precio se oculta solo (programación a medida).
// No van en los datos de empresa (schema).

export type Precio = {
  /** Importe en euros, sin IVA */
  desde: number;
  /** "mes" para las cuotas mensuales */
  periodo?: "mes";
};

export const precios = {
  desarrolloWeb: { desde: 950 } as Precio,
  mantenimientoWeb: { desde: 39, periodo: "mes" } as Precio,
  landing: { desde: 450 } as Precio,
  landingAmpliada: { desde: 600 } as Precio,
  branding: { desde: 1250 } as Precio,
  identidadVisual: { desde: 860 } as Precio,
  /** Gestión de anuncios en una plataforma (Google o Meta). Mínimo 3 meses */
  publicidad: { desde: 290, periodo: "mes" } as Precio,
  /** Gestión de anuncios en Google y Meta. Mínimo 3 meses */
  publicidadDosPlataformas: { desde: 450, periodo: "mes" } as Precio,
  /** Pago único: campaña y medición de conversiones */
  publicidadPuestaEnMarcha: { desde: 190 } as Precio,
  /** Sin precio: cada herramienta lleva su propuesta después del diagnóstico */
  desarrolloAMedida: null as Precio | null,
  /** Diagnóstico antes de hacer la propuesta de una herramienta a medida. Se descuenta si contrata */
  diagnosticoAMedida: { desde: 190 } as Precio,
  /** Sin precio por ahora (no está en la nota «Oferta»): propuesta económica después de ver el proceso */
  automatizacion: null as Precio | null,
  recepcionista: { desde: 160, periodo: "mes" } as Precio,
  recepcionistaClinica: { desde: 350, periodo: "mes" } as Precio,
  recepcionistaImplantacion: { desde: 790 } as Precio,
  textosPorPagina: { desde: 60 } as Precio,
};

/** 950 → "950 €", 1250 → "1.250 €", con /mes si es cuota */
export function formatPrecio(precio: Precio) {
  // A mano: en es-ES, toLocaleString no separa los miles de los números de 4 cifras
  const importe = `${String(precio.desde).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €`;
  return precio.periodo ? `${importe}/mes` : importe;
}
