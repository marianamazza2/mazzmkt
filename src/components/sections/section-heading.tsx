import { motion } from "framer-motion";
import { Marks } from "@/components/ui/underline-mark";

// Cabecera de sección: "01 / ETIQUETA", titular grande y subtítulo opcional.
export function SectionHeading({
  number,
  label,
  title,
  subtitle,
  className = "mb-6 md:mb-10",
  onLight = false,
  brightLabel = false,
  titleSize = "text-section-title",
  subtitleClassName = "",
  hideNumberOnMobile = false,
  duplicate = false,
}: {
  number?: string;
  label: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  className?: string;
  /** Sobre fondo blanco: textos en oscuro */
  onLight?: boolean;
  /** Mantiene la etiqueta en blanco puro en los encabezados del catálogo de servicios. */
  brightLabel?: boolean;
  /** Tamaño del titular, por si la sección necesita uno distinto */
  titleSize?: string;
  /** Clases extra del subtítulo (p. ej. el desvanecido del «Ver más» en móvil) */
  subtitleClassName?: string;
  /** Oculta el «01 /» en móvil (la home lo quita para reducir ruido) */
  hideNumberOnMobile?: boolean;
  /** Copia del mismo bloque para otra pantalla (móvil/escritorio): el titular no se repite como h2 en el HTML */
  duplicate?: boolean;
}) {
  const Title = duplicate ? "p" : "h2";
  const muted = onLight ? "text-[#6b6b6b]" : "text-light/60";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      <p
        className={`font-mono text-[11px] md:text-[13px] font-medium uppercase ${brightLabel && !onLight ? "text-light" : muted} mb-2 md:mb-5`}
        style={{ letterSpacing: "0.13em" }}
      >
        {number && (
          <>
            <span className={hideNumberOnMobile ? "hidden md:inline" : undefined}>{number} / </span>
          </>
        )}
        {label}
      </p>
      <Title
        {...(duplicate && { role: "heading", "aria-level": 2 })}
        className={`normal-case font-heading ${titleSize} font-bold leading-[1] md:leading-[0.92] tracking-[-0.04em] md:tracking-[-0.045em] ${onLight ? "text-dark" : "text-light"}`}>
        {title}
      </Title>
      {subtitle &&
        (typeof subtitle === "string" && subtitle.includes("[[") ? (
          // Las [[frases]] se subrayan solas al entrar en pantalla
          <motion.p
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.8 }}
            className={`text-body ${muted} mt-3 md:mt-6 max-w-2xl lg:max-w-[60rem] ${subtitleClassName}`}
          >
            <Marks text={subtitle} />
          </motion.p>
        ) : (
          <p className={`text-body ${muted} mt-3 md:mt-6 max-w-2xl lg:max-w-[60rem] ${subtitleClassName}`}>{subtitle}</p>
        ))}
    </motion.div>
  );
}
