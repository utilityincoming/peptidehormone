import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "How to trace a finished lot back to the material a laboratory tested.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("where-the-powder-comes-from")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · supply chain",
      title: insight.title,
      subtitle: "How to trace a finished lot back to the material a laboratory tested.",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
