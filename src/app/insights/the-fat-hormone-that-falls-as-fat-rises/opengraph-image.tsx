import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The fat hormone that falls as fat rises — Fat cells release adiponectin. As fat accumulates, the concentration of that hormone in blood often falls.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-fat-hormone-that-falls-as-fat-rises")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · Adipokines & energy balance",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#865C27",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
