import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "A mechanism in search of a disease — Elamipretide binds cardiolipin in the inner mitochondrial membrane. What changed for patients with Barth syndrome?";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("a-mechanism-in-search-of-a-disease")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · mitochondrial peptides",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#386982",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
