import { HORMONES } from "./hormones";
import { regulatoryFor } from "./regulatory";

export type Snapshot = Record<string, { tier: string; status: string }>;

export function snapshot(): Snapshot {
  return Object.fromEntries(HORMONES.map(h => [h.slug, {
    tier: h.evidence ?? "Established", status: regulatoryFor(h.slug)?.status ?? "unknown",
  }]));
}

export function draftChanges(previous: Snapshot, current: Snapshot) {
  const lines: string[] = [];
  for (const [slug, next] of Object.entries(current)) {
    const old = previous[slug];
    if (!old) continue;
    const changes = [];
    if (old.tier !== next.tier) changes.push(`Evidence grade changed from ${old.tier} to ${next.tier}.`);
    if (old.status !== next.status) changes.push(`US regulatory status changed from ${old.status} to ${next.status}.`);
    if (!changes.length) continue;
    const name = HORMONES.find(h => h.slug === slug)?.name ?? slug;
    lines.push(`- [${name}](https://peptidehormone.com/hormones/${slug}) — ${changes.join(" ")}`);
  }
  if (!lines.length) return null;
  return ["# Evidence updates · Draft for manual review", "",
    "Verify each source, jurisdiction and review date before publication. Nothing has been sent.", "",
    ...lines, "", "[How we grade evidence](https://peptidehormone.com/methodology)", ""].join("\n");
}
