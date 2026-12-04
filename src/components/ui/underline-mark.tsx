import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Frase destacada: pasa de gris a blanco, una detrás de otra, y va en seminegrita.
// Sin subrayado, para que no se confunda con un enlace (los enlaces son los subrayados).
// Va dentro de un motion.p con initial="hidden" y whileInView="shown" (o de <MarkedText>).
// Con movimiento reducido aparece ya en blanco.
export function Mark({ step, children }: { step: number; children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      variants={{
        hidden: { color: reduced ? "#ffffff" : "#a1a1a1" },
        shown: {
          color: "#ffffff",
          transition: { duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.3 + step * 0.5, ease: [0.65, 0, 0.35, 1] },
        },
      }}
      className="font-semibold"
    >
      {children}
    </motion.span>
  );
}

// Convierte un texto con [[corchetes dobles]] en fragmentos, destacando en orden las frases marcadas.
// Ej.: "Llevamos [[tu marca al mundo digital]] con [[código real]]."
export function Marks({ text }: { text: string }) {
  return (
    <>
      {text.split(/\[\[(.+?)\]\]/).map((part, i) =>
        i % 2 === 1 ? (
          <Mark key={i} step={(i - 1) / 2}>
            {part}
          </Mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

// Párrafo con frases marcadas que se destacan al entrar en pantalla
export function MarkedText({ text, className }: { text: string; className?: string }) {
  return (
    <motion.p initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.8 }} className={className}>
      <Marks text={text} />
    </motion.p>
  );
}

// Lo mismo, sin animación: las [[frases]] van ya en blanco y seminegrita.
// Para textos que no van en un motion.p (proceso, explicación de servicios relacionados…).
export function Highlighted({ text }: { text: string }) {
  return (
    <>
      {text.split(/\[\[(.+?)\]\]/).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-light">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
