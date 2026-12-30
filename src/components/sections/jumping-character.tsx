import { useEffect, useRef, useState, type RefObject } from "react";
import { FamilyCharacter } from "@/components/brand/family-character";
import { whenReadable } from "@/lib/when-readable";

/** Only where the first two cards fit on screen */
const DESKTOP_WIDTH = 1024;
/** Distance from the side of a card to the center of the character */
const CORNER = 32;
/** Turn towards the next card (degrees) */
const TURN = 30;

// Little hops, so it walks along the cards instead of flying over them
const HOP_LENGTH = 130;
const HOP_HEIGHT = 17;
const HOP_TIME = 430;
/** Time on the ground between hops */
const GROUND_TIME = 170;

// Moments before the first hop, in milliseconds
const RISE = 400;
const STAND = 700;
const TURNED = 1450;
const FIRST_HOP = 1600;
/** Pause before the last hop, which goes behind the second card */
const PAUSE = 800;
const DIVE_TIME = 760;
const DIVE_LENGTH = 50;
/** Distance from the last stop to the carousel counter */
const COUNTER_GAP = 90;

// The scene plays once per visit, not every time the home page is opened
let hasPlayed = false;

/**
 * The mazzmkt logo comes out from behind the first project card, turns to the right and goes in little
 * hops to the second one. Before reaching the counter it stops, and the next hop takes it behind that card.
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
function body({ turn = 0, width = 1, height = 1 }) {
  return `perspective(140px) rotateY(${turn}deg) scale(${width}, ${height})`;
}

type Step = [time: number, transform: string, easing?: string];
type Hop = { start: number; end: number; from: number; to: number };

/** Hops from the first card to the second and along it, up to just before the counter */
function planHops(rail: HTMLElement, width: number): Hop[] {
  const [first, second] = Array.from(rail.children) as HTMLElement[];
  const left = (card: HTMLElement) => card.offsetLeft - first.offsetLeft;
  const counter = rail.closest("section")?.querySelector("[data-project-counter]");
  const beforeCounter = counter
    ? counter.getBoundingClientRect().left - rail.getBoundingClientRect().left - COUNTER_GAP
    : left(second) + second.offsetWidth / 2;
  const start2 = left(second) + CORNER;
  const stops = [first.offsetWidth - CORNER, start2, Math.max(beforeCounter, start2 + HOP_LENGTH)];

  const hops: Hop[] = [];
  let start = FIRST_HOP;
  for (let i = 1; i < stops.length; i++) {
    const [origin, target] = [stops[i - 1], stops[i]];
    const count = Math.max(1, Math.round((target - origin) / HOP_LENGTH));
    for (let n = 0; n < count; n++) {
      const at = (step: number) => origin + ((target - origin) * step) / count - width / 2;
      hops.push({ start, end: start + HOP_TIME, from: at(n), to: at(n + 1) });
      start += HOP_TIME + GROUND_TIME;
    }
  }
  return hops;
}

function playScene(character: HTMLElement, rail: HTMLElement): Animation[] {
  const hops = planHops(rail, character.offsetWidth);
  const last = hops[hops.length - 1];
  const dive = last.end + PAUSE;
  const diveTop = dive + DIVE_TIME * 0.4;
  const end = dive + DIVE_TIME;
  const x = (px: number) => `translateX(${px}px)`;
  const y = (px: number) => `translateY(${px}px)`;
  // The two halves of a natural arc
  const up = "cubic-bezier(0.33, 0.67, 0.67, 1)";
  const down = "cubic-bezier(0.33, 0, 0.67, 0.33)";
  const soft = "ease-in-out";

  /** Animates an element through steps set at moments of the scene */
  const animateSteps = (element: Element, steps: Step[]) =>
    element.animate(
      steps.map(([time, transform, easing = "linear"]) => ({ offset: Math.min(time / end, 1), transform, easing })),
      { duration: end, fill: "both" },
    );

  const animations = [
    animateSteps(character, [
      [0, x(hops[0].from)],
      ...hops.flatMap(({ start, end, from, to }): Step[] => [[start, x(from)], [end, x(to)]]),
      [dive, x(last.to)],
      [end, x(last.to + DIVE_LENGTH)],
    ]),
  ];

  const heightLayer = character.querySelector("[data-height]");
  const bodyLayer = character.querySelector("[data-body]");
  const eyes = character.querySelector("[data-eyes]");
  if (!heightLayer || !bodyLayer || !eyes) return animations;

  animations.push(
    // Comes out (the dive into the audit button, backwards) and hops
    animateSteps(heightLayer, [
      [0, y(character.offsetHeight + 4), up],
      [RISE, y(-8), soft],
      [STAND, y(0)],
      ...hops.flatMap(({ start, end }): Step[] => [
        [start, y(0), up],
        [(start + end) / 2, y(-HOP_HEIGHT), down],
        [end, y(0)],
      ]),
      [dive, y(0), up],
      [diveTop, y(-HOP_HEIGHT - 5), "ease-in"],
      [end, y(character.offsetHeight + 4)],
    ]),
    // Thin while it comes out. Then it turns slowly to the right and gives a little on the ground between hops.
    // In the pause it faces front again, and it gets thin to go behind the card
    animateSteps(bodyLayer, [
      [0, body({ width: 0.62, height: 1.12 }), soft],
      [RISE, body({ width: 0.92, height: 1.03 }), soft],
      [STAND, body({}), soft],
      [TURNED, body({ turn: TURN }), soft],
      ...hops.flatMap(({ start, end }): Step[] => [
        [start - GROUND_TIME / 2, body({ turn: TURN, width: 1.04, height: 0.93 }), soft],
        [start + HOP_TIME * 0.3, body({ turn: TURN, width: 0.99, height: 1.02 }), soft],
        [end, body({ turn: TURN }), soft],
      ]),
      [last.end + PAUSE * 0.7, body({}), soft],
      [dive - 30, body({ width: 1.06, height: 0.9 }), soft],
      [diveTop, body({ width: 0.92, height: 1.03 }), soft],
      [end, body({ width: 0.62, height: 1.12 })],
    ]),
    // The eyes go first: they look to the right just before the body turns, and down before the last hop
    animateSteps(eyes, [
      [0, "none"],
      [STAND - 100, "none", soft],
      [STAND + 250, x(18)],
      [last.end + 100, x(18), soft],
      [last.end + PAUSE * 0.6, y(18)],
      [end, y(18)],
    ]),
  );

  // The two upper pieces are its arms: folded while it comes out, they open at the top and lift a little in each hop
  for (const [selector, side] of [[".family-arm-left", 1], [".family-arm-right", -1]] as const) {
    const arm = character.querySelector(selector);
    if (!arm) continue;
    const pose = (angle: number) => `rotate(${angle * side}deg)`;
    animations.push(
      animateSteps(arm, [
        [0, pose(30), soft],
        [RISE, pose(-8), soft],
        [STAND, pose(0)],
        ...hops.flatMap(({ start, end }): Step[] => [
          [start, pose(0), soft],
          [(start + end) / 2, pose(9), soft],
          [end, pose(0)],
        ]),
        [dive, pose(0), soft],
        [diveTop, pose(-14), soft],
        [end, pose(30)],
      ]),
    );
  }

  return animations;
}
