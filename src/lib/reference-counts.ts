import { FAMILIES } from "./families";
import { HORMONES } from "./hormones";
import { INSIGHTS } from "./insights";
import { uniqueComparePairs } from "./compare";
import { TOOLS } from "./tools";

export const referenceCounts = {
  molecules: HORMONES.length,
  families: FAMILIES.length,
  comparisons: uniqueComparePairs().length,
  tools: TOOLS.length,
  essays: INSIGHTS.length,
};
