import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "There is no GLP-4 — Count the receptors on retatrutide’s target list. You’ll find three, and none goes by GLP-4.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("is-there-a-glp-4")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · frontier",
      title: insight.title,
      subtitle: insight.summary,
    }),
    { ...size, fonts: await ogFonts() },
  );
}
