import { ImageResponse } from "next/og";
import { ATLAS, atlasEntry } from "@/lib/atlas";
import { ogImage, ogFonts, accentHex, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getFamily } from "@/lib/families";

export function generateStaticParams() {
  return ATLAS.map(entry => ({ slug: entry.id.toLowerCase() }));
}

export const alt = "Peptide Hormone receptor atlas";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const entry = atlasEntry((await params).slug)!;
  return new ImageResponse(ogImage({
    eyebrow: `Receptor atlas · ${entry.symbol}`,
    title: entry.name, subtitle: entry.lead,
    accent: accentHex(getFamily(entry.family)?.accent),
  }), { ...size, fonts: await ogFonts() });
}
