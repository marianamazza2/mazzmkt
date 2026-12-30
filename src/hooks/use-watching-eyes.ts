import { useEffect, type RefObject } from "react";

// Makes the eyes of every family character inside the container look at the pointer.
// Only listens while the container is on screen, and not at all with reduced motion.
export function useWatchingEyes(container: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = container.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const eyes = Array.from(root.querySelectorAll<SVGGElement>("[data-eyes]"));
    let frame = 0;

    const look = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Read every position first, then write, to avoid repeated layouts
        const boxes = eyes.map((eye) => (eye.ownerSVGElement ?? eye).getBoundingClientRect());
        eyes.forEach((eye, i) => {
          const box = boxes[i];
          const dx = e.clientX - (box.left + box.width / 2);
          const dy = e.clientY - (box.top + box.height / 2);
          const distance = Math.hypot(dx, dy) || 1;
          const reach = Number(eye.dataset.eyes) * Math.min(distance / 250, 1);
          eye.style.transform = `translate(${(dx / distance) * reach}px, ${(dy / distance) * reach}px)`;
        });
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener("pointermove", look);
      else window.removeEventListener("pointermove", look);
    });
    observer.observe(root);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", look);
    };
  }, [container]);
}
