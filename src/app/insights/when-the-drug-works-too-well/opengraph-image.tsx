import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "What the semaglutide and tirzepatide withdrawal studies measured.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("when-the-drug-works-too-well")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · maintenance",
      title: insight.title,
      subtitle: "What the semaglutide and tirzepatide withdrawal studies measured.",
      accent: "#34566A",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
