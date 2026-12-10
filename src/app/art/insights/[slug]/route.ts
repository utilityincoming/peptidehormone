import { insightChains } from "@/lib/insight-cover";
import { INSIGHTS } from "@/lib/insights";

export const dynamicParams = false;
export const dynamic = "force-static";

export function generateStaticParams() {
  return INSIGHTS.map(({ slug }) => ({ slug }));
}

// Geometry is generated once per slug. The card supplies the family color.
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paths = insightChains(slug).map(({ pts, lit, opacity, r }) => {
    const line = pts.map((p) => `${p.x} ${p.y}`).join(" L");
    const nodes = pts.map((p, i) =>
      `<circle cx="${p.x}" cy="${p.y}" r="${i === lit ? r * 1.2 : r}" fill="${i === lit ? "white" : "none"}" />`
    ).join("");
    return `<g opacity="${opacity}" stroke="white" stroke-width="1.4"><path d="M${line}" fill="none" opacity=".55"/>${nodes}</g>`;
  }).join("");
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">${paths}</svg>`, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" },
  });
}
