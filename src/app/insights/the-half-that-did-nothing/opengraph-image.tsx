import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "AOD-9604 from a mouse experiment to a 24-week obesity trial.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-half-that-did-nothing")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · Growth & repair",
      title: insight.title,
      subtitle: "AOD-9604 from a mouse experiment to a 24-week obesity trial.",
      accent: "#2C5F86", // growth-repair family accent (blue)
    }),
    { ...size, fonts: await ogFonts() },
  );
}
