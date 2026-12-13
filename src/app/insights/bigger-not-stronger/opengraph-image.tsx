import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "Bigger, but not stronger — After myostatin blockade, a scan showed more muscle. The extra tissue failed to deliver a matching gain in strength.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("bigger-not-stronger")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · mechanism",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#605A79",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
