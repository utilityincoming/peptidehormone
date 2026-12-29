import { SEQUENCES, sequenceDifferences, sequenceFor, type PeptideSequence } from "./sequences";

export const atlasUrl = "/tools/compare?view=sequences";

export function atlasSelection(slug: string, partner?: string) {
  const primary = sequenceFor(slug);
  if (!primary) return null;
  const choices = SEQUENCES.filter(s => s !== primary && sequenceDifferences(primary, s));
  const secondary = choices.find(s => s.slug === partner);
  return { primary, choices, secondary, alignment: secondary && sequenceDifferences(primary, secondary) };
}

// Link only identifiers present in the sequence citation. Preserve the original
// description since an accession may identify a precursor or parent molecule.
export function sequenceLinks(seq: PeptideSequence) {
  if (seq.sourceUrl) return [{ label: "Source record", href: seq.sourceUrl }];
  const links: { label: string; href: string }[] = [];
  for (const match of seq.source.matchAll(/\b(?:UniProt ([A-Z][A-Z0-9]{5,9})|PubChem CID (\d+)|ChEBI:(\d+)|DrugBank (DB\d+))\b/g)) {
    const [label, accession, cid, chebi, drugbank] = match;
    const href = accession ? `https://www.uniprot.org/uniprotkb/${accession}/entry`
      : cid ? `https://pubchem.ncbi.nlm.nih.gov/compound/${cid}`
      : chebi ? `https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:${chebi}`
      : `https://go.drugbank.com/drugs/${drugbank}`;
    links.push({ label, href });
  }
  return links;
}
