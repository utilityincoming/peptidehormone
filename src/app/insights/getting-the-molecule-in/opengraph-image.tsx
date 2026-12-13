import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "Why are peptides injected? The delivery problem — Tight junctions seal the gaps between intestinal cells. Some formulations briefly loosen that seal to let a peptide through.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("getting-the-molecule-in")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · delivery",
      title: insight.title,
      subtitle: insight.summary,
    }),
    { ...size, fonts: await ogFonts() },
  );
}
