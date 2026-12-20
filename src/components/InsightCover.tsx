import { getFamily } from "@/lib/families";
import { essayNumber, type Insight } from "@/lib/insights";

export function InsightCover({ post, large = false }: { post: Insight; large?: boolean }) {
  const hue = getFamily(post.family)?.accent ?? "text-accent";
  return (
    <span className={`insight-cover flex w-full flex-col justify-between gap-7 ${hue} ${large ? "min-h-72 p-7" : "min-h-48 p-5"}`}>
      <span className="font-mono text-xs tabular-nums tracking-widest">
        ESSAY / {String(essayNumber(post.slug)).padStart(3, "0")}
      </span>
      <span className={`font-display font-semibold leading-tight text-ink text-balance ${large ? "text-3xl sm:text-4xl" : "text-xl"}`}>
        {post.title}
      </span>
    </span>
  );
}
