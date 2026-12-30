import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FamilyCharacter } from "@/components/brand/family-character";
import { SectionHeading } from "@/components/sections/section-heading";
import { TransitionLink } from "@/components/transition/transition-link";
import { family } from "@/data/family";
import { useWatchingEyes } from "@/hooks/use-watching-eyes";
import { trackEvent } from "@/lib/analytics";

// Home · 04 The family: MAZZMKT, Tiqsi and the one to come, standing on the same floor.
// They walk in once when the section is reached; then each one answers with its gesture on hover or tap.
export function Family() {
  const stageRef = useRef<HTMLUListElement>(null);
  const arrived = useInView(stageRef, { once: true, amount: 0.35 });
  useWatchingEyes(stageRef);

  return (
    <section className="overflow-x-clip bg-dark py-16 border-t border-light/10 md:border-t-0 md:py-24">
      <div className="container mx-auto px-5 md:px-6">
        <SectionHeading number="04" hideNumberOnMobile label="La familia" title="Conoce a la familia" />

        <ul ref={stageRef} className={`grid gap-9 md:grid-cols-3 md:gap-0 ${arrived ? "family-arrived" : ""}`}>
          {family.map((member) => (
            <li
              key={member.id}
              className="grid grid-cols-[104px_minmax(0,1fr)] items-end gap-5 md:grid-cols-1 md:content-start md:gap-0"
            >
              <Greeter id={member.id} name={member.name} />
              <div className="md:pr-8 md:pt-7">
                <h3 className="font-heading text-[20px] font-bold normal-case leading-[1.1] tracking-[-0.025em] text-light md:text-[28px]">
                  {member.name}
                </h3>
                <p className="text-body mt-2 max-w-sm text-light/67">{member.description}</p>
                {member.link && (
                  <TransitionLink
                    to={member.link.to}
                    className="mt-1 inline-flex min-h-11 items-center gap-2 text-body text-light underline decoration-light/30 underline-offset-[5px] transition-colors hover:decoration-light md:mt-2"
                    onClick={() => trackEvent("cta_click", { location: "familia", label: member.id })}
                  >
                    {member.link.label}
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </TransitionLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Greeter({ id, name }: { id: (typeof family)[number]["id"]; name: string }) {
  const [greeting, setGreeting] = useState(false);
  return (
    <button
      type="button"
      aria-label={id === "newcomer" ? "Saludar a quien está por llegar" : `Saludar a ${name}`}
      className="family-stage flex h-[112px] items-end justify-center border-b-2 border-light px-1.5 text-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light md:h-[clamp(200px,24vw,320px)] md:px-[10%]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setGreeting(true)}
      onClick={() => setGreeting(true)}
    >
      <span className={`family-walker flex h-[86%] w-full items-end justify-center family-walker-${id}`}>
        <span
          className={`flex h-full w-full items-end justify-center ${greeting ? `family-greet-${id}` : ""}`}
          // Eye blinks also end here: only the gesture itself (this element) closes the greeting
          onAnimationEnd={(e) => e.target === e.currentTarget && setGreeting(false)}
        >
          <FamilyCharacter id={id} className="h-full max-w-full" />
        </span>
      </span>
    </button>
  );
}
