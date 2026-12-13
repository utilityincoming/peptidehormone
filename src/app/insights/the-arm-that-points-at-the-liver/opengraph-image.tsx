import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The arm that points at the liver — Survodutide activates glucagon and GLP-1 receptors. Weight loss complicates efforts to isolate a direct effect on the liver.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-arm-that-points-at-the-liver")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · mechanism",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#34566A",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
