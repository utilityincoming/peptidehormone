import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The active site, sold as the whole — Thymosin β4 has 43 residues. Researchers found seven of them in a sample labeled TB-500.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-active-site-sold-as-the-whole")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · evidence",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#885768",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
