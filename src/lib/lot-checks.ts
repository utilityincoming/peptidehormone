// What a research-use lot has to show before its label means anything. Shared by
// the /available status index and the monograph handoff so the two never drift.
// Editorial guidance only: the site names no supplier to buy from and links to none.
export const LOT_CHECKS: readonly { title: string; body: string }[] = [
  { title: "Lot-specific COA", body: "A certificate that names the lot in hand, not a generic spec sheet." },
  { title: "Identity tests", body: "Third-party HPLC plus mass spectrometry, read against the claimed sequence." },
  { title: "Research-use framing", body: "Labeled for research, not as a drug, a supplement, or a personal protocol." },
];
