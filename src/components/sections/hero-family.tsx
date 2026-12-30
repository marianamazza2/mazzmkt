import { useRef } from "react";
import { FamilyCharacter, type CharacterId } from "@/components/brand/family-character";
import { useWatchingEyes } from "@/hooks/use-watching-eyes";

const members: CharacterId[] = ["mazzmkt", "tiqsi", "newcomer"];

// Home hero · "Eyes in the dark": only eyes, opening and closing. A body shows up only while the pointer
// is over its eyes (on touch screens, with a tap).
// Desktop: free space to the right of the headline. Mobile: a strip at the bottom of the hero.
// Decorative, and it never sits behind the headline. Positions live in globals.css.
export function HeroFamily() {
  const ref = useRef<HTMLDivElement>(null);
  useWatchingEyes(ref);

  return (
    <div ref={ref} aria-hidden="true" className="hero-family pointer-events-none z-20 text-light">
      {members.map((id) => (
        <span key={id} className={`hero-family-member hero-family-${id} pointer-events-auto`}>
          <FamilyCharacter id={id} className="w-full" />
        </span>
      ))}
    </div>
  );
}
