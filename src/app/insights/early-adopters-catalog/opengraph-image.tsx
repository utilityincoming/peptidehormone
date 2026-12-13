import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "From a forum post to a trial — A forum post describes one experience. SURMOUNT-1 followed people assigned to tirzepatide or placebo for 72 weeks.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("early-adopters-catalog")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · history",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#2C5F86",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
