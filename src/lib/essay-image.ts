import { ImageResponse } from "next/og";
import { getFamily } from "./families";
import type { Insight } from "./insights";
import { ogImage, ogFonts, OG_SIZE } from "./og";

export async function essayImage(post: Insight, accent?: string) {
  const family = getFamily(post.family)!;
  return new ImageResponse(ogImage({
    familySlug: family.slug,
    eyebrow: `Insight · ${family.name}`,
    title: post.title,
    subtitle: post.summary,
    accent,
  }), { ...OG_SIZE, fonts: await ogFonts() });
}
