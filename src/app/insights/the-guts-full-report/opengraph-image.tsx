import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The gut's full report — The duodenum and ileum respond to different moments in a meal. Their signals coordinate digestion and appetite.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-guts-full-report")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · Gut & appetite",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#2F6B52", // gut-appetite family accent (teal)
    }),
    { ...size, fonts: await ogFonts() },
  );
}
