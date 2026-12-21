import data from "@/lib/structures/oxytocin-signal.json";
import { ink } from "@/lib/figure-palette";
import { FigurePlate } from "./FigurePlate";
import { RelayNode, RelayStep, relayLegend } from "./Relay";

const PAIR = "neuroendocrine" as const;
const S = 3.6;
// Translate the projection as a unit so the entire boundary is visible.
const W = 320;
const P = { x: W / 2, y: 88 };
const MAX_R = Math.max(...data.receptor.flatMap(s => s.points.map(([x, y]) =>
  Math.hypot(x * S, P.y + y * S - W / 2))));
const BOUNDARY = Math.ceil(MAX_R) + 8;

const LIGAND = ink("ligand", PAIR);
const RECEPTOR = ink("receptor", PAIR);
const INSET = ink("inset", PAIR);
const INK = ink("ink", PAIR);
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

export function OxytocinPropagation({ n, id = "oxytocin-propagation" }: { n: string; id?: string }) {
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;
  const residues = data.sequence.split("");

  return (
    <FigurePlate
      n={n}
      id={id}
      pair={PAIR}
      model
      label="Cryo-EM structure"
      reference={<a href="https://www.rcsb.org/structure/7RYC" className="numeral">PDB {data.pdb} · {data.resolution.toFixed(2)} Å</a>}
      caption="Oxytocin in the OXTR binding pocket."
      scale={{ label: "10 Å", basis: `bar drawn beside the receptor, ${S} units/Å projection` }}
      legend={[
        { label: "Ligand, oxytocin", role: "ligand" },
        { label: "OXTR Cα trace", role: "trace" },
      ]}
      credit={
        <>
          <a href="https://www.rcsb.org/structure/7RYC">PDB 7RYC</a> ·{" "}
          <a href="https://www.nature.com/articles/s41594-022-00728-4">Meyerowitz et al., Nat Struct Mol Biol 2022</a> ·
          Sequence <a href="https://www.uniprot.org/uniprotkb/P01178/entry">UniProt P01178</a> · Coupling{" "}
          <a href="https://www.nature.com/articles/s41467-022-31325-0">Waltenspühl et al., Nat Commun 2022</a>
        </>
      }
      requiredTerms={[data.sequence, data.pdb]}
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
      <svg
        viewBox={`0 0 ${W} ${W}`}
        width="100%"
        role="img"
        aria-labelledby={titleId}
        aria-describedby={descId}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        <title id={titleId}>Oxytocin in the OXTR pocket</title>
        <desc id={descId}>
          Oxytocin traced in the pocket of its receptor, OXTR, from deposited cryo-EM coordinates.
          A solid ring encloses every deposited coordinate from PDB 7RYC.
        </desc>
        <circle data-boundary="" cx={W / 2} cy={W / 2} r={BOUNDARY} fill="none" stroke={INK} strokeWidth="1.25" />
        {/* Receptor backbone, far to near */}
        {bins.map((segs, k) => (
          <g key={k}>
            <path d={segs.join("")} fill="none" stroke={INSET} strokeWidth={4.6 + k * 0.5} strokeLinecap="round" />
            <path data-coords="" d={segs.join("")} fill="none" stroke={RECEPTOR} strokeWidth={1.5 + k * 0.42} strokeLinecap="round" />
          </g>
        ))}
        <text x={P.x + 70} y={P.y + 34 * S} fontSize="15" fill={INK} {...halo}>OXTR</text>

        {/* Pocket and ligand */}
        <circle cx={P.x} cy={P.y} r={13 * S} fill="none" stroke={LIGAND} strokeWidth="1.5" />
        <path d={pepPath} fill="none" stroke={INSET} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path data-coords="" d={pepPath} fill="none" stroke={LIGAND} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${c1.x} ${c1.y}L${c6.x} ${c6.y}`} stroke={INK} strokeWidth="1.25" />
        {pep.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={i === 0 || i === 5 ? 3.4 : 2.2} fill={i === 0 || i === 5 ? INK : INSET}
            stroke={LIGAND} strokeWidth={i === 0 || i === 5 ? 0 : 1.2} />
        ))}

        {/* Ligand label */}
        <path d={`M${P.x - 13 * S * 0.72} ${P.y - 13 * S * 0.69}L${P.x - 58} ${P.y - 64}H${P.x - 68}`} fill="none" stroke={LIGAND} strokeWidth="1.5" />
        <text x={P.x - 72} y={P.y - 59} textAnchor="end" fontSize="13" fill={INK} {...halo}>oxytocin</text>

        {/* 10 Å bar */}
        <g transform={`translate(${P.x - 40 * S} ${P.y + 58 * S})`} fill={INK} stroke={INK} fontSize="13">
          <path d={`M0 6H${10 * S}M0 1v8M${10 * S} 1v8`} fill="none" strokeWidth="1.25" />
          <text x={10 * S + 5} y="10" stroke="none">10 Å</text>
        </g>
      </svg>
    </FigurePlate>
  );
}

// Four concentric arcs. IP₃ and DAG are products of the same cleavage.
const radii = [48, 96, 144, 192];
const origin = { x: 210, y: 42 };
const position = (ring: number, direction = 0) => {
  const radius = radii[ring - 1];
  const angle = direction * Math.PI / 5;
  return { x: origin.x + radius * Math.sin(angle), y: origin.y + radius * Math.cos(angle) };
};

export function OxytocinRelay({ n }: { n: string }) {
  const plc = position(2);
  return (
    <FigurePlate n={n} id="oxytocin-relay" pair={PAIR} label="Oxytocin · Gq relay" reference="Schematic"
      caption="Ring spacing shows order, not distance or time."
      legend={relayLegend}
      credit={<>Coupling <a href="https://www.nature.com/articles/s41467-022-31325-0">Waltenspühl et al., Nat Commun 2022</a></>}
      requiredTerms={["Gαq", "IP₃", "DAG", "Ca²⁺"]}
      textVersion={
        <>
          <p>
            The figure is schematic, not from coordinates, and so is the membrane band. Each ring
            carries one relay step, in order: Gαq, then phospholipase C-beta, which cleaves PIP₂ into IP₃ and DAG.
            IP₃ releases calcium from the endoplasmic reticulum, raising cytosolic Ca²⁺; DAG activates protein kinase
            C.
          </p>
          <p>
            Binding transitions, membrane and downstream signal relay are schematic, not deposited coordinates or
            measured dynamics. Gq is a major OXTR signaling route, not its only coupling partner. This plate explains
            molecular recognition, not clinical benefit.
          </p>
        </>
      }
    >
      <svg viewBox="0 0 420 260" width="100%" role="img"
        aria-label="OXTR signals via Gαq and PLCβ. IP₃ releases calcium from the ER and DAG activates PKC.">
        <rect x="8" y="34" width="404" height="16" fill={RECEPTOR} fillOpacity=".12" />
        <path d="M8 34H412M8 50H412" stroke={RECEPTOR} fill="none" />
        <text x="10" y="25" fill={INK} fontSize="14">Membrane</text>
        {radii.map(r => (
          <path key={r} data-ring="" d={`M${origin.x - r} ${origin.y} a${r} ${r} 0 0 0 ${2 * r} 0`}
            fill="none" stroke={RECEPTOR} strokeOpacity=".45" />
        ))}
        <RelayStep pair={PAIR} d={`M210 42V${plc.y}`} />
        {[-1, 1].map(side => {
          const product = position(3, side);
          const target = position(4, side);
          return (
            <g key={side}>
              <RelayStep pair={PAIR} d={`M${plc.x} ${plc.y}L${product.x} ${product.y}L${target.x} ${target.y}`} />
              <RelayNode pair={PAIR} kind="messenger" {...product} label={side < 0 ? "IP₃" : "DAG"} side={side < 0 ? "left" : "right"} />
              <RelayNode pair={PAIR} kind={side < 0 ? "messenger" : "effector"} {...target}
                label={side < 0 ? "Ca²⁺ ↑ from ER" : "PKC"} side="below" />
            </g>
          );
        })}
        <RelayNode pair={PAIR} kind="receptor" {...origin} label="OXTR" side="above" />
        <RelayNode pair={PAIR} kind="effector" {...position(1)} label="Gαq" />
        <RelayNode pair={PAIR} kind="effector" {...plc} label="PLCβ" side="left" />
        <text x="230" y="136" fontSize="14" fill={INK} {...halo}>cleaves PIP₂</text>
      </svg>
    </FigurePlate>
  );
}
