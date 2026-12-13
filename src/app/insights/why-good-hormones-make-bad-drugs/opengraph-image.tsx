import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "Why good hormones make bad drugs — Cholecystokinin helps end a meal. In a 2008 trial, a drug targeting its receptor failed to sustain weight loss.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("why-good-hormones-make-bad-drugs")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · Across the families",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#34566A",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
