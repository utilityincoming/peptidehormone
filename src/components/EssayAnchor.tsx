import { CorrectionLink } from "@/components/CorrectionLink";
import { CitePage } from "@/components/CitePage";
import { SITE_URL } from "@/lib/jsonld";
import { readingPaths, readingStepFor } from "@/lib/reading-paths";
import { EssayDates } from "./InsightCard";
import { AskResearch } from "@/components/AskResearch";
import { getHormone } from "@/lib/hormones";
import { canonicalEssay, type Insight } from "@/lib/insights";
import { getFamily } from "@/lib/families";
import { FamilyGlyph } from "./FamilyGlyph";
import { SequenceAnchor } from "./SequenceAnchor";

export function EssayAnchor({ post }: { post: Insight }) {
  const subject = post.hormones?.[0] && getHormone(post.hormones[0]);
  const family = getFamily(post.family);
  const path = readingPaths.find(p => p.essays.some(essay => essay.slug === post.slug));
  const position = path ? path.essays.findIndex(essay => essay.slug === post.slug) + 1 : 0;
  return (
    <>
    <div className="essay-anchor">
      <FamilyGlyph slug={post.family} className="size-6 shrink-0" />
      <span>{subject ? subject.name : family?.name ?? "Peptide science"}</span>
      {subject && <SequenceAnchor hormone={subject} />}
    </div>
    <p data-editor className="mt-3 text-sm text-secondary">{post.writer ? `By ${post.writer}` : "Peptide Hormone"} · <EssayDates post={post} /></p>
    {path && <details data-reading-itinerary className="mt-3 max-w-prose border-y border-ink/15 text-sm">
      <summary className="cursor-pointer py-3 text-accent">
        <span className="font-medium">{path.name}</span> · Essay {position} of {path.essays.length}
        <span aria-hidden="true" className="mt-2 flex gap-1">
          {path.essays.map((essay, index) => <span key={essay.slug}
            className={`h-1 flex-1 rounded-full ${index < position ? "bg-accent" : "bg-ink/15"}`} />)}
        </span>
      </summary>
      <p className="font-display text-xl">{path.question}</p>
      <ol className="my-2 list-decimal divide-y divide-ink/10 pl-5 marker:font-mono marker:text-secondary">
        {path.essays.map(essay => <li key={essay.slug} className="py-2">
          {essay.slug === post.slug ? <strong aria-current="step">{essay.title}</strong> :
            <a className="text-accent underline" href={"/insights/" + essay.slug}>{essay.title}</a>}
          <span className="text-secondary"> · {essay.readingMinutes} min</span>
        </li>)}
      </ol>
      <a href={"/insights#" + path.id} className="inline-flex min-h-11 items-center text-accent underline">View the full path · {path.minutes} min</a>
    </details>}
    </>
  );
}

export function EssayClose({ post }: { post: Insight }) {
  const subject = post.hormones?.[0] && getHormone(post.hormones[0]);
  const step = readingStepFor(post.slug);
  return (
    <>
      <CorrectionLink path={"/insights/" + post.slug} />
      <CitePage title={post.title} published={post.published} updated={post.updated && post.updated > post.published ? post.updated : undefined} url={SITE_URL + "/insights/" + post.slug}
        canonical={SITE_URL + "/insights/" + canonicalEssay(post)} />
      <AskResearch source="essay" topic={subject ? subject.name : post.title}
        question={`Which human studies support the claims in “${post.title}” about ${subject ? subject.name : post.draftTopic ?? post.summary} and what remains uncertain? Cite the sources.`} />
      {step?.end ? (
        <aside aria-label="End of reading path" className="mt-8 flex flex-wrap items-center justify-between gap-x-6 border-t border-ink/15 pt-3">
          <p className="font-mono text-xs text-secondary">End of the {step.name} path</p>
          <a href="/insights#reading-path-options" className="inline-flex min-h-11 items-center gap-2 text-sm text-accent underline underline-offset-4">
            Explore reading paths <span aria-hidden="true">→</span>
          </a>
          <a data-path-follow-up href={step.followUp.href} className="w-full py-3 font-display text-xl leading-snug text-accent underline decoration-accent/50 underline-offset-4">
            {step.followUp.title} <span aria-hidden="true">→</span>
          </a>
        </aside>
      ) : step && (
        <aside aria-label="Continue reading" className="mt-8 border-t border-ink/15 pt-5">
          <p className="flex flex-wrap justify-between gap-2 font-mono text-xs text-accent">
            <span className="uppercase tracking-widest">Continue reading</span>
            <span>{step.name} · {step.position} of {step.total}</span>
          </p>
          <p className="mt-3 text-base leading-relaxed text-secondary">{step.bridge}</p>
          <a href={`/insights/${step.post.slug}`}
            className="group mt-2 flex min-h-11 items-center justify-between gap-4 text-ink">
            <span className="font-display text-2xl leading-tight text-balance underline decoration-accent/50 underline-offset-4 group-hover:decoration-accent">
              {step.post.title}
            </span>
            <span className="shrink-0 text-sm text-accent">{step.post.readingMinutes} min <span aria-hidden="true">→</span></span>
          </a>
        </aside>
      )}
    </>
  );
}
