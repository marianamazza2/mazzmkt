import { m } from "framer-motion";
import { SectionHeading } from "@/components/sections/section-heading";

export type TiqsiFeature = { image: string; alt: string; title: string; text: string };

// Product close-ups: real screens of Tiqsi, taken from the video, with one idea each
export function TiqsiFeatures({ number, items, note }: { number: string; items: TiqsiFeature[]; note: string }) {
  return (
    <section id="por-dentro" className="scroll-mt-20 border-t border-light/13 py-16 md:border-t-0">
      <SectionHeading number={number} hideNumberOnMobile label="El producto" title="Tiqsi, por dentro" />
      <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2 md:gap-y-14">
        {items.map((item) => (
          <m.li
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={item.image}
              alt={item.alt}
              width={1198}
              height={750}
              loading="lazy"
              className="aspect-[1198/750] w-full rounded-xl object-cover md:rounded-2xl"
            />
            <h3 className="normal-case mt-5 text-[22px] font-bold leading-[1.1] tracking-[-0.03em] text-light md:mt-6 md:text-[30px]">
              {item.title}
            </h3>
            <p className="text-body mt-2 max-w-xl text-light/67 md:mt-3">{item.text}</p>
          </m.li>
        ))}
      </ul>
      <p className="mt-10 text-[13px] text-light/60">{note}</p>
    </section>
  );
}
