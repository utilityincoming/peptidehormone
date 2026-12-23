import { ink } from "@/lib/figure-palette";
import { sequenceFor } from "@/lib/sequences";
import { FigurePlate } from "./FigurePlate";

const line = ink("receptor", "metabolic");
const paper = ink("inset", "metabolic");
const text = ink("ink", "metabolic");

export function EloralintideMap({ n }: { n: string }) {
  const sequence = sequenceFor("eloralintide")!;
  const residues = sequence.residues!;
  const modifications = sequence.marks.filter(mark => mark.kind === "modification" && typeof mark.at === "number");
  return (
    <FigurePlate n={n} id="eloralintide-map" pair="metabolic"
      className="mt-5" label="Eloralintide · sequence map" reference="37 residues"
      caption="A bridge at 2–7 and a lipid at 26."
      credit={<>USAN statement (31 January 2024) · <a href="https://pubchem.ncbi.nlm.nih.gov/compound/175663130">PubChem CID 175663130</a></>}
      requiredTerms={["Cys2", "Cys7", "Lys26", "Tyr37"]}
      textVersion={<>
        <p>The rows follow the sequence from residue 1 to 37, alternating direction. The turns keep the
          chain on the page and carry no information about its shape in solution.</p>
        <p className="break-all">{residues}</p>
        <p>A methylene thioacetal (S–CH₂–S) links Cys2 and Cys7. Two γ-glutamates connect Lys26 to a C20
          fatty diacid. The chain ends in Tyr37 amide.</p>
        {modifications.map(mark => <p key={mark.label}>{mark.label} · {mark.detail}</p>)}
      </>}
    >
      <div className="mx-auto max-w-lg">
        <svg className="block w-full" role="img" aria-label="Eloralintide from residue 1 to 37, with the bridge, lipid attachment and terminal amide marked"
          viewBox="0 0 408 286" textAnchor="middle" fill={text} fontFamily="var(--font-identifier)" fontSize="17">
          <g fill="none" stroke={line} strokeWidth="2.5">
            <path d="M33 57H375Q404 57 404 88T375 119H33Q4 119 4 150T33 181H375Q404 181 404 212T375 243H147" />
            <path d="M71 57V19H115M217 19H261V57M147 243H96" />
          </g>
          <text x="166" y="25">S–CH₂–S</text>
          <text x="60" y="249">NH₂</text>
          {Array.from(residues, (residue, index) => {
            const row = Math.floor(index / 10);
            const col = row % 2 ? 9 - index % 10 : index % 10;
            const position = index + 1;
            const feature = [2, 7, 26, 37].includes(position);
            return (
              <g key={position} transform={`translate(${33 + 38 * col} ${57 + 62 * row})`}>
                <circle r="15" stroke={line} strokeWidth="2" fill={paper} />
                {feature && <circle r="13" fill={ink("ligand", "metabolic")} fillOpacity=".25"
                  stroke={ink("ligand", "metabolic")} strokeWidth="3" />}
                <text y="6" fontWeight="600">{residue}</text>
                <text y="32" fontSize="15">{position}</text>
              </g>
            );
          })}
        </svg>
        <p className="mt-2 text-sm leading-6"><strong>X</strong> marks {modifications.map(mark => mark.label).join(", ")}.</p>
        <p className="mt-1 text-sm leading-6"><strong>Lys26</strong> carries a C20 fatty diacid through two γ-glutamates.
          The chain ends in <strong>Tyr37 amide</strong>.</p>
      </div>
    </FigurePlate>
  );
}
