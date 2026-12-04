import { useCallback, useRef, useState } from "react";

// Sliders de móvil (un paso por pantalla): saber qué paso se ve según cuánto se ha deslizado.
export function useSliderIndex<T extends HTMLElement>(count: number) {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(0);
  const onScroll = useCallback(() => {
    const el = ref.current;
    // Cada paso lleva data-slide; el hueco entre pasos es el gap de su contenedor
    const first = el?.querySelector<HTMLElement>("[data-slide]");
    if (!el || !first?.parentElement) return;
    const step = first.offsetWidth + (parseFloat(getComputedStyle(first.parentElement).columnGap) || 0);
    if (step > 0) setActive(Math.min(count - 1, Math.max(0, Math.round(el.scrollLeft / step))));
  }, [count]);
  return { ref, active, onScroll };
}

// Puntos centrados bajo el slider (solo móvil): el del paso visible se alarga y se pone blanco.
// Son un indicador, no botones: se avanza deslizando.
export function SliderDots({ count, active, className = "" }: { count: number; active: number; className?: string }) {
  return (
    <div className={`mt-6 flex items-center justify-center gap-2 md:hidden ${className}`} aria-hidden>
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={`h-1.5 rounded-full transition-all duration-300 ${index === active ? "w-5 bg-light" : "w-1.5 bg-light/30"}`}
        />
      ))}
    </div>
  );
}
