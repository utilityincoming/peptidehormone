import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The signal you can't turn up — Fat cells send leptin to the hypothalamus. When the brain resists that signal, adding more hormone does little.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-signal-you-cant-turn-up")!;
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
