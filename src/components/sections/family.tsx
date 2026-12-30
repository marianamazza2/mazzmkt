import { useRef } from "react";
import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FamilyCharacter } from "@/components/brand/family-character";
import { SectionHeading } from "@/components/sections/section-heading";
import { TransitionLink } from "@/components/transition/transition-link";
import { family, type FamilyMember } from "@/data/family";
import { useWatchingEyes } from "@/hooks/use-watching-eyes";
import { trackEvent } from "@/lib/analytics";

const rowLayout =
  "group grid grid-cols-[36px_minmax(0,1fr)_auto] items-start gap-x-5 border-t border-light/13 py-6 md:grid-cols-[44px_minmax(0,1fr)_minmax(0,1fr)_40px] md:items-center md:gap-x-8 md:py-9";

// Home · 04 The family: the studio and its products as a quiet list, one row each.
// Small logos with eyes that look at the pointer; each one makes its gesture when its row is hovered.
export function Family() {
  const listRef = useRef<HTMLUListElement>(null);
  useWatchingEyes(listRef);

  return (
    <section className="bg-dark py-16 border-t border-light/10 md:border-t-0 md:py-24">
      <div className="container mx-auto px-5 md:px-6">
        <SectionHeading
          number="04"
          hideNumberOnMobile
          label="La familia"
          title="Conoce a la familia"
          subtitle="Un estudio y los productos que nacen de él."
          className="mb-8 md:mb-16"
        />

        <m.ul
          ref={listRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b border-light/13"
        >
          {family.map((member) => (
            <li key={member.id}>
              {member.to ? (
                <TransitionLink
                  to={member.to}
                  className={rowLayout}
                  onClick={() => trackEvent("cta_click", { location: "familia", label: member.id })}
                >
                  <RowContent member={member} />
                  <span className="col-start-3 row-start-1 flex h-8 w-8 items-center justify-center rounded-full border border-light/30 transition-colors duration-300 group-hover:border-light group-hover:bg-light group-hover:text-dark md:col-start-4 md:h-10 md:w-10">
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </TransitionLink>
              ) : (
                <div className={rowLayout}>
                  <RowContent member={member} />
                </div>
              )}
            </li>
          ))}
        </m.ul>
      </div>
    </section>
  );
}

function RowContent({ member }: { member: FamilyMember }) {
  return (
    <>
      <span className={`family-logo family-logo-${member.id} flex h-8 items-center justify-center text-light md:h-10`}>
        <FamilyCharacter id={member.id} className="h-full w-full" />
      </span>
      <h3 className="self-center font-heading text-[22px] font-bold normal-case leading-[1.1] tracking-[-0.025em] text-light md:text-[32px] md:tracking-[-0.035em]">
        {member.name}
      </h3>
      <div className="col-start-2 col-end-4 mt-3 md:col-start-3 md:col-end-4 md:mt-0">
        <p className="text-body text-light">{member.kind}</p>
        <p className="text-body mt-1 max-w-md text-[#a1a1a1]">{member.description}</p>
      </div>
    </>
  );
}
