import figure from "@/lib/structures/retatrutide-receptors.json";
import { ink } from "@/lib/figure-palette";
import { FigurePlate } from "./FigurePlate";
import { RelayNode, RelayStep, relayLegend } from "./Relay";

const PAIR = "metabolic" as const;
const { width: PW, height: PH, structures } = figure;
const { unitsPerAngstrom, smoothingResidues } = figure.view;
const barLength = 10 * unitsPerAngstrom;
// Keep the three projections at the same scale with one panel per third.
const panelWidth = PW + 12;
const W = panelWidth * structures.length;
const H = PH + 14;
const NEAR = structures[0].receptorPaths.length - 1;

const path = (pts: number[][]) => `M${pts.map((p) => `${p[0]} ${p[1]}`).join("L")}`;

const LIGAND = ink("ligand", PAIR);
const RECEPTOR = ink("receptor", PAIR);
const INSET = ink("inset", PAIR);
const INK = ink("ink", PAIR);

export function RetatrutidePropagation({ n, id = "retatrutide-propagation" }: { n: string; id?: string }) {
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
      label="Cryo-EM structures"
      reference={structures.map((s) => s.id).join(" / ")}
      caption="Retatrutide binds three receptors." secondLine="Its N-terminus sits deep in each pocket."
      scale={{ label: "10 Å", basis: `bar drawn in each panel, ${unitsPerAngstrom} units/Å projection` }}
      legend={[
        { label: "Ligand, retatrutide", role: "ligand" },
        { label: "Receptor Cα trace", role: "trace" },
        { label: "N-terminus", role: "terminus" },
      ]}
      credit={
        <>
          PDB {structures.map((s) => s.id).join(" / ")} · {paper.journal} {paper.year} · PMID {paper.pmid} ·{" "}
          <a href={`https://doi.org/${paper.doi}`}>DOI {paper.doi}</a>
        </>
      }
      requiredTerms={structures.flatMap(s => [s.receptor, s.id])}
      textVersion={
        <>
          <p>
            Peptide chain P and receptor chain R share one projection across all three cryo-EM alpha-carbon traces.
            {structures.map((s) => ` ${s.receptor}: PDB ${s.id} at ${s.resolution.toFixed(2)} Å, receptor chain ${s.receptorChain}, peptide chain ${s.peptideChain}, ${s.peptideResiduesModelled} peptide residues modelled.`).join("")}
          </p>
          <p>
            The peptide enters each receptor from above. Its N-terminus, marked with a dot, sits deepest in the
            receptor core. Only resolved residues are drawn: the first {lo === hi ? hi : `${lo}–${hi}`}. Receptor
            traces are smoothed over ±{smoothingResidues} residues and gaps are not bridged. Each panel carries a 10 Å scale bar {`at ${unitsPerAngstrom}`} units per ångström.
          </p>
          <p>
            The traces omit unresolved residues, all atoms except alpha carbons, the fatty-acid side chain, the G protein and the stabilizing nanobody.
          </p>
        </>
      }
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ aspectRatio: `${W} / ${H}` }}
        width="100%"
        role="img"
        aria-labelledby={titleId}
        aria-describedby={descId}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        <title id={titleId}>Retatrutide at the GLP-1, GIP and glucagon receptors</title>
        <desc id={descId}>
          One retatrutide molecule, traced in the pocket of each of its three receptors from deposited
          cryo-EM coordinates. The dot marks its N-terminus.
        </desc>
        {/* Deposited panels */}
        {structures.map((s, i) => {
          const pep = path(s.peptide);
          const nTerm = s.peptide[0];
          return (
            <g key={s.id} transform={`translate(${i * panelWidth + 6} 0)`}>
              <title>{`${s.receptor}, PDB ${s.id}, ${s.resolution.toFixed(2)} Å`}</title>
              {s.receptorPaths.map((d, k) => (
                <g key={k}>
                  <path d={d} fill="none" stroke={INSET} strokeWidth={8 + (k / NEAR) * 3} strokeLinejoin="round" />
                  <path d={d} fill="none" stroke={RECEPTOR} strokeWidth={2.4 + (k / NEAR) * 3.2}
                    strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ))}
              <path d={pep} fill="none" stroke={INSET} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
              <path data-coords="" d={pep} fill="none" stroke={LIGAND} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={nTerm[0]} cy={nTerm[1]} r="6.5" fill={RECEPTOR} stroke={INSET} strokeWidth="1.5" />
              <circle cx={nTerm[0]} cy={nTerm[1]} r="3" fill={LIGAND} />
              <g transform={`translate(${PW / 2 - 36} ${PH - 2})`} fill={INK} stroke={INK} fontSize="19">
                <path d={`M0 6H${barLength}M0 1v8M${barLength} 1v8`} fill="none" strokeWidth="1.25" />
                <text x={barLength + 5} y="10" stroke="none">10 Å</text>
              </g>
            </g>
          );
        })}
      </svg>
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

export function RetatrutideRelay({ n }: { n: string }) {
  return (
    <FigurePlate n={n} id="retatrutide-relay" pair={PAIR} label="Retatrutide · schematic relay"
      caption="Three receptors activate Gαs." secondLine="Their signals converge to raise cAMP."
      relay legend={relayLegend}
      credit={<>Gs complexes: <a href={`https://doi.org/${structures[0].doi}`}>DOI {structures[0].doi}</a> · Agonism at all three receptors: <a href="https://pubmed.ncbi.nlm.nih.gov/35985340/">Cell Metab 2022, PMID 35985340</a></>}
      requiredTerms={["Gαs", "adenylyl cyclase", "cAMP"]}
      textVersion={
        <>
          <p>The three branches represent GLP-1, GIP, and glucagon receptor activation by retatrutide. Each complex was solved bound to Gs,
            which drives adenylyl cyclase and raises cAMP.</p>
          <p>
            The figure is schematic, not from coordinates. Each receptor sits in a membrane band
            and relays to a Gαs node. All three Gαs nodes converge on cAMP, made by adenylyl cyclase. Each
            deposited complex contains Gs. The arcs are equal in weight and do not show relative potency, which
            differs across the three receptors.
          </p>
        </>
      }
    >
      <svg viewBox="0 0 420 246" width="100%" role="img" aria-label="GLP-1R, GIPR and GCGR signal through Gαs and adenylyl cyclase to raise cAMP">
        <rect x="4" y="38" width="412" height="16" fill={RECEPTOR} fillOpacity=".12" />
        <path d="M4 38H416M4 54H416" stroke={RECEPTOR} fill="none" />
        <g fill={INK} fontSize="14">
          <text x="8" y="51">Membrane</text>{" "}
          <text x="8" y="79">Cytosol</text>{" "}
        </g>
        {structures.map(({ short }, i) => {
          const x = 104 + 106 * i;
          return (
            <g key={short}>
              <RelayStep pair={PAIR} d={`M${x} 55V94`} />
              <RelayStep pair={PAIR} d={`M${x} 112 C${x} 141 210 124 210 153`} />
              <RelayNode kind="receptor" pair={PAIR} x={x} y={46} label={short} side="above" />
              <RelayNode kind="effector" pair={PAIR} x={x} y={103} label="Gαs" />
            </g>
          );
        })}
        <RelayStep pair={PAIR} d="M210 171V212" />
        <RelayNode kind="effector" pair={PAIR} x={210} y={162} label="Adenylyl cyclase" />
        <RelayNode kind="messenger" pair={PAIR} x={210} y={221} label="cAMP ↑" />
      </svg>
    </FigurePlate>
  );
}
