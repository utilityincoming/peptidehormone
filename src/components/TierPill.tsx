import { accentRGB } from "@/lib/families";
import { compoundTierClasses } from "@/components/evidence";

/** Tier word in a pill. Colour is never the only signal: the name is always printed. */
export function TierPill({
  tier,
  familyAccent,
}: {
  tier: string;
  /** When set, the fill is that family colour at 8%. Otherwise the tier colour fills the pill. */
  familyAccent?: string;
}) {
  const style = familyAccent
    ? { background: `color-mix(in srgb, rgb(${accentRGB(familyAccent)}) 8%, transparent)` }
    : undefined;
  return (
    <span className={`tier-pill ${compoundTierClasses(tier)}`} style={style}>
      {tier}
    </span>
  );
}
