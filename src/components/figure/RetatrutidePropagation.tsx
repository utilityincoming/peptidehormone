import figure from "@/lib/structures/retatrutide-receptors.json";
import { ink } from "@/lib/figure-palette";
import { FigurePlate } from "./FigurePlate";

/* ── Retatrutide: one ligand, three receptors, one relay ─────────────────────
   Above the rule, everything is deposited geometry: the three panels paint the
   alpha-carbon traces that scripts/build-structure-figure.mjs projects from
   PDB 8YW3, 8YW4 and 8YW5 in one peptide-defined frame at 3.2 units/Å. The
   amber arcs only connect the one ligand label to the peptide in each panel.

   Below the rule, everything is schematic and dashed: the membrane band, the
   Gαs nodes and the cAMP node. Each deposited complex contains Gs (omitted
   from the traces); Gs → adenylyl cyclase → cAMP is the canonical readout at
   all three receptors. Arc weights are equal and do not encode potency.

   Depth in the receptor bundle is drawn by stroke width and occlusion, not by
   opacity, so every strand keeps full receptor ink and the 3:1 separation
   from the amber ligand holds in grayscale. Server component, no client JS. */

const PAIR = "metabolic" as const;
const { width: PW, height: PH, structures } = figure;
const { unitsPerAngstrom, smoothingResidues } = figure.view;
const barLength = 10 * unitsPerAngstrom;
const W = 600;
const MARGIN = 12;
const GAP = (W - 2 * MARGIN - 3 * PW) / 2;
const TOP = 74; // panels start below the ligand fan
const RULE = TOP + PH + 18;
const BAND = { y: RULE + 34, h: 26 };
const GS_Y = BAND.y + BAND.h + 34;
const CAMP = { x: W / 2, y: GS_Y + 58 };
export const PROPAGATION_VIEWBOX = { width: W, height: CAMP.y + 26 };
const ORIGIN = { x: W / 2, y: 30 };
const NEAR = structures[0].receptorPaths.length - 1;

const panelX = (i: number) => MARGIN + i * (PW + GAP);
const path = (pts: number[][]) => `M${pts.map((p) => `${p[0]} ${p[1]}`).join("L")}`;
/** Highest point of the peptide: where it leaves the extracellular domain. */
const entry = (pts: number[][]) => pts.reduce((a, b) => (b[1] < a[1] ? b : a));
const delay = (ms: number) => ({ ["--arc-delay" as string]: `${ms}ms` });

const LIGAND = ink("ligand", PAIR);
const RECEPTOR = ink("receptor", PAIR);
const INSET = ink("inset", PAIR);
const INK = ink("ink", PAIR);

export const PROPAGATION_RASTER_WIDTHS = [480, 960, 1920] as const;

/** Raster plates are cut from this same SVG by scripts/build-profile-plates.mjs. */
function PropagationRaster({ alt }: { alt: string }) {
  const set = (format: string, theme = "light") =>
    PROPAGATION_RASTER_WIDTHS.map((w) => `/artwork/structures/retatrutide-propagation-${theme}-${w}.${format} ${w}w`).join(", ");
  const sizes = "(min-width: 1024px) 640px, 92vw";
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" type="image/avif" srcSet={set("avif", "dark")} sizes={sizes} />
      <source media="(prefers-color-scheme: dark)" type="image/webp" srcSet={set("webp", "dark")} sizes={sizes} />
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src="/artwork/structures/retatrutide-propagation-light-960.webp" srcSet={set("webp")} sizes={sizes} alt={alt}
        width={PROPAGATION_VIEWBOX.width} height={PROPAGATION_VIEWBOX.height} loading="lazy" decoding="async"
        style={{ display: "block", width: "100%", height: "auto" }} />
    </picture>
  );
}

export function RetatrutidePropagation({ n, id = "retatrutide-propagation", raster = false }: {
  n: string; id?: string;
  /** Serve the prebuilt raster instead of inline SVG, to keep monograph HTML small. */
  raster?: boolean;
}) {
  const paper = structures[0];
  const counts = structures.map((s) => s.peptideResiduesModelled);
  const lo = Math.min(...counts);
  const hi = Math.max(...counts);
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;

  return (
    <FigurePlate
      n={n}
      id={id}
      pair={PAIR}
      model
      label="Cryo-EM structures, then schematic relay"
      reference={structures.map((s) => s.id).join(" / ")}
      caption={
        <>
          One retatrutide molecule, traced in the pocket of each of its three receptors from deposited
          cryo-EM coordinates. Below the rule the relay is schematic: each complex was solved bound to Gs,
          which drives adenylyl cyclase and raises cAMP.
        </>
      }
      scale={{ label: "10 Å", basis: `bar drawn in each panel, ${unitsPerAngstrom} units/Å projection` }}
      legend={[
        { label: "Ligand, retatrutide", role: "ligand" },
        { label: "Receptor Cα trace", role: "receptor" },
        { label: "Schematic relay", role: "schematic" },
      ]}
      credit={
        <>
          PDB {structures.map((s) => s.id).join(" / ")} · {paper.journal} {paper.year} · PMID {paper.pmid} ·{" "}
          <a href={`https://doi.org/${paper.doi}`}>DOI {paper.doi}</a> · Agonism at all three receptors:{" "}
          <a href="https://pubmed.ncbi.nlm.nih.gov/35985340/">Cell Metab 2022, PMID 35985340</a>
        </>
      }
      requiredTerms={structures.flatMap(s => [s.receptor, s.id])}
      textVersion={
        <>
          <p>
            Retatrutide bound to three receptors, from cryo-EM alpha-carbon traces in one shared frame.
            {structures.map((s) => ` ${s.receptor}: PDB ${s.id} at ${s.resolution.toFixed(2)} Å, receptor chain ${s.receptorChain}, peptide chain ${s.peptideChain}, ${s.peptideResiduesModelled} peptide residues modelled.`).join("")}
          </p>
          <p>
            The peptide enters each receptor from above. Its N-terminus, marked with a dot, sits deepest in the
            receptor core. Only resolved residues are drawn: the first {lo === hi ? hi : `${lo}–${hi}`}. Receptor
            traces are smoothed over ±{smoothingResidues} residues and gaps are not bridged. Each panel carries a 10 Å scale bar at{" "}
            {unitsPerAngstrom} units per ångström.
          </p>
          <p>
            The traces omit unresolved residues, all atoms except alpha carbons, the fatty-acid side chain, the G protein and the stabilizing nanobody.
          </p>
          <p>
            Below the rule the figure is schematic, not from coordinates. Each receptor sits in a membrane band
            and relays to a Gαs node. All three Gαs nodes converge on cAMP, made by adenylyl cyclase. Each
            deposited complex contains Gs. The arcs are equal in weight and do not show relative potency, which
            differs across the three receptors.
          </p>
        </>
      }
    >
      {raster ? <PropagationRaster alt="Retatrutide traced in the pockets of the GLP-1, GIP and glucagon receptors from PDB 8YW3, 8YW4 and 8YW5, with a schematic relay through a membrane band to Gαs and cAMP." /> : <svg
        viewBox={`0 0 ${PROPAGATION_VIEWBOX.width} ${PROPAGATION_VIEWBOX.height}`}
        width="100%"
        role="img"
        aria-labelledby={titleId}
        aria-describedby={descId}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        <title id={titleId}>Retatrutide at the GLP-1, GIP and glucagon receptors, and the shared cAMP relay</title>
        <desc id={descId}>
          One amber ligand fans out to three panels. Each panel is a deposited backbone trace of a receptor with
          retatrutide in its pocket: PDB 8YW3, 8YW4 and 8YW5. Below a rule, dashed schematic lines carry each
          receptor through a membrane band to Gαs and converge on cAMP.
        </desc>

        {/* Ligand origin */}
        <g className="plate-node" style={delay(0)}>
          <text x={ORIGIN.x} y={ORIGIN.y - 12} textAnchor="middle" fontSize="16" fill={INK}>retatrutide</text>
          <circle cx={ORIGIN.x} cy={ORIGIN.y} r="6" fill={LIGAND} stroke={INSET} strokeWidth="2" />
        </g>

        {structures.map((s, i) => {
          const x0 = panelX(i);
          const e = entry(s.peptide);
          const end = { x: x0 + e[0], y: TOP + e[1] };
          const cx = (ORIGIN.x + end.x) / 2;
          return (
            <path
              key={`fan-${s.id}`}
              className="plate-arc"
              style={delay(120 + i * 90)}
              pathLength={1}
              d={`M${ORIGIN.x} ${ORIGIN.y + 6} C${ORIGIN.x} ${ORIGIN.y + 34} ${cx} ${end.y - 40} ${end.x} ${end.y - 4}`}
              fill="none"
              stroke={LIGAND}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          );
        })}

        {/* Deposited panels */}
        {structures.map((s, i) => {
          const pep = path(s.peptide);
          const nTerm = s.peptide[0];
          return (
            <g key={s.id} transform={`translate(${panelX(i)} ${TOP})`}>
              <title>{`${s.receptor}, PDB ${s.id}, ${s.resolution.toFixed(2)} Å`}</title>
              {s.receptorPaths.map((d, k) => (
                <g key={k}>
                  <path d={d} fill="none" stroke={INSET} strokeWidth={8 + (k / NEAR) * 3} strokeLinejoin="round" />
                  <path d={d} fill="none" stroke={RECEPTOR} strokeWidth={2.4 + (k / NEAR) * 3.2}
                    strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ))}
              <path d={pep} fill="none" stroke={INSET} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
              <path d={pep} fill="none" stroke={LIGAND} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={nTerm[0]} cy={nTerm[1]} r="6.5" fill={RECEPTOR} stroke={INSET} strokeWidth="1.5" />
              <circle cx={nTerm[0]} cy={nTerm[1]} r="3" fill={LIGAND} />
              <g fill={INK} stroke={INK} fontSize="12">
                <path d={`M${nTerm[0] + 6} ${nTerm[1] - 6} L${nTerm[0] + 18} ${nTerm[1] - 18}`} fill="none" strokeWidth="1" />
                <text x={nTerm[0] + 20} y={nTerm[1] - 20} stroke="none" fontSize="14">N</text>
              </g>
              <g transform={`translate(4 ${PH - 12})`} fill={INK} stroke={INK} fontSize="13">
                <path d={`M0 6H${barLength}M0 1v8M${barLength} 1v8`} fill="none" strokeWidth="1.25" />
                <text x={barLength + 5} y="10" stroke="none">10 Å</text>
              </g>
            </g>
          );
        })}

        {/* Rule between deposited and schematic */}
        <path d={`M${MARGIN} ${RULE}H${W - MARGIN}`} stroke={INK} strokeWidth="1" />
        <text x={MARGIN + PW + GAP / 2} y={RULE + 18} textAnchor="middle" fontSize="12" fill={INK}>schematic below this rule</text>

        {/* Membrane band */}
        <g>
          <rect x={MARGIN} y={BAND.y} width={W - 2 * MARGIN} height={BAND.h} fill="none" />
          <path d={`M${MARGIN} ${BAND.y}H${W - MARGIN}M${MARGIN} ${BAND.y + BAND.h}H${W - MARGIN}`}
            stroke={INK} strokeWidth="1.25" strokeDasharray="5 3" />
          <text x={MARGIN} y={BAND.y + BAND.h / 2 + 4} fontSize="13" fill={INK}>membrane</text>
          <text x={MARGIN} y={BAND.y + BAND.h + 18} fontSize="13" fill={INK}>cytosol</text>
        </g>

        {structures.map((s, i) => {
          const x = panelX(i) + PW / 2;
          const from = { x, y: TOP + PH + 4 };
          const t = 650 + i * 90;
          return (
            <g key={`relay-${s.id}`}>
              <path className="plate-node" style={delay(t)}
                d={`M${from.x} ${from.y}V${BAND.y - 4}`}
                fill="none" stroke={RECEPTOR} strokeWidth="2" strokeDasharray="4 3" />
              <rect className="plate-node" style={delay(t + 200)} x={x - 7} y={BAND.y - 4} width="14" height={BAND.h + 8} rx="2"
                fill={RECEPTOR} />
              <text x={x + 12} y={BAND.y + BAND.h / 2 + 5} fontSize="15" fill={INK}>{s.short}</text>
              <path className="plate-node" style={delay(t + 300)}
                d={`M${x} ${BAND.y + BAND.h + 4}V${GS_Y - 10}`} fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="4 3" />
              <g className="plate-node" style={delay(t + 450)}>
                <circle cx={x} cy={GS_Y} r="9" fill={INSET} stroke={INK} strokeWidth="1.5" />
                <text x={x + 14} y={GS_Y + 5} fontSize="15" fill={INK}>Gαs</text>
              </g>
              <path className="plate-node" style={delay(t + 600)}
                d={`M${x} ${GS_Y + 9} C${x} ${GS_Y + 34} ${CAMP.x} ${CAMP.y - 34} ${CAMP.x} ${CAMP.y - 11}`}
                fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="4 3" />
            </g>
          );
        })}

        <g className="plate-node" style={delay(1500)}>
          <circle cx={CAMP.x} cy={CAMP.y} r="10" fill={INK} />
          <text x={CAMP.x + 16} y={CAMP.y + 5} fontSize="16" fill={INK}>cAMP ↑</text>
          <text x={CAMP.x - 16} y={CAMP.y + 5} textAnchor="end" fontSize="13" fill={INK}>via adenylyl cyclase</text>
        </g>
      </svg>}
      <ul className="propagation-panels">
        {structures.map((s) => (
          <li key={s.id}>
            <span className="propagation-receptor">{s.receptor}</span>
            <a href={`https://www.rcsb.org/structure/${s.id}`} className="numeral">
              <span>PDB {s.id}</span> <span>{s.resolution.toFixed(2)} Å</span>
            </a>
          </li>
        ))}
      </ul>
    </FigurePlate>
  );
}
