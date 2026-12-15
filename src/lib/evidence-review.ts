import type { LiveEvidence } from "./evidence-live";

type Snapshot = Record<string, LiveEvidence>;

// A review flag never assigns a stage or changes an evidence tier.
export function reviewEvidence(previous: Snapshot, next: Snapshot, slugs: string[]) {
  const catalog = new Set(slugs);
  if (!catalog.size || Object.keys(next).some(slug => !catalog.has(slug))) {
    throw new Error("Snapshot and catalog differ");
  }
  const flags: string[] = [];
  for (const slug of catalog) {
    const row = next[slug];
    if (!row?.terms.length) throw new Error(`Missing evidence for ${slug}`);
    const { trials, papers } = row;
    for (const count of [trials.total, trials.recruiting, trials.phase1, trials.phase2,
      trials.phase3, trials.phase4, papers.total, papers.recent, papers.recentSince]) {
      if (!Number.isSafeInteger(count) || count < 0) throw new Error(`Invalid count for ${slug}`);
    }
    // A combined phase may appear in more than one bin.
    if (Math.max(trials.recruiting, trials.phase1, trials.phase2, trials.phase3, trials.phase4) > trials.total ||
        papers.recent > papers.total) throw new Error(`Inconsistent counts for ${slug}`);

    const old = previous[slug];
    const changes: string[] = [];
    if (!old) changes.push("new coverage");
    else {
      if (JSON.stringify(row.terms) !== JSON.stringify(old.terms)) changes.push("search terms changed");
      for (const key of ["trials", "papers"] as const) {
        const from = old[key].total;
        const to = row[key].total;
        if (from !== to && (!from || !to || Math.abs(to - from) >= Math.max(5, from * 0.25))) {
          changes.push(`${key} ${from} → ${to}`);
        }
      }
    }
    if (changes.length) flags.push(`- **${slug}** — ${changes.join(", ")} · [registry](${row.urls.trials}) · [PubMed](${row.urls.papers})`);
  }
  for (const slug of Object.keys(previous)) {
    if (!catalog.has(slug)) flags.push(`- **${slug}** — removed from catalog`);
  }
  return flags;
}
