import { FAMILIES } from "./families";
import { HORMONES } from "./hormones";
import { INDEX_ESSAYS, INSIGHTS } from "./insights";
import { uniqueComparePairs } from "./compare";
import { TOOLS } from "./tools";

// Only independently canonical essays appear in sitewide totals.
export const relatedEssayCount = INSIGHTS.length - INDEX_ESSAYS.length;

export const referenceCounts = {
  molecules: HORMONES.length,
  families: FAMILIES.length,
  comparisons: uniqueComparePairs().length,
  tools: TOOLS.length,
  essays: INDEX_ESSAYS.length,
};
