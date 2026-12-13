import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "Born switched off — Myostatin starts life bound to its own propeptide. Releasing that brake exposes a target for muscle research.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("born-switched-off")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · mechanism",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#605A79",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
