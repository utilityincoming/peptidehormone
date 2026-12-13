import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The hormone built to stay home — PTHrP and parathyroid hormone share the PTH1 receptor. One often acts close to the cell that released it.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-hormone-built-to-stay-home")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · Calcium & bone",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#386982",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
