import { essayImage } from "@/lib/essay-image";
import { getInsight } from "@/lib/insights";
import { OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

const post = getInsight("a-mechanism-in-search-of-a-disease")!;
export const alt = post.title;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return essayImage(post, "#386982");
}
