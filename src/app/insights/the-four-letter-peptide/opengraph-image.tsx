import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt =
  "The four-letter peptide — epitalon, Ala-Glu-Asp-Gly, the synthetic stand-in for a pineal extract, and why its telomerase and melatonin claims rest on one group's unreplicated work";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-four-letter-peptide")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · Repair & regenerative",
      title: insight.title,
      subtitle: "Epitalon: four residues, a very large claim.",
      accent: "#885768", // repair family accent (rose)
    }),
    { ...size, fonts: await ogFonts() },
  );
}
