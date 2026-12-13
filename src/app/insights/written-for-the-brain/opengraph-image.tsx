import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "Written for the brain — A Semax study measured proteins in rat hippocampus. A Selank study measured anxiety in 62 patients.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("written-for-the-brain")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · Neuropeptides",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#605A79", // neuropeptides family accent (purple)
    }),
    { ...size, fonts: await ogFonts() },
  );
}
