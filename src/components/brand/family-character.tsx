import { cn } from "@/lib/utils";

export type CharacterId = "mazzmkt" | "tiqsi" | "newcomer";

type Character = {
  viewBox: string;
  /** null while the character has no approved logo: only its eyes are shown */
  body: React.ReactNode;
  eyes: React.ReactNode;
  /** How far the eyes can travel, in viewBox units */
  reach: number;
};

// The MAZZMKT family: solid shapes and two eyes. They take the text color (currentColor).
// The third one (brand strategy product) has no logo yet, so it is just a pair of eyes.
const characters: Record<CharacterId, Character> = {
  mazzmkt: {
    viewBox: "0 0 628 574",
    body: (
      <>
        <polygon className="family-arm-left" points="0,0 115,26 144,46 212,160 71,128" />
        <polygon className="family-arm-right" points="628,0 513,26 484,46 416,160 557,128" />
        <polygon points="104,212 151,205 239,205 316,361 385,205 477,205 525,212 318,574" />
      </>
    ),
    eyes: (
      <>
        <circle cx="251" cy="128" r="28" />
        <circle cx="376" cy="128" r="28" />
      </>
    ),
    reach: 14,
  },
  tiqsi: {
    viewBox: "12 38 216 186",
    body: (
      <>
        <rect x="112" y="54" width="16" height="34" />
        <rect x="98" y="40" width="44" height="24" rx="12" />
        <path
          fillRule="evenodd"
          d="M26 190C26 122 64 78 120 78C176 78 214 122 214 190ZM80 110A32 32 0 0 0 80 174H160A32 32 0 0 0 160 110Z"
        />
        <rect x="12" y="200" width="216" height="24" rx="12" />
      </>
    ),
    eyes: (
      <>
        <rect x="78.5" y="124.5" width="21" height="35" rx="10.5" />
        <rect x="140.5" y="124.5" width="21" height="35" rx="10.5" />
      </>
    ),
    reach: 9,
  },
  newcomer: {
    viewBox: "0 0 240 190",
    body: null,
    eyes: (
      <>
        <circle cx="68" cy="130" r="17" />
        <circle cx="172" cy="130" r="17" />
      </>
    ),
    reach: 15,
  },
};

// Decorative drawing. Body and eyes are separate groups, so the hero can hide the body and keep the eyes.
// The eyes blink on their own (CSS) and follow the pointer inside a useWatchingEyes container.
export function FamilyCharacter({
  id,
  className,
}: {
  id: CharacterId;
  className?: string;
}) {
  const { viewBox, body, eyes, reach } = characters[id];
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      fill="currentColor"
      aria-hidden="true"
      className={cn("family-character block shrink-0 overflow-visible", `family-${id}`, className)}
    >
      {body && <g className="family-body">{body}</g>}
      <g data-eyes={reach}>
        <g className="family-blink">{eyes}</g>
        {/* Hero only: open eyes that fade in with the body, in case the blinking ones are closed */}
        <g className="family-eyes-open">{eyes}</g>
      </g>
    </svg>
  );
}
