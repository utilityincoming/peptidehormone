import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "A chromatogram, an intact mass and a potency assay answer different questions.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-complexity-ladder")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · sourcing & complexity",
      title: insight.title,
      subtitle: "A chromatogram, an intact mass and a potency assay answer different questions.",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
