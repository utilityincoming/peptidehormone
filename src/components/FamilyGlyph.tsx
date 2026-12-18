import { FamilyMark } from "./FamilyEmblem";

/* The twelve family marks, same symmetry logic as the emblem tile, scaled
   into running text. Single ink. */

export function FamilyGlyph({
  slug,
  className = "",
}: {
  slug: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 96 96"
      className={`family-glyph ${className}`}
      aria-hidden
    >
      <FamilyMark slug={slug} />
    </svg>
  );
}
