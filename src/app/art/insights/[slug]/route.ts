import { INSIGHTS } from "@/lib/insights";

export const dynamicParams = false;
export const dynamic = "force-static";

export function generateStaticParams() {
  return INSIGHTS.map(({ slug }) => ({ slug }));
}

function seeded(slug: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  // mulberry32
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 320;
const r1 = (n: number) => Math.round(n * 10) / 10;

// Geometry is generated once per slug. The card supplies the family color.
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const rand = seeded(slug);
  const chains = [0, 1, 2].map((c) => {
    const n = 9 + Math.floor(rand() * 7);
    const amp = 10 + rand() * 22;
    const freq = 0.45 + rand() * 0.6;
    const phase = rand() * Math.PI * 2;
    const base = 44 + c * 46 + (rand() - 0.5) * 14;
    const tilt = (rand() - 0.5) * 30;
    const x0 = -10 + rand() * 30;
    const step = (W + 20 - x0) / (n - 1);
    const lit = Math.floor(rand() * n);
    const pts = Array.from({ length: n }, (_, i) => ({
      x: r1(x0 + i * step),
      y: r1(base + (tilt * i) / n + amp * Math.sin(i * freq + phase)),
    }));
    return { pts, lit, opacity: [0.9, 0.45, 0.22][c], r: [5, 4, 3.2][c] };
  });

  const paths = chains.map(({ pts, lit, opacity, r }) => {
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
