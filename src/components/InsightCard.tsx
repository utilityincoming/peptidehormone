import { EssayAnchor } from "./EssayAnchor";
import Link from "next/link";
import { getFamily } from "@/lib/families";
import type { Insight } from "@/lib/insights";

export function InsightCard({ post, compact = false }: { post: Insight; compact?: boolean }) {
  const family = getFamily(post.family);
  return (
    <Link href={`/insights/${post.slug}`} className="insight-card group" data-compact={compact || undefined}>
      <span className={`text-xs font-medium ${family?.accent ?? "text-secondary"}`}>{family?.name ?? "Peptide science"}</span>
      <h3 className="mt-2 text-lg font-semibold leading-snug group-hover:text-accent">{post.title}</h3>
      <EssayAnchor post={post} />
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-secondary">{post.dek}</p>
      <span className="mt-auto block pt-4 text-xs tabular-nums text-muted">{post.readingMinutes} min read · {post.reviewed}</span>
    </Link>
  );
}
