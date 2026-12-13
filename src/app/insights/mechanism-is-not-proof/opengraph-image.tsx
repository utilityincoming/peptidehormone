import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "Mechanism is not proof — In the MK-677 trial, lean mass rose. Strength stayed flat.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("mechanism-is-not-proof")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · Reading the evidence",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#34566A", // house indigo — a site-level methodological essay
    }),
    { ...size, fonts: await ogFonts() },
  );
}
