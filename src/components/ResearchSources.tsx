import Link from "next/link";
import { LOT_CHECKS } from "@/lib/lot-checks";

/** Editorial handoff for monographs without a lot-check note. Stays on this site:
 *  the reference names no suppliers and links to none. */
export function ResearchSources({ name }: { name: string }) {
  return (
    <section aria-labelledby="checking-a-sample" className="source-utility">
      <h2 id="checking-a-sample" className="font-display text-base font-semibold">Checking a research sample</h2>
      <p className="mt-3 text-sm leading-6 text-ink/60">
        This reference names no suppliers of {name}. If a research-use sample is in question, these
        are the checks its identity depends on.
      </p>
      <details className="mt-3 text-sm"><summary className="cursor-pointer font-medium text-secondary">What a lot report should show</summary>
      <ul className="mt-3 space-y-2">
        {LOT_CHECKS.map((item) => (
          <li key={item.title}>
            <p className="text-sm font-medium text-ink">{item.title}</p>
            <p className="text-sm leading-6 text-ink/55">{item.body}</p>
          </li>
        ))}
      </ul>
      </details>
      <div className="mt-5 flex flex-col gap-2 text-sm">
        <Link href="/available" className="text-accent hover:underline">
          Research-use status of catalog peptides →
        </Link>
        <Link href="/insights/how-to-read-a-peptide-coa" className="text-ink/60 hover:text-accent">
          How to read a certificate of analysis
        </Link>
        <Link href="/glossary#evidence-tier" className="text-ink/60 hover:text-accent">
          What an evidence tier means
        </Link>
      </div>
    </section>
  );
}
