import { FAMILIES } from "./families";

// Editorial order follows the family directory, never a biological ranking.
export function familyIndex(slug: string) {
  const index = FAMILIES.findIndex(f => f.slug === slug);
  if (index < 0) return undefined;
  const number = String(index + 1).padStart(2, "0");
  return { index, number, total: FAMILIES.length };
}
