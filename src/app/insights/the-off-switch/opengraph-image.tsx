import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The off switch — Somatostatin acts through five receptor subtypes. Longer-lived analogs favor particular members of that family.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-off-switch")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · Growth & repair",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#2C5F86", // growth-repair family accent (blue)
    }),
    { ...size, fonts: await ogFonts() },
  );
}
