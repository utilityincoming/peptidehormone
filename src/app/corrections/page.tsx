import Link from "next/link";
import { Container, SiteFooter, SiteHeader } from "@/components/site";
import { LINK } from "@/components/insight";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata({
  path: "/corrections",
  title: "Corrections",
  description: "Dated changes to Peptide Hormone, with the affected pages, the corrected claims and the records behind each change.",
});

const changes = [
  {
    path: "/pipeline", title: "Cibinetide trial results",
    change: "The pipeline showed no registered readout for cibinetide. The phase 2 sarcoidosis trial has posted results. The pipeline now separates posted results from estimated primary completion and missing registry coverage.",
    source: "ClinicalTrials.gov results for NCT02039687",
    url: "https://clinicaltrials.gov/study/NCT02039687?tab=results",
  },
  {
    path: "/what-is-a-peptide-hormone", title: "Growth hormone and chain length",
    change: "The primer suggested an upper limit near 50 residues while including growth hormone. The main human form has 191 residues. The primer now distinguishes longer protein hormones.",
    source: "UniProt sequence record P01241, residues 27–217", url: "https://www.uniprot.org/uniprotkb/P01241/entry#sequence",
  },
  {
    path: "/glossary#preprohormone", title: "Preprohormone and prohormone",
    change: "The glossary listed the two terms as synonyms. They now have separate entries. Removing the 24-residue signal peptide from human preproinsulin leaves proinsulin.",
    source: "UniProt precursor record P01308", url: "https://www.uniprot.org/uniprotkb/P01308/entry#sequence",
  },
  {
    path: "/insights/keep-one-clause", title: "Where the GHRH chain ends",
    change: "The essay grouped tesamorelin with sermorelin as a 29-residue fragment. Sermorelin ends at residue 29. Tesamorelin retains all 44 residues and carries a hexenoyl group at the first.",
    source: "Egrifta WR prescribing information, section 11", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022505s020lbl.pdf",
  },
  {
    path: "/insights/two-ways-to-ask-for-growth", title: "Growth hormone pulses after CJC-1295",
    change: "The essay attributed preserved pulses to a short-acting fragment. Ionescu and Frohman tested long-acting, albumin-binding CJC-1295. One week later, trough levels rose while pulse frequency and magnitude remained unchanged.",
    source: "Ionescu and Frohman, overnight blood sampling, 2006", url: "https://pubmed.ncbi.nlm.nih.gov/17018654/",
  },
];

export default function Corrections() {
  return <>
    <SiteHeader />
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <Container className="max-w-3xl py-16">
        <h1 className="page-title">Corrections</h1>
        <p className="page-summary">Each entry links to the corrected page and the record behind the change.</p>
        <h2 className="mt-10 font-display text-xl font-semibold"><time dateTime="2026-12-13">December 13, 2026</time></h2>
        {changes.map(item => <section key={item.path} className="space-y-3 border-b border-ink/10 py-6">
          <h3 className="font-display text-2xl font-semibold"><Link className={LINK} href={item.path}>{item.title}</Link></h3>
          <p className="leading-7">{item.change}</p>
          <a href={item.url} className={LINK}>{item.source}</a>
        </section>)}
        <p className="mt-8"><Link href="/methodology" className={LINK}>Methodology and contact information →</Link></p>
      </Container>
    </main>
    <SiteFooter />
  </>;
}
