import { useEffect, useRef } from "react";
import { FamilyCharacter } from "@/components/brand/family-character";
import { useWatchingEyes } from "@/hooks/use-watching-eyes";

// Home hero · "Eyes in the dark": only the eyes of the family are visible. The light reveals the bodies:
// with a mouse it follows the cursor (like HeroGlow); without one it wanders slowly by itself.
// Desktop: free space to the right of the headline. Mobile: a strip at the bottom of the hero.
// Decorative, and it never sits behind the headline. Positions and mask live in globals.css.
export function HeroFamily() {
  const ref = useRef<HTMLDivElement>(null);
  useWatchingEyes(ref);

  useEffect(() => {
    const root = ref.current;
    const section = root?.closest("section");
    if (!root || !section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Light position, in % of this container
    const light = { x: 75, y: 55 };
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 64);
      last = now;
      const target = pointer ?? {
        x: 50 + 38 * Math.sin(now / 3200),
        y: 50 + 28 * Math.sin(now / 2500 + 1),
      };
      // Arrives a little late, with the same weight as the glow
      const ease = 1 - Math.exp(-elapsed / (pointer ? 170 : 600));
      light.x += (target.x - light.x) * ease;
      light.y += (target.y - light.y) * ease;
      root.style.setProperty("--light-x", `${light.x.toFixed(2)}%`);
      root.style.setProperty("--light-y", `${light.y.toFixed(2)}%`);
      frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = root.getBoundingClientRect();
      pointer = {
        x: ((e.clientX - box.left) / box.width) * 100,
        y: ((e.clientY - box.top) / box.height) * 100,
      };
    };
    const leave = () => {
      pointer = null;
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(root);
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="hero-family pointer-events-none text-light">
      <div className="hero-family-bodies absolute inset-0">
        <FamilyCharacter id="mazzmkt" part="body" />
        <FamilyCharacter id="tiqsi" part="body" />
      </div>
      <div className="absolute inset-0">
        <FamilyCharacter id="mazzmkt" part="eyes" />
        <FamilyCharacter id="tiqsi" part="eyes" />
        <FamilyCharacter id="newcomer" part="eyes" />
      </div>
    </div>
  );
}
