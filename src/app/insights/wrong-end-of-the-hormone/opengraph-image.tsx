import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "Wrong end of the hormone — RECONNECT tested bremelanotide for sexual desire. The KPV experiments measured inflammatory signals in cells and mice.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("wrong-end-of-the-hormone")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · record straightened",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#865C27",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
