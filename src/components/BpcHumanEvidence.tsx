import Link from "next/link";
import type { InkPair } from "@/lib/figure-palette";
import { EvidenceTimeline } from "./figure/EvidenceTimeline";

export function BpcHumanEvidence({ n, pair }: { n: string; pair: InkPair }) {
  return (
    <section id="human-evidence" className="mt-12 scroll-mt-24" aria-labelledby="human-evidence-heading">
      <h2 id="human-evidence-heading" className="font-display text-2xl font-semibold">
        Human evidence
      </h2>
      <p className="mt-3 text-sm text-ink/60">
        Evidence snapshot from <time dateTime="2026-10">October 2026</time>
      </p>
      <div className="mt-4"><EvidenceTimeline slug="bpc-157" n={n} pair={pair} /></div>
      <p className="mt-4 text-sm leading-6 text-ink/70">
        Controlled evidence of benefit and longer-term safety remained unresolved at this review.{" "}
        <Link href="/insights/the-trial-that-hasnt-reported" className="text-accent hover:underline">
          Read the full review and trial history
        </Link>
        .
      </p>
    </section>
  );
}
