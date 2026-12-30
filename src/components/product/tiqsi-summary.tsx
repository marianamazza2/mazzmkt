import { Check } from "lucide-react";
import { BookCallButton } from "@/components/product/book-call-button";
import { Molinillo } from "@/components/brand/molinillo";

export type TiqsiSummaryData = {
  blocks: { label: string; text: string }[];
  includesLabel: string;
  includes: string[];
  /** Timing and conditions, in mono under the button (no price) */
  note: string;
};

function Label({ children }: { children: string }) {
  return (
    <h2
      className="flex items-center gap-3 border-b border-light/13 pb-4 font-mono text-[11px] font-medium uppercase text-light md:text-[13px]"
      style={{ letterSpacing: "0.13em" }}
    >
      <Molinillo className="h-[0.95em] w-[0.95em]" />
      {children}
    </h2>
  );
}

// Only what the video and the close-ups do not say: who it is for, when it hands over to the team,
// what is included and the conditions.
export function TiqsiSummary({ data, location }: { data: TiqsiSummaryData; location: string }) {
  return (
    <section id="incluye" className="scroll-mt-20 pb-16">
      <div className="grid gap-12 md:rounded-sm md:border md:border-light/13 md:p-8 lg:grid-cols-2 lg:gap-24 lg:p-12">
        <div className="flex flex-col gap-10">
          {data.blocks.map((block) => (
            <div key={block.label}>
              <Label>{block.label}</Label>
              <p className="text-body mt-4 max-w-xl text-light/80">{block.text}</p>
            </div>
          ))}
        </div>
        <div>
          <Label>{data.includesLabel}</Label>
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {data.includes.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 border-b border-light/13 py-3 font-mono text-[11px] uppercase text-light/80 md:text-[13px]"
                style={{ letterSpacing: "0.08em" }}
              >
                <Check className="h-4 w-4 shrink-0 text-light" strokeWidth={1.5} />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 md:mt-10">
            <BookCallButton location={location} label="Pide tu demo" />
            <p className="mt-4 font-mono text-[11px] font-medium uppercase leading-[1.6] text-light/60 md:text-[13px]" style={{ letterSpacing: "0.08em" }}>
              {data.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
