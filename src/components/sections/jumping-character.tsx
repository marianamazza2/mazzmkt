import { useEffect, useRef, useState, type RefObject } from "react";
import { FamilyCharacter } from "@/components/brand/family-character";
import { whenReadable } from "@/lib/when-readable";

/** Only where the first two cards fit on screen */
const DESKTOP_WIDTH = 1024;
/** Distance from the right edge of a card to the center of the character */
const CORNER = 32;
const JUMP_HEIGHT = 62;
/** Turn towards the next card before jumping, and lean while in the air (degrees) */
const TURN = 45;
const LEAN = 16;

// Moments of the scene, in milliseconds
const RISE = 370;
const STAND = 620;
const JUMP_1 = 1200;
const LAND = 1800;
const JUMP_2 = 2750;
const END = 3310;

// The scene plays once per visit, not every time the home page is opened
let hasPlayed = false;

/**
 * The mazzmkt logo comes out from behind the first project card, turns to the right, jumps to the second one
 * and leaves the screen towards the third, nudging the carousel: a hint that there is more to the right.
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
      {
        visible: 0.4,
        pause: 100,
        // The top edge of the cards, where it stands, has to be on screen
        canStart: () =>
          window.innerWidth >= DESKTOP_WIDTH && rail.scrollLeft < 4 && rail.getBoundingClientRect().top > 160,
      },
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
        <div data-body className="origin-bottom">
          <FamilyCharacter id="mazzmkt" className="w-full" />
        </div>
      </div>
    </div>
  );
}

/** Body pose. Always the same list of functions, so the browser can blend one pose into the next */
function body({ turn = 0, lean = 0, width = 1, height = 1 }) {
  return `perspective(140px) rotate(${lean}deg) rotateY(${turn}deg) scale(${width}, ${height})`;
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
  const bodyLayer = character.querySelector("[data-body]");
  const eyes = character.querySelector("[data-eyes]");
  if (!heightLayer || !bodyLayer || !eyes) return animations;

  animations.push(
    // Comes out (the dive into the audit button, backwards), jumps, lands with a small bounce and jumps again
    animateSteps(heightLayer, [
      [0, y(height + 4), up],
      [RISE, y(-12), "ease-in"],
      [STAND, y(0)],
      [JUMP_1, y(0), up],
      [halfway(JUMP_1, LAND), y(-JUMP_HEIGHT), down],
      [LAND, y(0)],
      [LAND + 80, y(0), up],
      [LAND + 180, y(-6), down],
      [LAND + 280, y(0)],
      [JUMP_2, y(0), up],
      [halfway(JUMP_2, END), y(-JUMP_HEIGHT), down],
      [END, y(0)],
    ]),
    // Thin while it comes out. Before each jump it turns to the right and crouches; it faces front after landing
    animateSteps(bodyLayer, [
      [0, body({ width: 0.62, height: 1.12 }), "ease-in-out"],
      [RISE, body({ width: 0.9, height: 1.04 }), "ease-in-out"],
      [STAND, body({ width: 1.08, height: 0.9 }), "ease-out"],
      [STAND + 120, body({}), "ease-in-out"],
      [JUMP_1 - 230, body({ turn: TURN })],
      [JUMP_1 - 170, body({ turn: TURN }), "ease-in-out"],
      [JUMP_1 - 40, body({ turn: TURN, width: 1.12, height: 0.78 }), "ease-out"],
      [JUMP_1 + 90, body({ turn: TURN, lean: LEAN, width: 0.96, height: 1.08 }), "ease-in-out"],
      [LAND - 40, body({ turn: TURN }), "ease-out"],
      [LAND + 50, body({ turn: TURN, width: 1.14, height: 0.76 }), "ease-out"],
      [LAND + 180, body({ turn: TURN }), "ease-in-out"],
      [LAND + 420, body({})],
      [JUMP_2 - 430, body({}), "ease-in-out"],
      [JUMP_2 - 230, body({ turn: TURN })],
      [JUMP_2 - 170, body({ turn: TURN }), "ease-in-out"],
      [JUMP_2 - 40, body({ turn: TURN, width: 1.12, height: 0.78 }), "ease-out"],
      [JUMP_2 + 90, body({ turn: TURN, lean: LEAN, width: 0.96, height: 1.08 }), "ease-in-out"],
      [END, body({ turn: TURN })],
    ]),
    // The eyes go first: they look to the right just before the body turns
    animateSteps(eyes, [
      [0, "none"],
      [STAND + 40, "none", "ease-in-out"],
      [STAND + 160, x(18)],
      [LAND + 180, x(18), "ease-in-out"],
      [LAND + 380, "none"],
      [JUMP_2 - 520, "none", "ease-in-out"],
      [JUMP_2 - 400, x(18)],
      [END, x(18)],
    ]),
    // The push of the last jump: the carousel gives way and comes back
    rail.animate([{ transform: "none" }, { transform: "translateX(-18px)" }, { transform: "none" }], {
      duration: 650,
      delay: END - 220,
      easing: "ease-in-out",
    }),
  );

  // The two upper pieces are its arms: folded while it comes out, they open at the top and flap in the air
  for (const [selector, side] of [[".family-arm-left", 1], [".family-arm-right", -1]] as const) {
    const arm = character.querySelector(selector);
    if (!arm) continue;
    const pose = (angle: number) => `rotate(${angle * side}deg)`;
    animations.push(
      arm.animate(
        [{ transform: pose(30) }, { offset: RISE / STAND, transform: pose(-14) }, { transform: pose(0) }],
        { duration: STAND, easing: "ease-in-out" },
      ),
    );
    for (const [from, to] of [[JUMP_1, LAND], [JUMP_2, END]]) {
      animations.push(
        arm.animate([{ transform: pose(-14) }, { transform: pose(24) }], {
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
