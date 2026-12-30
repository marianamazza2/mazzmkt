import { useRef } from "react";
import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FamilyCharacter } from "@/components/brand/family-character";
import { SectionHeading } from "@/components/sections/section-heading";
import { TransitionLink } from "@/components/transition/transition-link";
import { family, type FamilyMember } from "@/data/family";
import { useWatchingEyes } from "@/hooks/use-watching-eyes";
import { trackEvent } from "@/lib/analytics";

const trackMember = (member: FamilyMember) => trackEvent("cta_click", { location: "familia", label: member.id });

// Home · 04 The family: the studio and its products.
// Same layout, sizes and arrows as «Lo que hacemos» (sections/services.tsx): keep both in step.
// Each name is followed by its logo, whose eyes look at the pointer.
export function Family() {
  const listRef = useRef<HTMLDivElement>(null);
  useWatchingEyes(listRef);

  return (
    <section className="bg-dark py-16 border-t border-light/10 md:border-t-0 md:pt-20 md:pb-18">
      <div className="container mx-auto px-5 md:px-6">
        <div className="mb-6 md:mb-20">
          <SectionHeading number="04" hideNumberOnMobile label="La familia" title="Conoce a la familia" className="" />
          <p className="hidden md:block md:mt-6 text-body text-[#a1a1a1]">Un estudio y los productos que nacen de él.</p>
        </div>

        <m.div
          ref={listRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="md:hidden">
            {family.map((member) => (
              <MemberRow key={member.id} member={member} />
            ))}
          </div>
          <div className="hidden md:grid md:grid-cols-3 md:gap-6">
            {family.map((member, index) => (
              <MemberColumn key={member.id} member={member} index={index} />
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}

function MemberLogo({ member }: { member: FamilyMember }) {
  return (
    <span className={`family-logo-${member.id} shrink-0`}>
      <FamilyCharacter id={member.id} className="h-[22px] w-auto md:h-[26px]" />
    </span>
  );
}

// Desktop: one column per member
function MemberColumn({ member, index }: { member: FamilyMember; index: number }) {
  const className = "group block border-t border-light/13 pt-5 md:pt-6";
  const content = (
    <>
      {/* On tablets the longest label takes two lines: same height for all, so the names line up */}
      <span className="block font-mono text-[13px] text-light md:max-lg:min-h-[42px]">
        {String(index + 1).padStart(2, "0")} /{" "}
        <span className="uppercase" style={{ letterSpacing: "0.08em" }}>
          {member.kind}
        </span>
      </span>
      <h3 className="normal-case mt-4 md:mt-10 mb-2 md:mb-3 flex min-h-8 items-center gap-3 text-[20px] md:text-[24px] leading-[1.1] tracking-[-0.025em] font-bold text-light">
        {member.name}
        <MemberLogo member={member} />
        {member.to && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-light/30 transition-colors duration-300 group-hover:border-light group-hover:bg-light group-hover:text-dark">
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </span>
        )}
      </h3>
      <p className="text-body text-[#a1a1a1] max-w-[340px]">{member.description}</p>
    </>
  );

  return member.to ? (
    <TransitionLink to={member.to} className={className} onClick={() => trackMember(member)}>
      {content}
    </TransitionLink>
  ) : (
    <div className={className}>{content}</div>
  );
}

// Mobile: one row per member (name, logo, what it is and arrow), separated by thin lines
function MemberRow({ member }: { member: FamilyMember }) {
  const className = "flex items-center justify-between gap-4 border-t border-light/13 py-5 last:border-b";
  const content = (
    <>
      <span className="flex flex-col gap-1">
        <span className="flex items-center gap-3 font-heading text-[22px] font-bold leading-[1.1] tracking-[-0.025em] text-light">
          {member.name}
          <MemberLogo member={member} />
        </span>
        <span className="text-[14px] text-[#a1a1a1]">{member.kind}</span>
      </span>
      {member.to && <ArrowRight className="h-4 w-4 shrink-0 text-light" strokeWidth={1.5} />}
    </>
  );

  return member.to ? (
    <TransitionLink to={member.to} className={className} onClick={() => trackMember(member)}>
      {content}
    </TransitionLink>
  ) : (
    <div className={className}>{content}</div>
  );
}
