import type { ReactNode } from "react";

/* One geometric symmetry per family, drawn in a 96px tile so 16/24/48/96
   stay optically centered. Single color via currentColor. */

const MARKS: Record<string, ReactNode> = {
  "incretins-metabolic": (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <path d="M28 36a20 20 0 1 0 40 0" />
      <path d="M28 60a20 20 0 1 1 40 0" />
    </g>
  ),
  "growth-repair": (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <path d="M24 68V52M36 68V44M48 68V36M60 68V28M72 68V20" />
      <path d="M20 72H76" />
    </g>
  ),
  melanocortins: (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <circle cx="48" cy="48" r="6" />
      <path d="M48 42V22M53.7 45.3 68 36.2M51.5 53.7 62 68M44.5 53.7 34 68M42.3 45.3 28 36.2" />
    </g>
  ),
  neuropeptides: (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <path d="M48 70V48M48 48 28 28M48 48 48 24M48 48 68 28" />
      <circle cx="48" cy="74" r="4" fill="currentColor" stroke="none" />
    </g>
  ),
  "gut-appetite": (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <path d="M48 48m-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0" />
      <path d="M48 48m-20 0a20 20 0 1 0 40 0a20 20 0 1 0-40 0" />
      <path d="M48 48m-30 0a30 30 0 1 0 60 0a30 30 0 1 0-60 0" />
    </g>
  ),
  "reproductive-gonadal": (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <path d="M20 48c8-16 16-16 24 0s16 16 24 0" />
      <path d="M20 48c8 16 16 16 24 0s16-16 24 0" opacity="0.45" />
    </g>
  ),
  adipokines: (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <path d="M22 58a26 26 0 0 1 52 0" />
      <path d="M48 58 66 34" />
      <circle cx="48" cy="58" r="3" fill="currentColor" stroke="none" />
    </g>
  ),
  "calcium-bone": (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <path d="M22 40H74M48 40 34 62H62Z" />
      <path d="M30 40v8M66 40v8" />
    </g>
  ),
  cardiovascular: (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <path d="M16 52H36L44 52 48 24 52 72 60 52H80" />
    </g>
  ),
  "muscle-tgfb": (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <path d="M24 28H72" />
      <path d="M48 68V36M36 48 48 36 60 48" />
    </g>
  ),
  repair: (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <path d="M16 48H36M60 48H80" />
      <path d="M36 48 48 36 60 48 48 60Z" />
    </g>
  ),
  mitochondrial: (
    <g fill="none" stroke="currentColor" strokeWidth="4">
      <ellipse cx="48" cy="48" rx="30" ry="18" />
      <path d="M28 48 36 36v24L48 36v24L60 36v24L68 48" />
    </g>
  ),
};

export const FAMILY_SYMMETRY: Record<string, string> = {
  "incretins-metabolic": "Twofold mirror of one response curve.",
  "growth-repair": "Repeated pulses rising from one baseline.",
  melanocortins: "Fivefold spokes from one receptor hub.",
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

export function FamilyEmblem({
  slug,
  size = 24,
  title,
}: {
  slug: string;
  size?: (typeof SIZES)[number];
  title?: string;
}) {
  const mark = MARKS[slug];
  if (!mark) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect x="1" y="1" width="94" height="94" fill="none" stroke="currentColor" strokeWidth="2" />
      {mark}
    </svg>
  );
}
