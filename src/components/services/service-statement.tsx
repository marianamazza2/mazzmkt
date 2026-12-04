// Bloque de explicación de las páginas de servicio: una etiqueta en mono, la frase en grande
// a la izquierda y la explicación a la derecha (el último párrafo, en blanco).
export type ServiceStatementData = {
  label: string;
  statement: string;
  paragraphs: string[];
};

export function ServiceStatement({ data }: { data: ServiceStatementData }) {
  return (
    <div className="grid gap-6 border-t border-light/13 pt-8 md:pt-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
      <div>
        <p className="font-mono text-[11px] md:text-[13px] font-medium uppercase text-light/60 mb-4 md:mb-6" style={{ letterSpacing: "0.13em" }}>
          {data.label}
        </p>
        <p className="font-heading text-[28px] md:text-[44px] font-bold leading-[1.05] tracking-[-0.04em] text-light">
          {data.statement}
        </p>
      </div>
      <div className="flex flex-col gap-4 md:gap-5 md:pt-10">
        {data.paragraphs.map((paragraph, i) => (
          <p key={i} className={`text-body ${i === data.paragraphs.length - 1 ? "text-light" : "text-[#a1a1a1]"}`}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
