import Link from "next/link";
import { getFamily } from "@/lib/families";
import type { Insight } from "@/lib/insights";
import { InsightCover } from "./InsightCover";
import { Kicker } from "./Kicker";

export function InsightCard({ post, inlineCover = false }: { post: Insight; inlineCover?: boolean }) {
  const family = getFamily(post.family);
  const label = ({ adipokines: "Adipokines", "muscle-tgfb": "Muscle signaling" } as Record<string, string>)[post.family] ?? family?.name ?? "Peptide science";
  return (
    <article className="insight-card group relative">
      <InsightCover inline={inlineCover} slug={post.slug} family={post.family} accent={family?.accent} className="insight-cover mb-4 aspect-[16/9] rounded-sm" />
      <Kicker>{label}</Kicker>
      <h2 className="font-display text-xl font-semibold leading-snug">
        <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link>
      </h2>
      <p className="mt-2 text-sm leading-6 text-secondary">{post.summary}</p>
      <p className="mt-auto pt-4 text-xs text-muted">
        Peptide Hormone editorial team · {post.updated ? <time dateTime={post.updated}>Updated {post.updated}</time> : <>Reviewed {post.reviewed}</>}
      </p>
    </article>
  );
}
