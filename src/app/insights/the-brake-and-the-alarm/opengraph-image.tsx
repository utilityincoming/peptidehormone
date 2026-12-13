import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The brake and the alarm — Cholecystokinin contracts the gallbladder through one receptor. A second receptor figures in experiments on panic.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-brake-and-the-alarm")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · Gut & appetite",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#3E6B58",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
