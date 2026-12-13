import Link from "next/link";
import { getFamily } from "@/lib/families";
import type { Insight } from "@/lib/insights";
import { InsightCover } from "./InsightCover";
import { Kicker } from "./Kicker";

export function InsightCard({ post, inlineCover = false }: { post: Insight; inlineCover?: boolean }) {
  const family = getFamily(post.family);
  const label = family!.name;
  return (
    <article className="insight-card group relative">
      <InsightCover inline={inlineCover} slug={post.slug} family={post.family} accent={family?.accent} className="insight-cover mb-4 aspect-[16/9] rounded-sm" />
      <Kicker>{label}</Kicker>
      <h2 className="font-display text-xl font-semibold leading-snug">
        <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link>
      </h2>
      <p className="mt-2 text-sm leading-6 text-secondary">{post.summary}</p>
      <p className="mt-auto pt-4 text-xs text-muted">
        <EssayDates post={post} />
      </p>
    </article>
  );
}

export function EssayDates({post}:{post:Insight}) {
  return <>Published <time dateTime={post.published}>{post.published}</time>
    {post.updated && post.updated > post.published && <> · Updated <time dateTime={post.updated}>{post.updated}</time></>}</>;
}
