/** Deterministic card art. Same slug always returns the same spec. */

export type PrimitiveKind = "rays" | "arcs" | "matrix" | "rings";

export type ArtMark =
  | { kind: "rays"; x: number; y: number; count: number; rot: number; len: number }
  | { kind: "arcs"; cx: number; cy: number; r: number; start: number; sweep: number }
  | { kind: "matrix"; ox: number; oy: number; cols: number; rows: number; gap: number; dot: number }
  | { kind: "rings"; cx: number; cy: number; r: number; n: number };

export type CardArtSpec = {
  slug: string;
  family: string;
  kinds: PrimitiveKind[];
  marks: ArtMark[];
};

const cache = new Map<string, CardArtSpec>();

function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry(seed: number): () => number {
  let h = seed || 1;
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const KINDS: PrimitiveKind[] = ["rays", "arcs", "matrix", "rings"];

function build(slug: string, family: string): CardArtSpec {
  const rand = mulberry(hash(`${slug}\0${family}`));
  const count = 3 + Math.floor(rand() * 3);
  const kinds: PrimitiveKind[] = [];
  const marks: ArtMark[] = [];
  for (let i = 0; i < count; i++) {
    const kind = KINDS[Math.floor(rand() * KINDS.length)];
    kinds.push(kind);
    if (kind === "rays") {
      marks.push({
        kind,
        x: 12 + rand() * 76,
        y: 12 + rand() * 76,
        count: 5 + Math.floor(rand() * 5),
        rot: rand() * Math.PI * 2,
        len: 18 + rand() * 28,
      });
    } else if (kind === "arcs") {
      marks.push({
        kind,
        cx: 15 + rand() * 70,
        cy: 15 + rand() * 70,
        r: 12 + rand() * 28,
        start: rand() * Math.PI * 2,
        sweep: 0.8 + rand() * 2.2,
      });
    } else if (kind === "matrix") {
      marks.push({
        kind,
        ox: 8 + rand() * 30,
        oy: 8 + rand() * 30,
        cols: 4 + Math.floor(rand() * 3),
        rows: 3 + Math.floor(rand() * 3),
        gap: 7 + rand() * 6,
        dot: 0.7 + rand() * 1.1,
      });
    } else {
      marks.push({
        kind,
        cx: 20 + rand() * 60,
        cy: 20 + rand() * 60,
        r: 8 + rand() * 14,
        n: 2 + Math.floor(rand() * 3),
      });
    }
  }
  return { slug, family, kinds, marks };
}

/** Cached by slug. Family is part of the seed on first build. */
export function cardArt(slug: string, family: string): CardArtSpec {
  const hit = cache.get(slug);
  if (hit) return hit;
  const spec = build(slug, family);
  cache.set(slug, spec);
  return spec;
}

const SHAPE: Record<PrimitiveKind, string> = {
  rays: "rays",
  arcs: "arcs",
  matrix: "matrix dots",
  rings: "rings",
};

export function shapeList(kinds: PrimitiveKind[]): string {
  const words = kinds.map((k) => SHAPE[k]);
  if (words.length === 1) return words[0];
  return `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;
}

/** "Abstract <family> artwork: <shapes> — <one clause about the molecule>" */
export function cardArtAlt(familyName: string, kinds: PrimitiveKind[], clause: string): string {
  const one = clause.replace(/\s+/g, " ").trim().split(/[.—]/)[0].replace(/[.]+$/, "").trim();
  return `Abstract ${familyName} artwork: ${shapeList(kinds)} — ${one}`;
}
