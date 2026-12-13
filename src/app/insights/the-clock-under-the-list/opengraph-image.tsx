import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The clock under the list — Seven days fill a dosing calendar. A human half-life estimate needs blood samples taken at known intervals.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-clock-under-the-list")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · Growth & repair",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#2C5F86",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
