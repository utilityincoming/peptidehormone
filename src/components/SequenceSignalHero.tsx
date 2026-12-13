import { InstrumentHeader } from "@/components/InstrumentHeader";
import { ProfilePlateImage } from "./ProfilePlateImage";
import data from "@/lib/structures/oxytocin-signal.json";
import styles from "./sequence-signal.module.css";

const peptidePath = `M${data.peptide.map(([x, y]) => `${x},${y}`).join("L")}`;
const sequence = data.sequence.split("");

export function SequenceSignalHero({ compactPayload = false }: { compactPayload?: boolean }) {
  return (
    <figure className={`scientific-frame ${styles.plate}`}>
      <InstrumentHeader model label="OXTR backbone" reference="PDB 7RYC · 2.90 Å" />
      <div className={styles.sequence}>
        <p className={styles.label}>Mature oxytocin</p>
        <ol className={styles.residues} aria-label="Oxytocin amino acid sequence">
          {sequence.map((residue, index) => (
            <li key={index} className={data.disulfide.includes(index + 1) ? styles.cysteine : undefined}>
              {residue}
            </li>
          ))}
        </ol>
        <p className={styles.chemistry}>Cys1–Cys6 disulfide <span>Gly9–NH₂</span></p>
      </div>

      {compactPayload ? <ProfilePlateImage id="7RYC" width={480} height={176}
        alt="The receptor-bound oxytocin fold enlarged at left, and oxytocin bound to OXTR across a schematic membrane with Gq signaling at right. Backbone traces from PDB 7RYC." /> : <OxytocinSignalDiagram />}

      <figcaption className="figure-caption">
        <p>Backbone traces from <a href="https://www.rcsb.org/structure/7RYC">PDB 7RYC</a>. Membrane and signaling are schematic.</p>
        <details>
          <summary>Sources and how to read the plate</summary>
          <div className={styles.notes}>
            <p>Mature oxytocin is released from a larger precursor. Its Cys1–Cys6 disulfide constrains the ring, and Gly9 is amidated. <a href="https://www.uniprot.org/uniprotkb/P01178/entry">UniProt P01178 [1]</a>.</p>
            <p>The fold inset and receptor-bound peptide show the same conformation at different scales, not a folding trajectory. The sequence is a chemical index, not a claim that unbound oxytocin is linear. Precursor processing is not pictured.</p>
            <p>Peptide (chain L) and receptor (chain O) Cα traces are projected from <a href="https://www.rcsb.org/structure/7RYC">PDB 7RYC [2]</a>, a 2.90 Å cryo-EM structure. Receptor traces are smoothed; gaps are not bridged. Side chains, ions, the engineered miniG complex and antibody are omitted. The inset is not a structure of the isolated peptide. <a href="https://www.nature.com/articles/s41594-022-00728-4">Meyerowitz et al., 2022 [3]</a>.</p>
            <p>Binding transitions, membrane and downstream signal relay are schematic, not deposited coordinates or measured dynamics. Gq is a major OXTR signaling route, not its only coupling partner. <a href="https://www.nature.com/articles/s41467-022-31325-0">Waltenspühl et al., 2022 [4]</a>. This plate explains molecular recognition, not clinical benefit.</p>
          </div>
        </details>
      </figcaption>
    </figure>
  );
}

function OxytocinSignalDiagram() {
  return (
    <svg className={styles.diagram} viewBox="0 0 480 176" role="img" aria-labelledby="oxytocin-plate-title" aria-describedby="oxytocin-plate-description">
      <title id="oxytocin-plate-title">Oxytocin fold and receptor binding</title>
      <desc id="oxytocin-plate-description">
        The left panel enlarges the receptor-bound oxytocin fold. The right panel
        shows the same peptide bound to OXTR across a schematic membrane, with
        Gq signaling indicated below. The traces use PDB 7RYC coordinates.
      </desc>

      <rect width="480" height="176" rx="8" fill="var(--panel)" />
      <path d="M218 14v148" stroke="var(--card-rule)" />
      <text x="16" y="26" className={styles.svgLabel}>Bound fold</text>
      <g transform="translate(112 96) scale(6)">
        <path d={peptidePath} fill="none" stroke="var(--figure-native)" strokeWidth="1.3" strokeLinejoin="round" />
        {data.peptide.map(([x, y], index) => (
          <circle key={index} cx={x} cy={y} r="1.05" fill="var(--surface)" stroke="var(--figure-native)" strokeWidth=".45" />
        ))}
      </g>
      <text x="16" y="156" className={styles.svgNote}>Enlarged trace</text>

      <text x="235" y="26" className={styles.svgLabel}>Receptor binding</text>
      <rect x="235" y="63" width="229" height="57" rx="4" fill="var(--figure-membrane)" />
      <path d="M235 63h229m-229 57h229" stroke="var(--text-muted)" strokeDasharray="2 4" />
      <text x="247" y="96" className={styles.svgNote}>Membrane</text>
      <g transform="translate(376 61) scale(1.44)">
        <ReceptorBindingTraces />
      </g>
      <text x="420" y="95" className={styles.svgLabel}>OXTR</text>
      <path strokeDasharray="3 2" d="M374 133v12m-4-4 4 4 4-4" fill="none" stroke="var(--figure-signal)" strokeWidth="var(--stroke-fine)" />
      <text x="387" y="155" className={styles.svgNote}>Gq signal</text>
    </svg>
  );
}

export function OxytocinBindingPreview() {
  return (
    <svg className={styles.diagram} viewBox="0 0 204 112" role="img"
      aria-labelledby="oxytocin-preview-title" aria-describedby="oxytocin-preview-description">
      <title id="oxytocin-preview-title">Oxytocin bound to its receptor</title>
      <desc id="oxytocin-preview-description">
        The oxytocin trace sits in the binding pocket of the gray oxytocin
        receptor (OXTR). Both backbone traces come from PDB 7RYC. The shaded
        membrane is schematic.
      </desc>
      <rect width="204" height="112" rx="4" fill="var(--panel)" />
      <rect x="10" y="41" width="184" height="46" rx="2" fill="var(--figure-membrane)" />
      <path d="M10 41h184m-184 46h184" fill="none" stroke="var(--text-muted)" strokeWidth=".6" strokeDasharray="2 3" />
      <g transform="translate(102 36) scale(1.2)">
        <ReceptorBindingTraces peptideColor="var(--figure-native)" />
      </g>
      <path d="M59 26h20l11 4" fill="none" stroke="var(--figure-native)" strokeWidth=".7" />
      <text x="15" y="29" fill="var(--figure-native)" fontSize="10" fontWeight="600">Oxytocin</text>
      <path d="M119 67h21" fill="none" stroke="var(--text-secondary)" strokeWidth=".7" />
      <text x="144" y="70" fill="var(--text-secondary)" fontSize="10" fontWeight="600">OXTR</text>
    </svg>
  );
}

function ReceptorBindingTraces({ peptideColor = "var(--figure-native)" }: { peptideColor?: string }) {
  return (
    <>
      {data.receptor.map(({ points: [[x1, y1], [x2, y2]] }, index) => (
        <line key={index} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="var(--figure-receptor)" strokeOpacity={.35 + index / data.receptor.length * .6}
          strokeWidth="var(--plot-stroke)" strokeLinecap="round" />
      ))}
      <path d={peptidePath} fill="none" stroke={peptideColor} strokeWidth="var(--stroke-emphasis)" strokeLinejoin="round" />
    </>
  );
}
