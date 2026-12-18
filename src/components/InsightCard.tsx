import Link from "next/link";
import { getFamily } from "@/lib/families";
import type { Insight } from "@/lib/insights";
import { CardArt } from "./CardArt";

export function InsightCard({ post }: { post: Insight }) {
  const family = getFamily(post.family);
  return (
    <article className="insight-card group relative">
      <CardArt slug={post.slug} family={post.family} clause={post.summary} className="insight-cover share-card" />
      <h2 className="mt-3 text-[19px] font-semibold leading-snug">
        <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link>
      </h2>
      <p className="catalog-desc mt-2 text-secondary">{post.summary}</p>
      <p className="catalog-meta mt-auto pt-3">
        {family?.name ? <span className="block">{family.name}</span> : null}
        <EssayDates post={post} />
      </p>
    </article>
  );
}

export function EssayDates({post}:{post:Insight}) {
  return <>Published <time dateTime={post.published}>{post.published}</time>
    {post.updated && post.updated > post.published && <> · Updated <time dateTime={post.updated}>{post.updated}</time></>}</>;
}
