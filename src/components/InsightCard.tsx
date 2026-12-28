import Link from "next/link";
import { getFamily } from "@/lib/families";
import type { Insight } from "@/lib/insights";
import { InsightCover } from "./InsightCover";

const shortDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

function CardDate({ date }: { date: string }) {
  return <time className="whitespace-nowrap" dateTime={date}>{shortDate.format(new Date(date))}</time>;
}

export function InsightCard({ post, subject }: { post: Insight; subject: string }) {
  const family = getFamily(post.family);
  return (
    <article className="insight-card group relative">
      <h2>
        <Link href={`/insights/${post.slug}`} className="block after:absolute after:inset-0">
          <InsightCover post={post} subject={subject} />
        </Link>
      </h2>
      <p className="my-4 text-[15px] leading-[1.45] text-secondary">{post.summary}</p>
      <p className="catalog-meta mt-auto">
        {family?.name ? <strong className="font-semibold text-ink">{family.name}</strong> : null}
        <span>
          <span className="sr-only">Published </span><CardDate date={post.published} />
          {post.updated && post.updated > post.published && <> · Updated <CardDate date={post.updated} /></>}
          {" · "}<span className="whitespace-nowrap">{post.readingMinutes} min</span>
        </span>
      </p>
    </article>
  );
}

export function EssayDates({post}:{post:Insight}) {
  return <>Published <time dateTime={post.published}>{post.published}</time>
    {post.updated && post.updated > post.published && <> · Updated <time dateTime={post.updated}>{post.updated}</time></>}</>;
}
