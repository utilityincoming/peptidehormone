import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The GLP-3 bull case — Five phase 3 trials put retatrutide to different tests. The choice of comparator changes what each result means.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("glp-3-bull-case")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · evidence",
      title: insight.title,
      subtitle: insight.summary,
    }),
    { ...size, fonts: await ogFonts() },
  );
}
