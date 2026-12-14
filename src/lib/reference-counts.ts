import { FAMILIES } from "./families";
import { HORMONES } from "./hormones";
import { INDEX_ESSAYS } from "./insights";
import { uniqueComparePairs } from "./compare";
import { TOOLS } from "./tools";

export const referenceCounts = {
  molecules: HORMONES.length,
  families: FAMILIES.length,
  comparisons: uniqueComparePairs().length,
  tools: TOOLS.length,
  essays: INDEX_ESSAYS.length,
};
