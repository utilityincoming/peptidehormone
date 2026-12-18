import type { ReactNode } from "react";

/* Heraldic-brutalist family marks. One symmetry per family, drawn in a 96px
   tile so 16/24/48/96 stay centered. Single ink via currentColor. The brass
   edge is a border on the tile, not a second ink in the mark. */

const MARKS: Record<string, ReactNode> = {
  "incretins-metabolic": (
    <g fill="currentColor">
      <path d="M48 14 74 38H58L48 28 38 38H22Z" />
      <path d="M48 82 74 58H58L48 68 38 58H22Z" />
    </g>
  ),
  "growth-repair": (
    <g fill="currentColor">
      <path d="M16 76H80V84H16Z" />
      <path d="M22 64H30V76H22Z M34 52H42V76H34Z M46 40H54V76H46Z M58 28H66V76H58Z M70 16H78V76H70Z" />
    </g>
  ),
  melanocortins: (
    <g fill="currentColor">
      <path d="M48 40H56V56H48Z" />
      <path d="M48 14 56 32H40Z M70 26 58 40V32Z M78 52 60 56V46Z M62 78 52 60H60Z M26 70 40 58H48Z M18 44 36 48V56Z" />
    </g>
  ),
  neuropeptides: (
    <g fill="currentColor">
      <path d="M40 68H56V82H40Z" />
      <path d="M48 68 22 28H36L48 48 60 28H74Z" />
    </g>
  ),
  "gut-appetite": (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M16 16H80V80H16Z M28 28H68V68H28Z M40 40H56V56H40Z"
    />
  ),
  "reproductive-gonadal": (
    <g fill="currentColor">
      <path d="M14 42H32L48 26 64 42H82L48 12Z" />
      <path d="M14 54H32L48 70 64 54H82L48 84Z" />
    </g>
  ),
  adipokines: (
    <g fill="currentColor">
      <path d="M18 64A30 30 0 0 1 78 64H64A16 16 0 0 0 32 64Z" />
      <path d="M44 62 62 28H52L46 48H40Z" />
    </g>
  ),
  "calcium-bone": (
    <g fill="currentColor">
      <path d="M14 38H82V48H14Z M44 48H52V68H44Z M28 68H68V78H28Z" />
      <path d="M18 26H32V38H18Z M64 26H78V38H64Z" />
    </g>
  ),
  cardiovascular: (
    <path fill="currentColor" d="M10 52H32L44 52 48 22 54 66 62 52H86V62H66L54 78 48 36 40 62H10Z" />
  ),
  "muscle-tgfb": (
    <g fill="currentColor">
      <path d="M18 18H78V30H18Z" />
      <path d="M48 80 72 42H58V30H38V42H24Z" />
    </g>
  ),
  repair: (
    <g fill="currentColor">
      <path d="M10 42H34V54H10Z M62 42H86V54H62Z" />
      <path d="M48 26 70 48 48 70 26 48Z" />
    </g>
  ),
  mitochondrial: (
    <g fill="currentColor">
      <path fillRule="evenodd" d="M20 30H76A14 14 0 0 1 76 66H20A14 14 0 0 1 20 30Z M32 38H64A6 6 0 0 1 64 58H32A6 6 0 0 1 32 38Z" />
      <path d="M36 48 44 40V46H52L60 40V46H66L56 56H48L40 56V50H36Z" />
    </g>
  ),
};

const FALLBACK: ReactNode = (
  <path fill="currentColor" d="M48 16 80 48 48 80 16 48Z" />
);

export const FAMILY_SYMMETRY: Record<string, string> = {
  "incretins-metabolic": "Twofold mirror of one response curve.",
  "growth-repair": "Repeated pulses rising from one baseline.",
  "melanocortins": "Fivefold spokes from one receptor hub.",
  neuropeptides: "Bilateral branches from one soma.",
  "gut-appetite": "Concentric rings from one source.",
  "reproductive-gonadal": "A pulse mirrored across its midline.",
  adipokines: "One gauge arc and its needle.",
  "calcium-bone": "A balance beam with equal arms.",
  cardiovascular: "One spike on a flat baseline.",
  "muscle-tgfb": "A rise stopped by a horizontal cap.",
  repair: "Mirror symmetry across a joined break.",
  mitochondrial: "Twofold ellipse with a folded interior.",
};

const SIZES = [16, 24, 48, 96] as const;

export function FamilyMark({ slug }: { slug: string }) {
  return MARKS[slug] ?? FALLBACK;
}

export function FamilyEmblem({
  slug,
  size = 24,
  title,
}: {
  slug: string;
  size?: (typeof SIZES)[number];
  title?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      className="family-emblem"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <FamilyMark slug={slug} />
    </svg>
  );
}
