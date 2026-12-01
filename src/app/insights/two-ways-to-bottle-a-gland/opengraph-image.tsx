import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt =
  "Two ways to bottle a gland, comparing thymalin extract with the defined peptide thymosin α1";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("two-ways-to-bottle-a-gland")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · clinical evidence",
      title: insight.title,
      subtitle:
        "Two approaches to the thymus: the thymalin extract and a defined peptide tested in a phase 3 sepsis trial.",
      accent: "#885768",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
