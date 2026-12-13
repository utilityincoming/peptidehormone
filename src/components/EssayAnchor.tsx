import { EditorCredit } from "@/components/EditorCredit";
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
    <EditorCredit />
    </>
  );
}

export function EssayClose({ post }: { post: Insight }) {
  const subject = post.hormones?.[0] && getHormone(post.hormones[0]);
  return (
    <AskResearch source="essay" topic={subject ? subject.name : post.title}
      question={`Which human studies support the claims in “${post.title}” about ${subject ? subject.name : post.summary} and what remains uncertain? Cite the sources.`} />
  );
}
