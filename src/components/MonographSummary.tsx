import Link from "next/link";
import type { Hormone } from "@/lib/hormones";
import { regulatoryFor, regulatoryMeta } from "@/lib/regulatory";
import { sequenceFor } from "@/lib/sequences";
import { compoundTierClasses, regulatoryClasses } from "./evidence";
import styles from "./monograph.module.css";

// Heimann et al., PNAS 2007. https://pubmed.ncbi.nlm.nih.gov/18077343/
const HEMOPRESSIN_NOTE =
  "Another nonapeptide: hemopressin (PVNFKFLSH), a hemoglobin fragment, acts as an inverse agonist at the CB1 cannabinoid receptor in rodent and cell studies (Heimann et al., PNAS 2007).";

export function MolecularFacts({ hormone: h }: { hormone: Hormone }) {
  const seq = sequenceFor(h.slug);
  const count = seq?.residues?.length ?? seq?.chains?.reduce((sum, chain) => sum + chain.residues.length, 0);
  return (
    <dl className={styles.facts} aria-label="Molecular properties">
      <div>
        <dt>Sequence</dt>
        <dd title={h.slug === "oxytocin" ? HEMOPRESSIN_NOTE : undefined}>
          {count ? `${count} residues` : "Unknown"}
          {h.slug === "oxytocin" && seq?.residues && <a href="#mechanism">{seq.residues}</a>}
        </dd>
      </div>
      <div><dt>Molecular mass</dt><dd>{h.mw ? `≈ ${h.mw.toLocaleString("en-US")} Da` : "Unknown"}</dd></div>
      {h.halfLife && <div><dt>Half-life</dt><dd>{h.halfLife}</dd></div>}
      {!/^No established receptor/i.test(h.receptor) && <div><dt>Receptor or target</dt><dd>{h.receptor || "Unknown"}</dd></div>}
    </dl>
  );
}

/** The catalog grade describes a compound. Keep it separate from individual
 * outcomes, and scope the regulatory link to the actual product record. */
export function EvidenceSummary({ hormone: h }: { hormone: Hormone }) {
  const regulatory = regulatoryFor(h.slug);
  const meta = regulatory && regulatoryMeta(regulatory.status);
  const indication = h.slug === "oxytocin" && regulatory?.status === "approved";
  return (
    <div className={styles.summary}>
      {h.evidence && (
        <div>
          <Link href="/methodology" className={`${styles.grade} ${compoundTierClasses(h.evidence)}`}>
            Compound evidence · {h.evidence}
          </Link>
          <Link href="/methodology" className={styles.explain}>How we grade evidence</Link>
        </div>
      )}
      {meta && (
        <p>
          <a href="#regulatory" className={`${styles.status} ${regulatoryClasses(meta.hue)}`}>
            {indication ? "FDA-approved uses" : `US status · ${h.slug === "bpc-157" ? "Not compounding-eligible" : meta.label}`}
          </a>
          {indication && <> {h.availability}</>}
        </p>
      )}
      {indication && <p><a href="#evidence" className={styles.investigation}>Investigational use</a>{" "}{h.lead}</p>}
    </div>
  );
}
