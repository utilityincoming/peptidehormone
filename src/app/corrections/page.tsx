import { JsonLd } from "@/components/JsonLd";
import { standalonePageLd } from "@/lib/jsonld";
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
    path: "/insights/the-half-that-did-nothing", title: "Two counts in the AOD-9604 trial",
    change: "The essay left the counts unresolved. OPTIONS enrolled 536 adults and randomized 502. The primary weight comparison was at 12 weeks, with a secondary one at 24 weeks.",
    source: "FDA review of the sponsor filing, pages 21–22", url: "https://www.fda.gov/media/183584/download",
  },
  {
    path: "/hormones/humanin", title: "Humanin half-life",
    change: "The monograph assigned a half-life of minutes to native humanin. The pharmacokinetic paper followed modified peptides in rodents. We removed the estimate.",
    source: "Chin and colleagues, Endocrinology, 2013", url: "https://pubmed.ncbi.nlm.nih.gov/23836030/",
  },
  {
    path: "/insights/the-peptide-exercise-writes", title: "The exercise experiment",
    change: "The earlier diagram presented a pathway in cells as a sequence established in exercising people. The revised figure describes the cell experiment. The cycling study measured changes in endogenous MOTS-c.",
    source: "Reynolds and colleagues, Figure 1, 2021", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7817689/",
  },
  {
    path: "/hormones/cjc-1295", title: "CJC-1295 and the extra lysine",
    change: "The sequence and chemical identifiers described a 29-residue analog beside a half-life for the 30-residue DAC form. The sequence, PubChem record and CAS number now identify the albumin-binding molecule.",
    source: "FDA comparison of CJC-1295 forms, December 2024", url: "https://www.fda.gov/media/183819/download",
  },
  {
    path: "/insights/the-clock-under-the-list", title: "Which two peptides were tested together",
    change: "The essay extended a rat experiment to CJC-1295 and ipamorelin. Bowers and colleagues tested a different releasing peptide with GHRH. The revised essay also removes a duration assigned to the no-DAC form without a matching human measurement.",
    source: "Bowers and colleagues, Endocrinology, 1991", url: "https://pubmed.ncbi.nlm.nih.gov/2004615/",
  },
  {
    path: "/insights/the-active-site-sold-as-the-whole", title: "The mouse wound experiment",
    change: "The figure credited TB-500 with a result from aged mice. The mice received unacetylated LKKTETQ. The figure now separates that molecule from Ac-LKKTETQ and its shorter breakdown product.",
    source: "FDA review of fragment pharmacology, July 2026", url: "https://www.fda.gov/media/193349/download",
  },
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
    <JsonLd data={standalonePageLd("/corrections", "Corrections")} />
    <SiteHeader />
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <Container className="max-w-3xl py-16">
        <h1 className="page-title">Corrections</h1>
        <p className="page-summary">Each entry links to the corrected page and the record behind the change.</p>
        <h2 className="mt-10 font-display text-xl font-semibold"><time dateTime="2026-12-15">December 15, 2026</time></h2>
        <section className="space-y-3 border-b border-ink/10 py-6">
          <h3 className="font-display text-2xl font-semibold">
            <Link className={LINK} href="/hormones/insulin">Which registry records count as trials</Link>
          </h3>
          <p className="leading-7">
            We counted every study type as an interventional trial. Of 6,374 insulin matches on December 15,
            5,407 were interventional trials, 962 were observational studies and five were expanded-access records.
            Monographs now separate the three counts. The pipeline counts interventional trials only.
          </p>
          <a href="https://clinicaltrials.gov/search?intr=EXPANSION%5BNone%5DInsulin" className={LINK}>
            ClinicalTrials.gov insulin search across all study types
          </a>
        </section>
        <section className="space-y-3 border-b border-ink/10 py-6">
          <h3 className="font-display text-2xl font-semibold">
            <Link className={LINK} href="/hormones/cck">Cholecystokinin and the CCK-8 assay</Link>
          </h3>
          <p className="leading-7">
            Our PubMed search counted papers that used CCK-8 to measure cell viability. Requiring context
            for the initials reduced the December 15 count from 48,315 to 16,181. Some relevant papers
            that use only the abbreviation will also fall outside this search.
          </p>
          <a href="https://pubmed.ncbi.nlm.nih.gov/43190423/" className={LINK}>
            An excluded record that used Cell Counting Kit-8
          </a>
        </section>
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
