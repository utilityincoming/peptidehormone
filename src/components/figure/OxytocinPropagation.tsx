import data from "@/lib/structures/oxytocin-signal.json";
import { ink } from "@/lib/figure-palette";
import { FigurePlate } from "./FigurePlate";

/* ── Oxytocin: the pocket, then rings of relay ───────────────────────────────
   Inside the solid ring, everything is deposited geometry: the oxytocin and
   OXTR alpha-carbon traces that scripts/build-oxytocin-figure.mjs projects
   from PDB 7RYC, drawn at one scale (S px/Å) around the peptide's centroid.
   The ring's radius is set just past the farthest receptor residue, so every
   coordinate sits inside it.

   Beyond the ring, everything is schematic and dashed: each relay step sits
   on its own ring, farther from the pocket the later it acts. Ring spacing
   is order, not distance or time. The membrane band is schematic too, placed
   over the transmembrane bundle, not fitted to it.

   Depth in the receptor is stroke width plus an inset-colored halo, never
   opacity, so receptor ink keeps its 3:1 separation from the amber ligand in
   grayscale. Server component, no client JS. */

const PAIR = "neuroendocrine" as const;
const S = 3.6;
const W = 600;
const P = { x: 220, y: 84 }; // the pocket: peptide centroid
const MAX_R = Math.max(...data.receptor.flatMap((s) => s.points.map(([x, y]) => Math.hypot(x, y))));
const BOUNDARY = Math.ceil(MAX_R * S) + 8;
const STEP = 44;
const MEMBRANE = { top: P.y + 2 * S, bottom: P.y + 38 * S };

/** Relay stations, one per ring, walking outward and round toward the right. */
const RELAY = [
  { label: "Gαq", note: "", ring: 1, deg: 88, side: "left" },
  { label: "PLCβ", note: "cleaves PIP₂", ring: 2, deg: 64, side: "right" },
  { label: "IP₃", note: "", ring: 3, deg: 45, side: "below" },
  { label: "Ca²⁺ ↑", note: "from ER", ring: 4, deg: 28, side: "end" },
] as const;
const DAG = { label: "DAG → PKC", ring: 3, deg: 77 };

const at = (ring: number, deg: number) => {
  const r = BOUNDARY + ring * STEP;
  const a = (deg * Math.PI) / 180;
  return { x: P.x + r * Math.cos(a), y: P.y + r * Math.sin(a) };
};
/** Height is a multiple of 5, so 480, 960 and 1920 px rasters scale to whole pixels. */
export const OXYTOCIN_VIEWBOX = { width: W, height: Math.ceil((at(3, DAG.deg).y + 34) / 5) * 5 };
export const OXYTOCIN_RASTER_WIDTHS = [480, 960, 1920] as const;

const arc = (r: number, from: number, to: number) => {
  const p = (d: number) => [P.x + r * Math.cos((d * Math.PI) / 180), P.y + r * Math.sin((d * Math.PI) / 180)].map((v) => v.toFixed(1));
  const [x0, y0] = p(from);
  const [x1, y1] = p(to);
  return `M${x0} ${y0}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};
/** Membrane lines, cut where they would enter the ring: inside it only coordinates are drawn. */
const membraneOutsideRing = [MEMBRANE.top, MEMBRANE.bottom].map((y) => {
  const half = Math.sqrt(Math.max(0, (BOUNDARY + 3) ** 2 - (y - P.y) ** 2));
  const [l, r] = [P.x - half, P.x + half];
  return `${l > 12 ? `M12 ${y}H${l.toFixed(1)}` : ""}M${Math.max(12, r).toFixed(1)} ${y}H${W - 12}`;
}).join("");
const delay = (ms: number) => ({ ["--arc-delay" as string]: `${ms}ms` });

const LIGAND = ink("ligand", PAIR);
const RECEPTOR = ink("receptor", PAIR);
const INSET = ink("inset", PAIR);
const INK = ink("ink", PAIR);
/** Labels sit on an inset-colored halo so dashed rings never run through them. */
const halo = { stroke: INSET, strokeWidth: 5, strokeLinejoin: "round" as const, paintOrder: "stroke" };

/* Receptor segments arrive sorted far to near; bin them so the trace is a
   handful of paths, each drawn as halo then ink. */
const BINS = 6;
const lo = data.receptor[0].depth;
const hi = data.receptor[data.receptor.length - 1].depth;
const bins = Array.from({ length: BINS }, () => [] as string[]);
for (const { points: [[x1, y1], [x2, y2]], depth } of data.receptor) {
  const k = Math.min(BINS - 1, Math.floor(((depth - lo) / (hi - lo)) * BINS));
  bins[k].push(`M${(P.x + x1 * S).toFixed(1)} ${(P.y + y1 * S).toFixed(1)}L${(P.x + x2 * S).toFixed(1)} ${(P.y + y2 * S).toFixed(1)}`);
}
const pep = data.peptide.map(([x, y]) => ({ x: P.x + x * S, y: P.y + y * S }));
const pepPath = `M${pep.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}`;
const [c1, c6] = data.disulfide.map((n) => pep[n - 1]);

/** Raster plates are cut from this same SVG by scripts/build-profile-plates.mjs. */
function OxytocinRaster({ alt }: { alt: string }) {
  const set = (format: string, theme = "light") =>
    OXYTOCIN_RASTER_WIDTHS.map((w) => `/artwork/structures/oxytocin-propagation-${theme}-${w}.${format} ${w}w`).join(", ");
  const sizes = "(min-width: 1024px) 640px, 92vw";
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" type="image/avif" srcSet={set("avif", "dark")} sizes={sizes} />
      <source media="(prefers-color-scheme: dark)" type="image/webp" srcSet={set("webp", "dark")} sizes={sizes} />
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src="/artwork/structures/oxytocin-propagation-light-960.webp" srcSet={set("webp")} sizes={sizes} alt={alt}
        width={OXYTOCIN_VIEWBOX.width} height={OXYTOCIN_VIEWBOX.height} loading="lazy" decoding="async"
        style={{ display: "block", width: "100%", height: "auto" }} />
    </picture>
  );
}

export function OxytocinPropagation({ n, id = "oxytocin-propagation", raster = false }: {
  n: string; id?: string;
  /** Serve the prebuilt raster instead of inline SVG, to keep monograph HTML small. */
  raster?: boolean;
}) {
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;
  const residues = data.sequence.split("");

  return (
    <FigurePlate
      n={n}
      id={id}
      pair={PAIR}
      model
      label="Cryo-EM structure, then schematic relay"
      reference={<a href="https://www.rcsb.org/structure/7RYC" className="numeral">PDB {data.pdb} · {data.resolution.toFixed(2)} Å</a>}
      caption={
        <>
          Oxytocin traced in the pocket of its receptor, OXTR, from deposited cryo-EM coordinates. Beyond the
          solid ring the relay is schematic: each ring carries one step of the Gq route, from Gαq to the rise in
          cytosolic calcium.
        </>
      }
      scale={{ label: "10 Å", basis: `bar drawn beside the receptor, ${S} units/Å projection` }}
      legend={[
        { label: "Ligand, oxytocin", role: "ligand" },
        { label: "OXTR Cα trace", role: "receptor" },
        { label: "Schematic relay", role: "schematic" },
      ]}
      credit={
        <>
          <a href="https://www.rcsb.org/structure/7RYC">PDB 7RYC</a> ·{" "}
          <a href="https://www.nature.com/articles/s41594-022-00728-4">Meyerowitz et al., Nat Struct Mol Biol 2022</a> ·
          Sequence <a href="https://www.uniprot.org/uniprotkb/P01178/entry">UniProt P01178</a> · Coupling{" "}
          <a href="https://www.nature.com/articles/s41467-022-31325-0">Waltenspühl et al., Nat Commun 2022</a>
        </>
      }
      requiredTerms={[data.sequence, data.pdb, "Gq"]}
      textVersion={
        <>
          <p>
            Mature oxytocin is released from a larger precursor. Its sequence is {data.sequence}, nine residues. Its
            Cys1–Cys6 disulfide constrains the ring, and Gly9 is amidated. The sequence strip is a chemical index, not
            a claim that unbound oxytocin is linear. Precursor processing is not pictured.
          </p>
          <p>
            Peptide (chain {data.peptideChain}) and receptor (chain {data.receptorChain}) alpha-carbon traces are
            projected from PDB {data.pdb}, a {data.resolution.toFixed(2)} Å cryo-EM structure, at {S} units per ångström. All {data.receptorResidues}{" "}
            modelled receptor residues lie inside the solid ring. Receptor traces are smoothed over ±2 residues; gaps
            are not bridged. The traces omit unresolved residues, non-alpha-carbon atoms, side chains, ions, the engineered miniG complex and antibody. The figure shows
            one bound conformation, not a folding trajectory.
          </p>
          <p>
            Beyond the ring the figure is schematic, not from coordinates, and so is the membrane band. Each ring
            carries one relay step, in order: Gαq, then phospholipase C-beta, which cleaves PIP₂ into IP₃ and DAG.
            IP₃ releases calcium from the endoplasmic reticulum, raising cytosolic Ca²⁺; DAG activates protein kinase
            C. Ring spacing shows order, not distance or time.
          </p>
          <p>
            Binding transitions, membrane and downstream signal relay are schematic, not deposited coordinates or
            measured dynamics. Gq is a major OXTR signaling route, not its only coupling partner. This plate explains
            molecular recognition, not clinical benefit.
          </p>
        </>
      }
    >
      <div className="plate-sequence">
        <p>Mature oxytocin, {residues.length} residues</p>
        <ol aria-label="Oxytocin amino acid sequence">
          {residues.map((r, i) => (
            <li key={i} data-cys={data.disulfide.includes(i + 1) ? "" : undefined}>{r}</li>
          ))}
        </ol>
        <p className="numeral">Cys1–Cys6 disulfide · Gly9–NH₂</p>
      </div>
      {raster ? <OxytocinRaster alt="Oxytocin traced in the pocket of its receptor OXTR from PDB 7RYC, inside a solid ring, with schematic rings beyond carrying Gαq, PLCβ, IP₃ and a rise in calcium." /> : <svg
        viewBox={`0 0 ${OXYTOCIN_VIEWBOX.width} ${OXYTOCIN_VIEWBOX.height}`}
        width="100%"
        role="img"
        aria-labelledby={titleId}
        aria-describedby={descId}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        <title id={titleId}>Oxytocin in the OXTR pocket, and the Gq relay rings beyond it</title>
        <desc id={descId}>
          The amber oxytocin trace sits in the pocket at the top of the receptor backbone, PDB 7RYC. A solid ring
          encloses every deposited coordinate. Dashed schematic rings beyond it each carry one relay step: Gαq,
          PLCβ, IP₃ with a DAG branch to PKC, and a rise in cytosolic calcium. Gq is a major OXTR route, not its
          only coupling partner.
        </desc>

        <g>
          {/* Membrane band, schematic: it stops at the ring, inside which only coordinates are drawn */}
<path d={membraneOutsideRing} stroke={INK} strokeWidth="1.25" strokeDasharray="5 3" />
          {/* Relay rings, schematic: they spread from the pocket and draw once */}
          {RELAY.map((r, i) => (
            <path key={r.label} className="plate-node" style={delay(700 + i * 160)}
              d={arc(BOUNDARY + r.ring * STEP, 4, 118)} fill="none" stroke={INK} strokeWidth="1" strokeDasharray="3 4" />
          ))}

          {/* Deposited boundary */}
          <circle data-boundary="" cx={P.x} cy={P.y} r={BOUNDARY} fill="none" stroke={INK} strokeWidth="1.25" />
        </g>
        <g fontSize="13" fill={INK} {...halo}>
          {["deposited coordinates", "inside the ring;", "relay beyond it", "is schematic"].map((line, i) => (
            <text key={line} x={P.x + BOUNDARY * Math.cos(-0.36) + 10} y={P.y + BOUNDARY * Math.sin(-0.36) + 4 + i * 15}>{line}</text>
          ))}
        </g>
        <g fontSize="13" fill={INK} textAnchor="end" {...halo}>
          <text x={W - 10} y={MEMBRANE.top - 8}>outside</text>
          <text x={W - 10} y={(MEMBRANE.top + MEMBRANE.bottom) / 2 + 4}>membrane</text>
          <text x={W - 10} y={MEMBRANE.bottom + 18}>cytosol</text>
        </g>
        {/* Receptor backbone, far to near */}
        {bins.map((segs, k) => (
          <g key={k}>
            <path d={segs.join("")} fill="none" stroke={INSET} strokeWidth={4.6 + k * 0.5} strokeLinecap="round" />
            <path data-coords="" d={segs.join("")} fill="none" stroke={RECEPTOR} strokeWidth={1.5 + k * 0.42} strokeLinecap="round" />
          </g>
        ))}
        <text x={P.x + 70} y={P.y + 34 * S} fontSize="15" fill={INK} {...halo}>OXTR</text>

        {/* Pocket and ligand */}
        <circle className="plate-node" style={delay(300)} cx={P.x} cy={P.y} r={13 * S} fill="none" stroke={LIGAND} strokeWidth="1.5" />
        <path d={pepPath} fill="none" stroke={INSET} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path data-coords="" d={pepPath} fill="none" stroke={LIGAND} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${c1.x} ${c1.y}L${c6.x} ${c6.y}`} stroke={INK} strokeWidth="1.25" strokeDasharray="2 2" />
        {pep.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={i === 0 || i === 5 ? 3.4 : 2.2} fill={i === 0 || i === 5 ? INK : INSET}
            stroke={LIGAND} strokeWidth={i === 0 || i === 5 ? 0 : 1.2} />
        ))}

        {/* Ligand label */}
        <path d={`M${P.x - 13 * S * 0.72} ${P.y - 13 * S * 0.69}L${P.x - 78} ${P.y - 64}H${P.x - 96}`} fill="none" stroke={LIGAND} strokeWidth="1.5" />
        <text x={P.x - 100} y={P.y - 59} textAnchor="end" fontSize="16" fill={INK}>oxytocin</text>

        {/* 10 Å bar */}
        <g transform={`translate(${P.x - 30 * S} ${P.y + 41 * S})`} fill={INK} stroke={INK} fontSize="13">
          <path d={`M0 6H${10 * S}M0 1v8M${10 * S} 1v8`} fill="none" strokeWidth="1.25" />
          <text x={10 * S + 5} y="10" stroke="none">10 Å</text>
        </g>

        {/* Relay stations */}
        {RELAY.map((r, i) => {
          const p = at(r.ring, r.deg);
          const prev = i === 0 ? { x: P.x + 2, y: P.y + MAX_R * S + 2 } : at(RELAY[i - 1].ring, RELAY[i - 1].deg);
          const last = i === RELAY.length - 1;
          const t = 900 + i * 160;
          return (
            <g key={r.label}>
              <path className="plate-node" style={delay(t)} d={`M${prev.x} ${prev.y}L${p.x} ${p.y}`}
                fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="4 3" />
              <g className="plate-node" style={delay(t + 120)}>
                <circle cx={p.x} cy={p.y} r={last ? 10 : 9} fill={last ? INK : INSET} stroke={INK} strokeWidth="1.5" />
                {r.side === "left" && (
                  <text x={p.x - 15} y={p.y + 5} textAnchor="end" fontSize="15" fill={INK} {...halo}>{r.label}</text>
                )}
                {r.side === "right" && (
                  <>
                    <text x={p.x + 12} y={p.y + 26} fontSize="15" fill={INK} {...halo}>{r.label}</text>
                    <text x={p.x + 12} y={p.y + 42} fontSize="13" fill={INK} {...halo}>{r.note}</text>
                  </>
                )}
                {r.side === "below" && (
                  <text x={p.x} y={p.y + 30} textAnchor="middle" fontSize="15" fill={INK} {...halo}>{r.label}</text>
                )}
                {r.side === "end" && (
                  <>
                    <text x={W - 10} y={p.y + 32} textAnchor="end" fontSize="16" fill={INK} {...halo}>{r.label}</text>
                    <text x={W - 10} y={p.y + 48} textAnchor="end" fontSize="13" fill={INK} {...halo}>{r.note}</text>
                  </>
                )}
              </g>
            </g>
          );
        })}
        {(() => {
          const from = at(RELAY[1].ring, RELAY[1].deg);
          const p = at(DAG.ring, DAG.deg);
          return (
            <g className="plate-node" style={delay(1300)}>
              <path d={`M${from.x} ${from.y}L${p.x} ${p.y}`} fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="4 3" />
              <circle cx={p.x} cy={p.y} r="6" fill={INSET} stroke={INK} strokeWidth="1.5" />
              <text x={p.x - 12} y={p.y + 5} textAnchor="end" fontSize="14" fill={INK} {...halo}>{DAG.label}</text>
            </g>
          );
        })()}
      </svg>}
    </FigurePlate>
  );
}
