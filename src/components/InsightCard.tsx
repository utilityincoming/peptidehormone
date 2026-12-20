import Link from "next/link";
import { getFamily } from "@/lib/families";
import type { Insight } from "@/lib/insights";
import { InsightCover } from "./InsightCover";

export function InsightCard({ post }: { post: Insight }) {
  const family = getFamily(post.family);
  return (
    <article className="insight-card group relative">
      <h2>
        <Link href={`/insights/${post.slug}`} className="block after:absolute after:inset-0"><InsightCover post={post} /></Link>
      </h2>
      <p className="catalog-desc mt-2 text-secondary">{post.summary}</p>
      <p className="catalog-meta mt-auto pt-3">
        {family?.name ? <span className="block">{family.name}</span> : null}
        <EssayDates post={post} /> · {post.readingMinutes} min
      </p>
    </article>
  );
}

export function EssayDates({post}:{post:Insight}) {
  return <>Published <time dateTime={post.published}>{post.published}</time>
    {post.updated && post.updated > post.published && <> · Updated <time dateTime={post.updated}>{post.updated}</time></>}</>;
}
