import { expect, test } from "@playwright/test";

/* Each family owns one symmetry, and no two share one. Rotations and
   reflections are scored as the overlap (intersection over union) of the
   mark with its transformed copy, rendered at 384px. */
const SYMMETRY: Record<string, { holds: string[]; breaks: string[] }> = {
  "incretins-metabolic": { holds: ["mirrorV", "mirrorH"], breaks: ["rot4"] },
  "growth-repair": { holds: ["mirrorV"], breaks: ["mirrorH"] },
  melanocortins: { holds: ["rot5", "mirrorV"], breaks: ["rot2"] },
  neuropeptides: { holds: ["mirrorV"], breaks: ["mirrorH", "rot3"] },
  "gut-appetite": { holds: ["rot4", "mirrorV"], breaks: ["rot5"] },
  "reproductive-gonadal": { holds: ["rot2"], breaks: ["mirrorV", "mirrorH", "rot4"] },
  adipokines: { holds: ["rot3"], breaks: ["mirrorV", "mirrorH"] },
  "calcium-bone": { holds: ["rot6", "mirrorV"], breaks: ["rot4"] },
  cardiovascular: { holds: ["rot2"], breaks: ["mirrorV", "mirrorH"] },
  "muscle-tgfb": { holds: ["mirrorH"], breaks: ["mirrorV"] },
  repair: { holds: ["rot4"], breaks: ["mirrorV", "mirrorH"] },
  mitochondrial: { holds: ["rot5", "rot6", "mirrorV"], breaks: [] },
};

test("the twelve family emblems are balanced, evenly weighted and exactly symmetric", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "Geometry does not depend on the viewport.");
  await page.goto("/families");
  const results = await page.locator("svg.family-emblem[data-family]").evaluateAll(async (svgs) => {
    const N = 384;
    const out: Record<string, { cover: number; dx: number; dy: number; score: Record<string, number> }> = {};
    for (const el of svgs) {
      const svg = el.cloneNode(true) as SVGSVGElement;
      svg.setAttribute("width", String(N));
      svg.setAttribute("height", String(N));
      svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      const img = new Image();
      img.src = "data:image/svg+xml," + encodeURIComponent(svg.outerHTML.replace(/currentColor/g, "#000"));
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = N;
      const g = canvas.getContext("2d")!;
      g.drawImage(img, 0, 0);
      const data = g.getImageData(0, 0, N, N).data;
      const a = new Float32Array(N * N);
      for (let i = 0; i < N * N; i++) a[i] = data[i * 4 + 3] / 255;
      let s = 0, sx = 0, sy = 0;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = a[y * N + x]; s += v; sx += v * x; sy += v * y; }
      const overlap = (f: (x: number, y: number) => [number, number]) => {
        let inter = 0, uni = 0;
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
          const [u, v] = f(x, y);
          const A = a[y * N + x];
          const B = u >= 0 && v >= 0 && u < N && v < N ? a[Math.floor(v) * N + Math.floor(u)] : 0;
          inter += Math.min(A, B); uni += Math.max(A, B);
        }
        return inter / uni;
      };
      const rot = (k: number) => (x: number, y: number): [number, number] => {
        const t = (2 * Math.PI) / k, cx = x - N / 2 + 0.5, cy = y - N / 2 + 0.5;
        return [Math.cos(t) * cx - Math.sin(t) * cy + N / 2 - 0.5, Math.sin(t) * cx + Math.cos(t) * cy + N / 2 - 0.5];
      };
      out[el.getAttribute("data-family")!] = {
        cover: s / (N * N),
        dx: (sx / s - N / 2) / 4,
        dy: (sy / s - N / 2) / 4,
        score: {
          mirrorV: overlap((x, y) => [N - 1 - x, y]), mirrorH: overlap((x, y) => [x, N - 1 - y]),
          rot2: overlap(rot(2)), rot3: overlap(rot(3)), rot4: overlap(rot(4)), rot5: overlap(rot(5)), rot6: overlap(rot(6)),
        },
      };
    }
    return out;
  });

  expect(Object.keys(results).sort()).toEqual(Object.keys(SYMMETRY).sort());
  for (const [slug, r] of Object.entries(results)) {
    expect(r.cover, `${slug} ink coverage`).toBeGreaterThan(0.11);
    expect(r.cover, `${slug} ink coverage`).toBeLessThan(0.22);
    expect(Math.hypot(r.dx, r.dy), `${slug} centroid offset, in tile units`).toBeLessThan(2);
    for (const t of SYMMETRY[slug].holds) expect(r.score[t], `${slug} ${t}`).toBeGreaterThan(0.94);
    for (const t of SYMMETRY[slug].breaks) expect(r.score[t], `${slug} ${t}`).toBeLessThan(0.8);
  }
});
