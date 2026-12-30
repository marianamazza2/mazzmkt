import { useEffect, useRef, useState, type RefObject } from "react";
import { FamilyCharacter } from "@/components/brand/family-character";
import { whenReadable } from "@/lib/when-readable";

/** Only where the first two cards fit on screen */
const DESKTOP_WIDTH = 1024;
/** Distance from the right edge of a card to the center of the character */
const CORNER = 32;
const JUMP_HEIGHT = 62;

// Moments of the scene, in milliseconds
const STAND = 1600;
const JUMP_1 = 2100;
const LAND = 2720;
const JUMP_2 = 3800;
const END = 4380;

// The scene plays once per visit, not every time the home page is opened
let hasPlayed = false;

/**
 * The mazzmkt logo peeks out from behind the first project card, jumps to the second one and leaves the
 * screen towards the third, nudging the carousel: a hint that there is more to the right.
 * Place it next to the rail, inside a relative wrapper, with the rail above it (z-index) so the card hides it.
 * Decorative, and it goes away as soon as the visitor uses the carousel.
 */
export function JumpingCharacter({ rail: railRef }: { rail: RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const character = ref.current;
    const rail = railRef.current;
    if (!character || !rail || hasPlayed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animations: Animation[] = [];

    const finish = () => {
      rail.removeEventListener("scroll", leave);
      window.removeEventListener("resize", leave);
      setVisible(false);
    };
    const leave = () => {
      finish();
      character.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
    };

    const stopWaiting = whenReadable(
      rail,
      () => {
        hasPlayed = true;
        setVisible(true);
        animations = playScene(character, rail);
        animations[0].onfinish = finish;
        rail.addEventListener("scroll", leave, { passive: true });
        window.addEventListener("resize", leave);
      },
      () => window.innerWidth >= DESKTOP_WIDTH && rail.scrollLeft < 4,
    );

    return () => {
      stopWaiting();
      rail.removeEventListener("scroll", leave);
      window.removeEventListener("resize", leave);
      animations.forEach((animation) => animation.cancel());
    };
  }, [railRef]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-full left-0 z-0 hidden w-[34px] text-light lg:block ${visible ? "" : "opacity-0"}`}
    >
      <div data-height>
        <div data-squash className="origin-bottom">
          <FamilyCharacter id="mazzmkt" className="w-full" />
        </div>
      </div>
    </div>
  );
}

type Step = [time: number, transform: string, easing?: string];

/** Animates an element through steps set at moments of the scene */
function animateSteps(element: Element, steps: Step[]) {
  return element.animate(
    steps.map(([time, transform, easing = "linear"]) => ({ offset: time / END, transform, easing })),
    { duration: END, fill: "both" },
  );
}

function playScene(character: HTMLElement, rail: HTMLElement): Animation[] {
  const [first, second] = Array.from(rail.children) as HTMLElement[];
  const half = character.offsetWidth / 2;
  const cornerOf = (card: HTMLElement) => card.offsetLeft - first.offsetLeft + card.offsetWidth - CORNER - half;
  const x = (px: number) => `translateX(${px}px)`;
  const y = (px: number) => `translateY(${px}px)`;
  const height = character.offsetHeight;
  const up = "cubic-bezier(0.2, 0.6, 0.4, 1)";
  const down = "cubic-bezier(0.6, 0, 0.8, 0.4)";
  const halfway = (from: number, to: number) => (from + to) / 2;

  const animations = [
    animateSteps(character, [
      [0, x(cornerOf(first))],
      [JUMP_1, x(cornerOf(first))],
      [LAND, x(cornerOf(second))],
      [JUMP_2, x(cornerOf(second))],
      [END, x(rail.offsetWidth + half * 3)],
    ]),
  ];

  const heightLayer = character.querySelector("[data-height]");
  const squashLayer = character.querySelector("[data-squash]");
  const eyes = character.querySelector("[data-eyes]");
  if (!heightLayer || !squashLayer || !eyes) return animations;

  animations.push(
    // Peeks out, comes up with a hop, jumps, lands with a small bounce and jumps again
    animateSteps(heightLayer, [
      [0, y(height + 4), "ease-out"],
      [350, y(height * 0.55)],
      [1150, y(height * 0.55), "ease-in-out"],
      [1260, y(height * 0.7), up],
      [1450, y(-16), down],
      [STAND, y(0)],
      [JUMP_1, y(0), up],
      [halfway(JUMP_1, LAND), y(-JUMP_HEIGHT), down],
      [LAND, y(0)],
      [LAND + 80, y(0), up],
      [LAND + 190, y(-6), down],
      [LAND + 300, y(0)],
      [JUMP_2, y(0), up],
      [halfway(JUMP_2, END), y(-JUMP_HEIGHT), down],
      [END, y(0)],
    ]),
    // Crouches before each jump and gives a little when it lands
    animateSteps(squashLayer, [
      [0, "none"],
      [STAND, "scale(1.08, 0.86)"],
      [STAND + 130, "none"],
      [JUMP_1 - 180, "none", "ease-in-out"],
      [JUMP_1 - 40, "scale(1.12, 0.78)"],
      [JUMP_1 + 60, "scale(0.94, 1.08)"],
      [LAND - 40, "none"],
      [LAND + 50, "scale(1.14, 0.76)"],
      [LAND + 180, "none"],
      [JUMP_2 - 180, "none", "ease-in-out"],
      [JUMP_2 - 40, "scale(1.12, 0.78)"],
      [JUMP_2 + 60, "scale(0.94, 1.08)"],
      [END, "none"],
    ]),
    // Looks to both sides while it peeks out, and to the right before each jump
    animateSteps(eyes, [
      [0, "none"],
      [450, "none", "ease-in-out"],
      [550, x(-16)],
      [780, x(-16), "ease-in-out"],
      [900, x(16)],
      [1120, x(16), "ease-in-out"],
      [1250, "none"],
      [STAND + 150, "none", "ease-in-out"],
      [STAND + 270, x(16)],
      [LAND, x(16), "ease-in-out"],
      [LAND + 200, "none"],
      [LAND + 480, "none", "ease-in-out"],
      [LAND + 600, x(16)],
      [END, x(16)],
    ]),
    // The push of the last jump: the carousel gives way and comes back
    rail.animate([{ transform: "none" }, { transform: "translateX(-18px)" }, { transform: "none" }], {
      duration: 650,
      delay: END - 220,
      easing: "ease-in-out",
    }),
  );

  // The two upper pieces are its arms: they flap in the air
  for (const [selector, side] of [[".family-arm-left", 1], [".family-arm-right", -1]] as const) {
    const arm = character.querySelector(selector);
    if (!arm) continue;
    for (const [from, to] of [[JUMP_1, LAND], [JUMP_2, END]]) {
      animations.push(
        arm.animate([{ transform: `rotate(${-14 * side}deg)` }, { transform: `rotate(${24 * side}deg)` }], {
          duration: (to - from) / 6,
          delay: from,
          iterations: 6,
          direction: "alternate",
          easing: "ease-in-out",
        }),
      );
    }
  }

  return animations;
}
