import { continuationFor } from "@/lib/reading-paths";
import { EssayDates } from "./InsightCard";
import { AskResearch } from "@/components/AskResearch";
import { getHormone } from "@/lib/hormones";
import type { Insight } from "@/lib/insights";
import { getFamily } from "@/lib/families";
import { FamilyGlyph } from "./FamilyGlyph";
import { SequenceAnchor } from "./SequenceAnchor";

export function EssayAnchor({ post }: { post: Insight }) {
  const subject = post.hormones?.[0] && getHormone(post.hormones[0]);
  const family = getFamily(post.family);
  return (
    <>
    <div className="essay-anchor">
      <FamilyGlyph slug={post.family} className="size-6 shrink-0" />
      <span>{subject ? subject.name : family?.name ?? "Peptide science"}</span>
      {subject && <SequenceAnchor hormone={subject} />}
    </div>
    <p data-editor className="mt-3 text-sm text-secondary">{post.writer ? `By ${post.writer}` : "Peptide Hormone"} · <EssayDates post={post} /></p>
    </>
  );
}

export function EssayClose({ post }: { post: Insight }) {
  const subject = post.hormones?.[0] && getHormone(post.hormones[0]);
  const next = continuationFor(post.slug);
  return (
    <>
      <AskResearch source="essay" topic={subject ? subject.name : post.title}
        question={`Which human studies support the claims in “${post.title}” about ${subject ? subject.name : post.draftTopic ?? post.summary} and what remains uncertain? Cite the sources.`} />
      {next && (
        <aside aria-label="Continue reading" className="mt-8 border-t border-ink/15 pt-5">
          <p className="flex flex-wrap justify-between gap-2 font-mono text-xs text-accent">
            <span className="uppercase tracking-widest">Continue reading</span>
            <span>{next.name} · {next.position} of {next.total}</span>
          </p>
          <p className="mt-3 text-base leading-relaxed text-secondary">{next.bridge}</p>
          <a href={`/insights/${next.post.slug}`}
            className="group mt-2 flex min-h-11 items-center justify-between gap-4 text-ink">
            <span className="font-display text-2xl leading-tight text-balance underline decoration-accent/50 underline-offset-4 group-hover:decoration-accent">
              {next.post.title}
            </span>
            <span className="shrink-0 text-sm text-accent">{next.post.readingMinutes} min <span aria-hidden="true">→</span></span>
          </a>
        </aside>
      )}
    </>
  );
}
