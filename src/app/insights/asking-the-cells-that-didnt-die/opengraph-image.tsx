import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "Asking the cells that didn't die — Surviving neurons in an Alzheimer’s brain led researchers to humanin. Cell experiments tested what kept those neurons alive.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("asking-the-cells-that-didnt-die")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · mitochondrial peptides",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#605A79",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
