import { ArrowRight } from "lucide-react";
import { TransitionLink } from "@/components/transition/transition-link";
import { trackEvent } from "@/lib/analytics";
import { bookingUrl } from "@/data/booking";

// Booking button: opens Calendly (bookingUrl) or, if there is no link, goes to /contacto.
// "label": "Reservar llamada" by default; the Tiqsi page uses "Pide tu demo".
// "solid": white filled button, the main action of the screen.
// "onLight": for white blocks (dark border and text).
// "hero": page header version; on mobile it is the only filled button and takes the full width.
export function BookCallButton({
  location,
  label = "Reservar llamada",
  onLight = false,
  hero = false,
  solid = false,
  className: extra = "",
}: {
  location: string;
  label?: string;
  onLight?: boolean;
  hero?: boolean;
  solid?: boolean;
  className?: string;
}) {
  const tone = solid
    ? "border-light bg-light text-dark hover:bg-light/85"
    : onLight
      ? "border-dark/30 text-dark hover:border-dark"
      : "border-light/30 text-light hover:border-light";
  const className = `inline-flex items-center justify-center rounded-[40px] border ${
    hero ? "gap-3 px-4 max-md:border-light max-md:bg-light max-md:text-dark" : solid ? "gap-2 px-4 md:gap-3" : "gap-3 px-6"
  } md:px-8 py-[15px] text-[13px] font-semibold uppercase transition-colors font-mono ${tone} ${extra}`;
  const track = () => trackEvent("cta_click", { location, label: label.toLowerCase().replace(/\s+/g, "_") });
  const content = (
    <>
      {label}
      <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
    </>
  );

  if (bookingUrl) {
    return (
      <a
        href={bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={{ letterSpacing: "0.09em" }}
        onClick={track}
      >
        {content}
      </a>
    );
  }

  return (
    <TransitionLink to="/contacto" className={className} style={{ letterSpacing: "0.09em" }} onClick={track}>
      {content}
    </TransitionLink>
  );
}
