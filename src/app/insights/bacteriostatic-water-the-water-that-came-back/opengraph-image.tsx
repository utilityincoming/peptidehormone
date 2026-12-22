import { essayImage } from "@/lib/essay-image";
import { getInsight } from "@/lib/insights";
import { OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

const post = getInsight("bacteriostatic-water-the-water-that-came-back")!;
export const alt = post.title;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return essayImage(post, "#2C5F86");
}
