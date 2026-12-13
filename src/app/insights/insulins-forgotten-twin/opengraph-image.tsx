import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "What is amylin? Insulin's forgotten twin — Pancreatic beta cells release amylin alongside insulin. One of its jobs is to slow stomach emptying.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("insulins-forgotten-twin")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · mechanism",
      title: insight.title,
      subtitle: insight.summary,
    }),
    { ...size, fonts: await ogFonts() },
  );
}
