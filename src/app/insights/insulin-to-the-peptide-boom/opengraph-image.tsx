import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "From insulin to the peptide boom — In 1922 insulin reached its first patient. A century of peptide medicines followed.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("insulin-to-the-peptide-boom")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · history",
      title: insight.title,
      subtitle: insight.summary,
    }),
    { ...size, fonts: await ogFonts() },
  );
}
