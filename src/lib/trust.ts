import { billingEnabled } from "./billing";

// The site's no-affiliate statement, in one set of words. Every surface that
// makes the claim renders this constant so the wording cannot drift.
export const NO_AFFILIATE =
  "Peptide Hormone carries no affiliate links, referral codes, or sponsored placements, and links to no supplier.";

export function fundingStatement() {
  const terms = billingEnabled()
    ? "The optional Research Pass pays for more questions. Payment has no bearing on the evidence grades."
    : "Nothing here is sold. The agent is free while we test it, with a daily question limit so it stays affordable.";
  return NO_AFFILIATE + " " + terms;
}
