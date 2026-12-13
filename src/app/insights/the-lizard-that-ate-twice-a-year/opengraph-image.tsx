import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getInsight } from "@/lib/insights";

export const alt = "The Gila monster and exendin-4 — A Gila monster eats meals weighing up to a third of its body mass. Its venom contains exendin-4.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const insight = getInsight("the-lizard-that-ate-twice-a-year")!;
  return new ImageResponse(
    ogImage({
      eyebrow: "Insight · history",
      title: insight.title,
      subtitle: insight.summary,
      accent: "#34566A",
    }),
    { ...size, fonts: await ogFonts() },
  );
}
