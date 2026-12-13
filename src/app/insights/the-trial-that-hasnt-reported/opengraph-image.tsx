import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The trial that hasn't reported — BPC-HAMSTR aims to enroll 120 people with hamstring injuries. The registry gives the target before the first result arrives.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-trial-that-hasnt-reported")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · evidence",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#885768",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
