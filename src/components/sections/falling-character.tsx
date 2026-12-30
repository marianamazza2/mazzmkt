import { useEffect, useRef, useState, type RefObject } from "react";
import { FamilyCharacter } from "@/components/brand/family-character";
import { useWatchingEyes } from "@/hooks/use-watching-eyes";

/** Time the visitor gets to read the headline before the fall */
const READING_PAUSE = 600;
/** From the landing to standing still */
const RECOVERY = 2100;
/** Below this width the button sits under the text, so the fall is short */
const DESKTOP_WIDTH = 1024;
const SHORT_FALL = 64;
/** Angle at which the logo lies on its side: its tip and one upper corner touch the button.
    Negative: it stands at the right end of the button, so it falls towards the center */
const LYING = -60;

// The fall happens once per visit: when coming back to the home page the character is already standing
let hasLanded = false;

/**
 * The mazzmkt logo falls from behind the header, lands on its side on top of the button, gets up and
 * stays standing on it. Place it inside a relative wrapper around the button: the wrapper dips with the landing.
 * It starts when the whole trigger is readable. Decorative, and it never blocks the button.
 */
export function FallingCharacter({ trigger }: { trigger: RefObject<HTMLElement | null> }) {
  const fallRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useWatchingEyes(fallRef);

  useEffect(() => {
    const fall = fallRef.current;
    const card = trigger.current;
    if (!fall || !card) return;

    if (hasLanded || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    let timer = 0;
    let animations: Animation[] = [];

    const start = () => {
      // The cookie dialog covers the page: wait until it is answered
      if (document.querySelector("[data-cookie-dialog]")) {
        timer = window.setTimeout(start, READING_PAUSE);
        return;
      }
      observer.disconnect();
      hasLanded = true;
      setVisible(true);
      animations = playFall(fall);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        const readable =
          entry.intersectionRatio >= 0.98 ||
          // Screens shorter than the card
          entry.intersectionRect.height >= (entry.rootBounds?.height ?? Infinity) * 0.9;
        if (readable) timer = window.setTimeout(start, READING_PAUSE);
      },
      { rootMargin: "-80px 0px 0px 0px", threshold: [0, 0.25, 0.5, 0.75, 0.98] },
    );
    observer.observe(card);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [trigger]);

  return (
    <div
      ref={fallRef}
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-full right-[20px] z-10 mb-[2px] w-[34px] text-light lg:right-[17px] lg:w-[42px] ${visible ? "" : "opacity-0"}`}
    >
      {/* Turns around the tip of the logo, the point it stands on */}
      <div data-tilt className="origin-[50.6%_100%]">
        <FamilyCharacter id="mazzmkt" className="w-full" />
      </div>
    </div>
  );
}

function playFall(fall: HTMLElement): Animation[] {
  const button = fall.parentElement;
  const tilt = fall.querySelector("[data-tilt]");
  const eyes = fall.querySelector("[data-eyes]");
  const eyelids = fall.querySelector(".family-blink");
  const arms = [
    { element: fall.querySelector(".family-arm-left"), side: 1 },
    { element: fall.querySelector(".family-arm-right"), side: -1 },
  ];
  if (!button || !tilt || !eyes || !eyelids) return [];

  const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
  const toHeader = Math.max(button.getBoundingClientRect().top - headerBottom, SHORT_FALL);
  const isShort = window.innerWidth < DESKTOP_WIDTH;
  const distance = isShort ? Math.min(toHeader, SHORT_FALL) : toHeader;
  const fallTime = Math.min(950, 330 + distance * 1.1);
  const recovery = { duration: RECOVERY, delay: fallTime };

  const animations = [
    fall.animate(
      [{ transform: `translateY(${-distance}px)` }, { transform: "none" }],
      { duration: fallTime, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
    ),
    tilt.animate(
      [0, 12, -14, 10, LYING].map((angle) => ({ transform: `rotate(${angle}deg)`, easing: "ease-in-out" })),
      { duration: fallTime },
    ),
    // Lands, small bounce, lies there, tries to get up, fails, gets up and wobbles until it is steady
    tilt.animate(
      [
        { offset: 0, transform: `rotate(${LYING}deg)`, easing: "ease-out" },
        { offset: 0.06, transform: `rotate(${LYING + 13}deg)`, easing: "ease-in" },
        { offset: 0.12, transform: `rotate(${LYING}deg)` },
        { offset: 0.34, transform: `rotate(${LYING}deg)`, easing: "ease-out" },
        { offset: 0.43, transform: `rotate(${LYING + 20}deg)`, easing: "ease-in" },
        { offset: 0.5, transform: `rotate(${LYING}deg)` },
        { offset: 0.56, transform: `rotate(${LYING}deg)`, easing: "ease-in-out" },
        { offset: 0.7, transform: "rotate(15deg)", easing: "ease-in-out" },
        { offset: 0.8, transform: "rotate(-9deg)", easing: "ease-in-out" },
        { offset: 0.89, transform: "rotate(5deg)", easing: "ease-in-out" },
        { offset: 1, transform: "none" },
      ],
      recovery,
    ),
    // The button sinks a little with the landing
    button.animate(
      [{ transform: "none" }, { transform: "translateY(6px)" }, { transform: "translateY(-2px)" }, { transform: "none" }],
      { duration: 380, delay: fallTime, easing: "ease-out" },
    ),
    // Eyes wide open while falling, shut with the landing
    eyelids.animate([{ transform: "scale(1.3)" }, { transform: "scale(1.3)" }], { duration: fallTime }),
    eyelids.animate(
      [
        { offset: 0, transform: "scaleY(0.1)" },
        { offset: 0.2, transform: "scaleY(0.1)" },
        { offset: 0.25, transform: "none" },
        { offset: 0.29, transform: "scaleY(0.1)" },
        { offset: 0.33, transform: "none" },
        { offset: 1, transform: "none" },
      ],
      recovery,
    ),
    // Once standing, it looks down at the button
    eyes.animate(
      [{ transform: "none" }, { offset: 0.2, transform: "translateY(18px)" }, { offset: 0.75, transform: "translateY(18px)" }, { transform: "none" }],
      { duration: 1200, delay: fallTime + RECOVERY, easing: "ease-in-out" },
    ),
  ];

  if (isShort) animations.push(fall.animate([{ opacity: 0 }, { opacity: 1 }], { duration: fallTime * 0.4 }));

  // The two upper pieces are its arms: they flap while falling and push when it gets up
  for (const { element, side } of arms) {
    if (!element) continue;
    const pose = (angle: number) => `rotate(${angle * side}deg)`;
    animations.push(
      element.animate([{ transform: pose(-16) }, { transform: pose(26) }], {
        duration: 95,
        iterations: Math.ceil(fallTime / 95),
        direction: "alternate",
        easing: "ease-in-out",
      }),
      element.animate(
        [0, 0, 0, 0, -22, 0, -26, 16, -16, 12, -6, 0].map((angle) => ({ transform: pose(angle), easing: "ease-in-out" })),
        recovery,
      ),
    );
  }

  return animations;
}
