import { getFamily } from "@/lib/families";
import type { ReactNode } from "react";

/* Heraldic-brutalist family marks on one 96-unit tile. Every mark is drawn in
   one ink (currentColor) at one stroke weight, W, so 16/24/48/96 share a
   texture. Each family owns one symmetry, and no two families share one:
   the repeated part is drawn once and copied by rotation or reflection, so
   the symmetry is exact, not eyeballed. Ink is balanced on the tile's center
   (centroid within 2 units) and kept to a narrow coverage band so no mark
   reads heavier than another; tests/browser/family-emblems.spec.ts measures
   both. The brass edge is a border on the tile, not a second ink. */

const W = 10;
const C = 48;
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: W, strokeLinejoin: "miter" as const, strokeLinecap: "butt" as const };
const turns = (n: number, part: ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(360 / n) * i} ${C} ${C})`}>{part}</g>);
const polar = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)].map((v) => +v.toFixed(2));
};
const hexagon = Array.from({ length: 6 }, (_, i) => polar(27, i * 60).join(" ")).join(" L");

const MARKS: Record<string, ReactNode> = {
  /* D2: one response curve, mirrored across both axes. */
  "incretins-metabolic": <path {...stroke} d="M22 42 48 20 74 42 M22 54 48 76 74 54" />,
  /* Translation: one pulse, repeated three times along a baseline. */
  "growth-repair": <path {...stroke} d="M10 58H86M20 58V24M48 58V24M76 58V24" />,
  /* D5: five receptor spokes (MC1R–MC5R) from one hub. */
  melanocortins: (
    <g>
      <circle cx={C} cy={C} r="10" fill="currentColor" />
      {turns(5, <path {...stroke} d={`M${C} ${C - 17}V${C - 38}`} />)}
    </g>
  ),
  /* D1, vertical axis: two branches from one soma. */
  neuropeptides: (
    <g>
      <path {...stroke} d="M24 24 48 50 72 24 M48 50V84" />
      <circle cx={C} cy="50" r="11" fill="currentColor" />
    </g>
  ),
  /* D4: four signals into one square chamber. */
  "gut-appetite": <path {...stroke} d="M48 14V34M48 62V82M14 48H34M62 48H82M36 36H60V60H36Z" />,
  /* C2: a pulse up, answered by its point reflection. */
  "reproductive-gonadal": <path {...stroke} d="M14 60H34V34H48V62H62V36H82" />,
  /* C3: three droplets, each trailing an arc, turning one way. */
  adipokines: (
    <g>
      {turns(3, (
        <g>
          <path {...stroke} d={`M${polar(26, -50).join(" ")}A26 26 0 0 1 ${polar(26, 40).join(" ")}`} />
          <circle cx={polar(26, -50)[0]} cy={polar(26, -50)[1]} r="9" fill="currentColor" />
        </g>
      ))}
    </g>
  ),
  /* D6: the hexagonal mineral lattice cell, with its center. */
  "calcium-bone": (
    <g>
      <path {...stroke} d={`M${hexagon}Z`} />
      <circle cx={C} cy={C} r="7" fill="currentColor" />
    </g>
  ),
  /* Glide reflection: each beat is the last one flipped and moved on. */
  cardiovascular: <path {...stroke} d="M8 48 20 30 36 66 48 48 60 30 76 66 88 48" />,
  /* D1, horizontal axis: a source, its signal line, and the bar that stops it (the inhibition mark). */
  "muscle-tgfb": (
    <g>
      <circle cx="18" cy={C} r="11" fill="currentColor" />
      <path {...stroke} d="M18 48H60M71 22V74" />
    </g>
  ),
  /* C4: four unequal brackets closing in, one turn at a time. */
  repair: <g>{turns(4, <path {...stroke} d="M20 46V20H36" />)}</g>,
  /* Continuous rotation: a double membrane, ring around a core. */
  mitochondrial: (
    <g>
      <circle {...stroke} cx={C} cy={C} r="27" />
      <circle cx={C} cy={C} r="8" fill="currentColor" />
    </g>
  ),
};

const FALLBACK: ReactNode = (
  <path fill="currentColor" d="M48 16 80 48 48 80 16 48Z" />
);

export const FAMILY_SYMMETRY: Record<string, string> = {
  "incretins-metabolic": "Twofold mirror of one response curve.",
  "growth-repair": "One pulse repeated along a baseline.",
  "melanocortins": "Fivefold spokes from one receptor hub.",
  neuropeptides: "Bilateral branches from one soma.",
  "gut-appetite": "Fourfold signals into one chamber.",
  "reproductive-gonadal": "A pulse answered by its point reflection.",
  adipokines: "Threefold droplets turning one way.",
  "calcium-bone": "Sixfold lattice cell around its center.",
  cardiovascular: "Each beat glides into the next.",
  "muscle-tgfb": "A signal stopped by a bar, mirrored top to bottom.",
  repair: "Fourfold brackets closing in.",
  mitochondrial: "A ring around a core, the same from every angle.",
};

type EmblemSize = 16 | 24 | 48 | 96;

// next/og needs the SVG primitives directly, without nested component tags.
export function familyGlyph(slug: string) {
  return MARKS[slug] ?? FALLBACK;
}

export function FamilyMark({ slug }: { slug: string }) {
  return familyGlyph(slug);
}

export function FamilyEmblem({
  slug,
  size = 24,
  title,
}: {
  slug: string;
  size?: EmblemSize;
  title?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      className="family-emblem"
      data-family={slug}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <title>{title ?? getFamily(slug)?.name ?? slug}</title>
      <FamilyMark slug={slug} />
    </svg>
  );
}
