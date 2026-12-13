import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The last three words — KPV keeps the last three letters of α-MSH. Inflammation experiments test what survives the loss of the other ten.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-last-three-words")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · mechanism",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#865C27",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
