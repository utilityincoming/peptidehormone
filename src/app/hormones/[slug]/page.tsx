import { ThymosinExplorer } from "@/components/insights/ThymosinExplorer";
import { referenceDates } from "@/lib/reference-dates";
import { CorrectionLink } from "@/components/CorrectionLink";
import { MolecularWeight } from "@/components/Inline";
import { figureRegistry } from "@/lib/figure-registry";
import { EditorCredit } from "@/components/EditorCredit";
import { AskResearch } from "@/components/AskResearch";
import { EvidenceUpdates } from "@/components/EvidenceUpdates";
import { IncretinStructure } from "@/components/figure/IncretinStructure";
import { AxisStructure, hasAxisStructure } from "@/components/figure/AxisStructure";
import { AnalogStructures } from "@/components/figure/AnalogStructures";
import { PeptideComparison } from "@/components/figure/PeptideComparison";
import { hasPeptideStates, PeptideStates } from "@/components/figure/PeptideStates";
import { hasMolecularDiagram, MolecularDiagram } from "@/components/figure/MolecularDiagram";
import { hasEvidenceTimeline, EvidenceTimeline } from "@/components/figure/EvidenceTimeline";
import { hasRelatedProfile } from "@/lib/peptide-comparisons";
import { AxisPathway, hasAxisPathway } from "@/components/figure/AxisPathway";
import { AnalogMap } from "@/components/figure/AnalogMap";
import { EndocrineStructure, hasEndocrineStructure } from "@/components/figure/EndocrineStructure";
import { CagrilintideStructure } from "@/components/figure/CagrilintideStructure";
import { EloralintideMap } from "@/components/figure/EloralintideMap";
import { MetabolicStructure } from "@/components/figure/MetabolicStructure";
import { SingleReceptorStructure } from "@/components/figure/SingleReceptorStructure";
import { OxytocinStructure } from "@/components/figure/OxytocinStructure";
import { ClaimHeading, EvidenceSummary, MolecularFacts } from "@/components/MonographSummary";
import styles from "@/components/monograph.module.css";
import { HalfLifeOverlay } from "@/components/tools/HalfLifeOverlay";
import { pageMetadata } from "@/lib/meta";
import { ProfileReceptorActions } from "@/components/ProfileReceptorActions";
import { RetatrutidePropagation, RetatrutideRelay } from "@/components/figure/RetatrutidePropagation";
import { FigurePlate } from "@/components/figure/FigurePlate";
import { findDescription } from "@/components/figure/describe";
import { inkPairForFamily } from "@/lib/figure-palette";
import { ThymosinClinicalEvidence, ThymosinPharmacistQuestions, ThymosinVialGuide } from "@/components/ThymosinClinicalEvidence";
import { BpcHumanEvidence } from "@/components/BpcHumanEvidence";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HORMONES, getHormone, hormonesByFamily, halfLifeForLink, hormoneFaq } from "@/lib/hormones";
import { hormoneMetaTitle, hormoneMetaDescription, aliasesFor } from "@/lib/aliases";
import { compareHref, comparePairPath, uniqueComparePairs } from "@/lib/compare";
import { readingNotes, referencesFor } from "@/lib/references";
import { getFamily } from "@/lib/families";
import { insightsForHormone } from "@/lib/insights";
import { FamilyGlyph } from "@/components/FamilyGlyph";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { hormoneLd } from "@/lib/jsonld";
import { externalRefs } from "@/lib/identifiers";
import { regulatoryClasses, TierBadge, EvidenceFloor } from "@/components/evidence";
import ResearchOutlook from "@/components/ResearchOutlook";
import { regulatoryFor, regulatoryMeta, formatAsOf } from "@/lib/regulatory";
import { hormoneFigure } from "@/components/hormone-figures";
import { monographClaims, monographFloor } from "@/lib/hormone-evidence";
import LiveEvidenceBlock from "@/components/LiveEvidence";
import { QuarterlyTrial } from "@/components/QuarterlyTrials";
import { SignalPlate } from "@/components/SignalPlate";
import { OxytocinPropagation, OxytocinRelay } from "@/components/figure/OxytocinPropagation";
import { RelatedMolecules } from "@/components/RelatedMolecules";
import { SupplierBlock } from "@/components/SupplierBlock";
import { supplierNote } from "@/lib/supplier-notes";
import { ResearchSources } from "@/components/ResearchSources";
import { GlossaryTip } from "@/components/GlossaryTip";
import { relatedMolecules, neighborReasons } from "@/lib/related";
import { ShareCardCopy } from "@/components/ShareCardCopy";
import { shareCardFactsFor } from "@/lib/share-card-facts";
import { shareCard } from "@/lib/share-card";

const essayLinkLabels: Readonly<Record<string, string>> = {
  "a-switch-not-a-supply": "How GHK-Cu affects skin remodeling in experimental studies",
  "two-ways-to-ask-for-growth": "How GHRH and ghrelin stimulate growth hormone release",
  "when-the-drug-works-too-well": "Stopping Ozempic and the return of appetite",
  "the-clock-you-cant-audit": "Epitalon and the evidence for longevity",
};


export function generateStaticParams() {
  return HORMONES.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const h = getHormone(slug);
  if (!h) return { title: "Not found" };
  const title = hormoneMetaTitle(h);
  const description = hormoneMetaDescription(h);
  const canonical = `/hormones/${h.slug}`;
  return pageMetadata({ path: canonical, title, description, image: `${canonical}/opengraph-image`, article: true });
}

const productNames = new Map([
  ["pt-141", "Bremelanotide (Vyleesi)"], ["fsh", "Follitropin alfa"], ["hcg", "Choriogonadotropin alfa"],
  ["trh", "Protirelin (Thyrel TRH)"], ["gnrh", "Gonadorelin (Factrel)"],
  ["lh", "Lutropin alfa (Luveris)"], ["bnp", "Nesiritide (Natrecor)"],
  ["pth", "Teriparatide"], ["calcitonin", "Salmon calcitonin"],
  ["cck", "Sincalide"], ["secretin", "Synthetic human secretin"],
  ["leptin", "Metreleptin (Myalept)"], ["growth-hormone", "Somatropin"], ["igf-1", "Mecasermin"],
  ["acth", "Repository corticotropin"],
]);

const illustratedSynopses = new Map([
  ["maridebart-cafraglutide", "MariTide joins two GLP-1 analogs to an antibody. The peptides activate the GLP-1 receptor and the antibody blocks the GIP receptor."],
  ["adiponectin", "Fat cells release adiponectin in clusters. Three chains form the smallest cluster, a trimer. Larger assemblies circulate alongside it."],
  ["mots-c", "MOTS-c comes from a short stretch of mitochondrial DNA. Researchers study how muscle responds to exercise and how cells use fuel."],
  ["humanin", "Humanin is a mitochondrial peptide first studied for its effects on neuronal survival. Changing even one residue creates a different experimental molecule."],
  ["ss-31", "Elamipretide binds cardiolipin, a lipid in the inner membrane of mitochondria. This membrane folds into ridges that support energy production."],
  ["ghk-cu", "The three amino acids in GHK are glycine, histidine and lysine. The peptide can hold a copper ion through three nitrogen atoms."],
  ["glutathione", "Glutathione helps cells manage oxidation. Its central cysteine can form a sulfur bond with another molecule of glutathione."],
  ["epitalon", "Epitalon is a synthetic four-residue peptide. Researchers have studied how it affects telomeres, the protective ends of chromosomes."],
  ["thymosin-alpha-1", "Thymosin α1 is a 28-residue peptide involved in immune signaling. Its synthetic form is called thymalfasin."],
  ["kpv", "KPV takes its name from the final three amino acids of α-MSH. Researchers studied how a transporter moves the fragment into intestinal cells."],
  ["mgf", "The term MGF can mean a form of the IGF-1 precursor or a short peptide from its end. The distinction changes how scientists interpret receptor experiments."],
  ["ara-290", "Cibinetide mimics a surface of erythropoietin. Researchers designed the peptide to study tissue protection separately from red blood cell production."],
  ["semax", "Semax joins four amino acids from the pituitary hormone ACTH to a three-residue tail. Researchers have studied its effects in rat brain tissue."],
  ["selank", "Selank extends a naturally occurring peptide called tuftsin. Its final three amino acids also appear at the end of Semax."],
  ["dsip", "DSIP takes its name from early experiments on slow waves in the sleeping brain. Its role in human sleep remains uncertain."],
  ["tesamorelin", "Tesamorelin preserves all 44 amino acids of growth hormone-releasing hormone (GHRH). A change at one end helps protect it from breakdown."],
  ["sermorelin", "The first 29 amino acids of GHRH are enough to trigger growth hormone release from the pituitary. Sermorelin reproduces that segment."],
  ["cjc-1295", "CJC-1295 with DAC binds to albumin in the blood. That attachment prolongs its effect on growth hormone release."],
  ["ipamorelin", "Ipamorelin is a five-residue peptide that stimulates growth hormone release through the same receptor as ghrelin."],
  ["igf-1-lr3", "A 13-residue extension and one substitution change how tightly this research analog binds to proteins that carry IGF-1."],
  ["aod-9604", "AOD-9604 combines a tyrosine with the last 15 amino acids of human growth hormone. Researchers tested the fragment for effects on fat metabolism."],
  ["leuprolide", "Leuprolide activates the GnRH receptor. The pituitary releases more hormones at first, then releases less as stimulation continues."],
  ["goserelin", "An implant releases goserelin over weeks. Sustained activation of the GnRH receptor gradually reduces sex hormone production."],
  ["cetrorelix", "Cetrorelix blocks the GnRH receptor in the pituitary. Luteinizing hormone (LH) falls without the initial surge that GnRH agonists can cause."],
  ["thymosin-beta-4", "Thymosin β4 binds individual actin molecules. It helps control how much actin is available to build the filaments that give cells shape."],
  ["tb-500", "Researchers identified the seven-residue fragment Ac-LKKTETQ in a sample sold as TB-500. Its sequence comes from the middle of thymosin β4."],
  ["bpc-157", "BPC-157 is a synthetic peptide of 15 amino acids studied in models of tissue injury. Its receptor remains unknown."],
  ["pt-141", "A cyclic drug derived from α-MSH. It activates several melanocortin receptors, including MC4R."],
  ["lanreotide", "A long-acting somatostatin analog that reduces the release of growth hormone and several gut hormones."],
  ["pasireotide", "A somatostatin analog that binds four receptor subtypes. In the pituitary, it can reduce the release of ACTH and growth hormone."],
  ["trh", "A three-residue hormone that carries a signal from the hypothalamus to the pituitary, where it stimulates the release of TSH and prolactin."],
  ["kisspeptin", "A family of peptides that stimulate neurons to release GnRH, helping regulate puberty and fertility."],
  ["gnrh", "A hormone released in pulses by the hypothalamus. It signals the pituitary to release LH and FSH."],
  ["fsh", "A pituitary hormone that supports ovarian follicle growth and sperm production."],
  ["lh", "A pituitary hormone that triggers ovulation in the ovary and stimulates testosterone production in the testes."],
  ["hcg", "A placental hormone that helps sustain progesterone production in early pregnancy by activating the LH receptor."],
  ["anp", "A hormone released when the heart’s upper chambers stretch. It helps the kidneys excrete sodium and water."],
  ["bnp", "A hormone released by heart muscle in response to strain. It helps blood vessels relax and the kidneys excrete sodium."],
  ["cnp", "A short-range signal that acts on growth plate cartilage and helps bones lengthen."],
  ["pth", "A hormone released by the parathyroid glands when blood calcium falls. It helps restore calcium levels through its effects on bone and the kidneys."],
  ["pthrp", "A protein that helps shape growing cartilage. Its first few amino acids resemble those of parathyroid hormone, and both activate the same receptor."],
  ["calcitonin", "A hormone from thyroid C cells that slows the breakdown of bone by osteoclasts."],
  ["cck", "A gut hormone that makes the gallbladder contract and stimulates the pancreas to release digestive enzymes."],
  ["secretin", "A hormone released when acid enters the small intestine. It signals the pancreas to release bicarbonate, which helps neutralize the acid."],
  ["motilin", "A gut hormone that helps coordinate waves of stomach and small intestinal contractions between meals."],
  ["apelin", "A peptide signal that acts on the heart and blood vessels through the apelin receptor, also called APJ."],
  ["elabela", "A second peptide that binds the apelin receptor. Studies in zebrafish linked Elabela to early heart development."],
  ["growth-hormone", "A pituitary hormone that regulates growth and the use of fat and glucose for energy."],
  ["igf-1", "A growth signal that carries many of the effects of growth hormone to tissues throughout the body."],
  ["igf-2", "A growth factor that helps regulate development before birth."],
  ["ghrh", "A signal from the hypothalamus that prompts the pituitary to make and release growth hormone."],
  ["myostatin", "A protein that limits skeletal muscle growth."],
  ["follistatin", "A binding protein that limits how much activin and myostatin can reach their receptors."],
  ["activin-a", "A signaling protein made of two identical chains that helps regulate reproduction and muscle growth."],
  ["crh", "A hypothalamic hormone that starts the pituitary response to stress."],
  ["acth", "A pituitary hormone that stimulates the adrenal cortex to produce cortisol."],
  ["alpha-msh", "A peptide that acts on melanocortin receptors involved in pigmentation and appetite."],
  ["ghrelin", "A hormone from the stomach that stimulates hunger and growth hormone release."],
  ["pyy", "An intestinal hormone that helps signal fullness after a meal."],
  ["leptin", "Fat cells release leptin to signal how much energy the body has stored."],
  ["somatostatin", "A hormone that slows the release of growth hormone, insulin and glucagon."],
  ["vasopressin", "A hormone that helps the kidneys conserve water and can narrow blood vessels."],
  ["amylin", "A pancreatic hormone that slows gastric emptying and helps signal fullness after a meal."],
  ["amycretin", "One peptide that activates both GLP-1 and amylin receptors."],
  ["brenipatide", "A long-acting peptide that activates the GIP and GLP-1 receptors."],
  ["survodutide", "A dual glucagon and GLP-1 receptor agonist under study for obesity and liver disease."],
  ["liraglutide", "A GLP‑1 receptor agonist with a C16 fatty acid attached at Lys26."],
  ["gip", "An intestinal hormone that helps pancreatic beta cells release insulin as blood glucose rises."],
  ["semaglutide", "A long-acting peptide that activates the GLP‑1 receptor."],
  ["tirzepatide", "A single peptide that activates both the GLP‑1 and GIP receptors."],
  ["retatrutide", "An investigational peptide that activates the GLP‑1, GIP and glucagon receptors."],
]);

export default async function HormonePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const h = getHormone(slug);
  if (!h) notFound();

  const family = getFamily(h.family);
  const accent = family?.accent ?? "text-accent";
  const related = hormonesByFamily(h.family).filter((x) => x.slug !== h.slug);
  const parent = h.parent ? getHormone(h.parent) : undefined;
  const typeLabel = h.type === "analog" ? "Analog" : h.type === "research" ? "Research peptide" : "Endogenous";
  const comparison = h.slug === "retatrutide" || h.slug === "tirzepatide" ? h.slug : null;
  const map = h.slug === "pramlintide" || h.slug === "amycretin" || h.slug === "brenipatide" || h.slug === "survodutide" ? h.slug : null;
  const metabolic = h.slug === "amylin" || h.slug === "eloralintide" || h.slug === "insulin" || h.slug === "liraglutide" ? h.slug : null;
  const single = h.slug === "exenatide" || h.slug === "gip" || h.slug === "glucagon" || h.slug === "glp-1" || h.slug === "semaglutide" ? h.slug : null;
  const endocrine = hasEndocrineStructure(h.slug) ? h.slug : null;
  const axis = hasAxisStructure(h.slug) ? h.slug : null;
  const analog = hasRelatedProfile(h.slug) ? h.slug : null;
  const state = hasPeptideStates(h.slug) ? h.slug : null;
  const diagram = !state && hasMolecularDiagram(h.slug) ? h.slug : null;
  const illustrated = state !== null || diagram !== null || analog !== null || axis !== null || endocrine !== null || h.slug === "oxytocin" || h.slug === "cagrilintide" || map !== null || metabolic !== null || single !== null || comparison !== null;
  const synopsis = illustrated ? illustratedSynopses.get(h.slug) ?? h.summary : h.lead;
  const regulatory = regulatoryFor(h.slug);
  const regulatoryRecords = regulatory?.advisory?.records ?? regulatory?.approvalRecords;
  const pkUpdated = referenceDates("/hormones/" + h.slug).updated;
  const regMeta = regulatory ? regulatoryMeta(regulatory.status) : undefined;
  const statusLabel = h.slug === "bpc-157" ? "Not compounding-eligible" : regMeta?.label;

  // Lineage = the native hormone plus every analog engineered from it. Show a
  // comparison deep-link whenever this molecule sits in such a lineage.
  const lineageRoot = h.parent ?? (HORMONES.some((x) => x.parent === h.slug) ? h.slug : undefined);
  const lineageSlugs = lineageRoot
    ? [lineageRoot, ...HORMONES.filter((x) => x.parent === lineageRoot).map((x) => x.slug)]
    : [];

  const comparisons = uniqueComparePairs().filter((pair) => pair.includes(h.slug));
  const references = referencesFor(h.slug);
  const extRefs = externalRefs(h.slug);
  const faqs = hormoneFaq(h);

  // Long-form insights that treat this molecule directly — surfaced only when
  // one applies, so the cross-link stays a signal rather than boilerplate.
  const deepDives = insightsForHormone(h.slug);

  // Per-claim provenance tiers for the quantitative properties, and the computed
  // page-level floor - the Standard, surfaced where the claims actually sit.
  const claimByField = Object.fromEntries(monographClaims(h).map((c) => [c.field, c]));
  const evidenceFloor = monographFloor(h);

  const figure = hormoneFigure(h.slug);
  // Figures are numbered in the order this page renders them.
  const nextFigure = figureRegistry();
  const pathwayText = figure && (figure.plate?.textVersion ?? findDescription(figure.svg));

  const note = supplierNote(h);
  const bridge = note && <p className="article-prose mt-5">{note.bridge}</p>;
  const neighbors = relatedMolecules(h);

  const identity = [
    { label: "Class", value: h.class },
    { label: "Source", value: h.source },
  ];

  return (
    <>
      <JsonLd data={hormoneLd(h, family)} />
      <SiteHeader />

      <main id="main" tabIndex={-1} className={`${styles.monograph} flex-1 outline-none`}>
        {/* ── Hero ── */}
        <section id="overview" className={styles.overview}>
          <Container>
            <nav aria-label="Breadcrumb" className="crumbs flex flex-wrap items-center gap-2 text-sm text-secondary">
              <Link href="/families" className="hover:text-ink">Families</Link>
              <span aria-hidden>/</span>
              {family ? (
                <Link href={`/families/${family.slug}`} className={`hover:text-ink ${accent}`}>
                  <FamilyGlyph slug={family.slug} className="mr-1 inline-block size-5 align-middle" />{family.name}
                </Link>
              ) : (
                <span>Hormone</span>
              )}
              <span aria-hidden>/</span>
              <span className="text-ink/70">{h.abbr ?? h.name}</span>
            </nav>
            <div className={styles.intro} data-illustrated={illustrated ? h.slug : undefined}>
              <div className={styles.heading}>
                <p className={styles.type}>Molecular monograph · {typeLabel}</p>
                <h1>{h.name}{h.abbr && h.abbr !== h.name && <small>{h.abbr}</small>}</h1>
                <p className={styles.synopsis}>{synopsis}</p>
                <EditorCredit specialty={family?.name ?? h.class} />
              </div>
              {h.slug === "cagrilintide" && <CagrilintideStructure n={nextFigure()} />}
              {state && <PeptideStates slug={state} n={nextFigure()} pair={inkPairForFamily(h.family)} />}
              {diagram && <MolecularDiagram slug={diagram} n={nextFigure()} pair={inkPairForFamily(h.family)} />}
              {axis && <AxisStructure slug={axis} pair={inkPairForFamily(h.family)} n={nextFigure()} />}
              {analog && (analog === "leuprolide" || analog === "thymosin-beta-4"
                ? <AnalogStructures slug={analog} pair={inkPairForFamily(h.family)} n={nextFigure()} />
                : <PeptideComparison slug={analog} pair={inkPairForFamily(h.family)} n={nextFigure()} />)}
              {endocrine && <EndocrineStructure slug={endocrine} pair={inkPairForFamily(h.family)} n={nextFigure()} />}
              {map && <AnalogMap slug={map} n={nextFigure()} />}
              {metabolic && <MetabolicStructure slug={metabolic} n={nextFigure()} />}
              {single && <SingleReceptorStructure slug={single} n={nextFigure()} />}
              {comparison && <IncretinStructure slug={comparison} n={nextFigure()} />}
              <div className={styles.context}>
                <EvidenceSummary hormone={h} />
                {!["tirzepatide", "semaglutide", "exenatide", "liraglutide", "pramlintide"].includes(h.slug) && aliasesFor(h.slug).length > 0 && (
                  <p className="mt-3 text-sm text-secondary">
                    {h.slug === "retatrutide"
                      ? <>“{aliasesFor(h.slug).join(", ")}” is an unofficial nickname.</>
                      : <>Also known as {aliasesFor(h.slug).join(", ")}.</>}
                  </p>
                )}
                {h.slug === "thymosin-alpha-1" && <ThymosinVialGuide />}
                {(parent || lineageSlugs.length > 1) && (
                  <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs">
                    {parent && (
                      <span className="text-secondary">
                        Based on{" "}
                        <Link href={`/hormones/${parent.slug}`} className="tap text-accent underline underline-offset-2">
                          {parent.name}
                        </Link>
                      </span>
                    )}
                    {lineageSlugs.length > 1 && (
                      <Link
                        href={`/tools/compare?ids=${lineageSlugs.join(",")}`}
                        className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-panel/50 px-3 py-1 font-medium text-ink/70 transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        Compare lineage <span aria-hidden>→</span>
                      </Link>
                    )}
                  </div>
                )}
                {h.slug === "thymosin-alpha-1" && (
                  <a className="profile-compare" href="#ta1-evidence">Explore the TA-1 studies</a>
                )}
                {h.slug === "eloralintide" ? (
                  <nav aria-label="Eloralintide evidence and comparison" className="flex flex-col items-start gap-2">
                    <a className="profile-compare" href="#eloralintide-evidence-watch">Read the phase 2 evidence</a>
                    <Link className="py-2 text-sm font-semibold underline underline-offset-4" href={compareHref("amylin", h.slug)}>
                      Compare with amylin
                    </Link>
                  </nav>
                ) : null}
              </div>
              {h.slug === "oxytocin" && <OxytocinStructure n={nextFigure()} />}
              {!illustrated && <MolecularFacts hormone={h} />}
            </div>
          </Container>
          {illustrated && <div className={styles.band}><Container><MolecularFacts hormone={h} /></Container></div>}
        </section>

        <nav className={styles.navigation} aria-label="Profile sections">
          <Container>
            <a href="#overview">Overview</a>
            <a href="#receptor-actions">Receptor actions</a>
            <a href="#mechanism">Sequence and mechanism</a>
            {(h.mw || h.halfLife || h.pkNote) && <a href="#pharmacokinetics">Properties and half-life</a>}
            <a href="#evidence">Evidence</a>
            {regMeta && <a href="#regulatory">US status</a>}
            {references.length > 0 && <a href="#literature">Literature</a>}
          </Container>
        </nav>

        <Container className={styles.body}>
          {/* ── Main column ── */}
          <div className="profile-reading min-w-0">
            <fieldset aria-label="Reading width" className="reading-width hidden sm:block">
              <legend className="reading-width-label">Reading width</legend>
              <div className="mt-1 flex gap-4 text-sm">
                <label><input type="radio" name="reading-width" value="standard" defaultChecked /> Standard</label>
                <label><input type="radio" name="reading-width" value="wide" /> Wide</label>
              </div>
            </fieldset>
            <CorrectionLink path={"/hormones/" + h.slug} />
            <ProfileReceptorActions hormone={h} />
            <section className="profile-section">
              <h2 id="mechanism" className="scroll-mt-24 font-display text-2xl font-semibold">Sequence and mechanism</h2>
              {h.slug === "eloralintide" && <EloralintideMap n={nextFigure()} />}
              <SignalPlate hormone={h} n={nextFigure()} />
              {h.slug === "oxytocin" && (
                <div className="mt-8">
                  <OxytocinPropagation n={nextFigure()} />
                  <OxytocinRelay n={nextFigure()} />
                </div>
              )}
              {hasAxisPathway(h.slug) && <div className="mt-8"><AxisPathway slug={h.slug} pair={inkPairForFamily(h.family)} n={nextFigure()} /></div>}
              {h.slug === "glutathione" && <div className="mt-8"><MolecularDiagram slug={h.slug} pair={inkPairForFamily(h.family)} n={nextFigure()} /></div>}
              {figure && pathwayText && (
                <div className="mt-8">
                  <FigurePlate n={nextFigure()} id="pathway-schematic" label={h.name} reference="Pathway schematic"
                    pair={figure.plate?.pair ?? inkPairForFamily(h.family)}
                    caption={figure.caption}
                    credit={figure.plate?.credit ?? <>Drawn for this monograph from the receptor pharmacology it cites. Arms show which receptors are engaged, not relative potency.</>}
                    textVersion={typeof pathwayText === "string" ? <p>{pathwayText}</p> : pathwayText}
                    legend={[{ label: "Ligand", role: "ligand" }, { label: "Receptor", role: "receptor" }]}>
                    {figure.compact && <div className="compact-pathway">{figure.compact}</div>}
                    <div className={figure.compact ? "wide-pathway" : undefined}>
                      <div className="diagram-window" role="region" aria-label="Mechanism diagram" tabIndex={0}>{figure.svg}</div>
                    </div>
                  </FigurePlate>
                </div>
              )}
              {h.slug === "retatrutide" && (
                <div className="mt-8">
                  <RetatrutidePropagation n={nextFigure()} />
                  <RetatrutideRelay n={nextFigure()} />
                </div>
              )}
            </section>

            {(h.slug === "sermorelin" || h.slug === "tesamorelin") && (
              <p className="article-prose mt-5">
                Both peptides stimulate the pituitary through the GHRH receptor.{" "}
                <Link className="text-accent underline" href={compareHref("sermorelin", "tesamorelin")}>
                  Compare sermorelin and tesamorelin
                </Link>{" "}
                by sequence, clinical use and FDA history.
              </p>
            )}

            {h.thread && (
              <blockquote className="my-8 border-l-2 border-accent/50 pl-5 text-lg leading-8 text-ink/60">
                {h.thread}
              </blockquote>
            )}
            <section className="profile-section">
              <h2 className="font-display text-2xl font-semibold">Identity</h2>
              <dl className="mt-5 overflow-hidden rounded-2xl border border-ink/10">
                {identity.map((row, i) => (
                  <div
                    key={row.label}
                    className={`flex flex-col gap-1 p-5 sm:flex-row sm:gap-6 ${
                      i > 0 ? "border-t border-ink/[0.06]" : ""
                    }`}
                  >
                    <dt className="shrink-0 text-xs font-medium uppercase tracking-wide text-ink/40 sm:w-28 sm:pt-0.5">
                      {row.label}
                    </dt>
                    <dd className="text-sm leading-6 text-ink/75">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-5 text-ink/45">
                Terms:{" "}
                <GlossaryTip slug="prohormone" />
                {" · "}
                <GlossaryTip slug="acylation" />
                {" · "}
                <GlossaryTip slug="evidence-tier">evidence tier</GlossaryTip>
                {" · "}
                <GlossaryTip slug="research-use-only">research-use only</GlossaryTip>
              </p>
            </section>

            {(h.mw || h.halfLife || h.pkNote) && (
              <section id="pharmacokinetics" className="profile-section scroll-mt-24">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <h2 className="font-display text-2xl font-semibold">Key properties</h2>
                  {evidenceFloor && <EvidenceFloor floor={evidenceFloor} />}
                </div>
                {h.halfLife && claimByField.experimental_model && (
                  <p className="figure-note mt-3">{claimByField.experimental_model.scopeNote} The half-life below comes from human data.</p>
                )}
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {h.mw && (
                    <div className="rounded-2xl border border-ink/10 bg-panel/30 p-5">
                      <div className="text-xs font-medium uppercase tracking-wide text-ink/40">
                        Molecular weight
                      </div>
                      <div className="mt-1 font-display text-2xl font-semibold text-ink">
                        <MolecularWeight mass={h.mw} approximate={h.mwApprox} />
                      </div>
                      <Link href={`/tools?compound=${h.slug}#concentration`} className="mt-2 block text-sm text-accent underline underline-offset-4">
                        Calculate molarity with this mass
                      </Link>
                      {h.slug === "pyy" && (
                        <p className="figure-note mt-2">Calculated for the amidated 34-residue form, PYY(3–36),
                          from <a href="https://www.uniprot.org/uniprotkb/P10082/entry">UniProt P10082</a> residues 31–64.</p>
                      )}
                      {claimByField["molecular_weight"] && (
                        <div className="mt-2.5">
                          <TierBadge
                            tier={claimByField["molecular_weight"].tier}
                            scopeNote={claimByField["molecular_weight"].scopeNote}
                          />
                        </div>
                      )}
                    </div>
                  )}
                  {(h.halfLife || h.pkNote) && (
                    <div className="rounded-2xl border border-ink/10 bg-panel/30 p-5">
                      <div className="text-xs font-medium uppercase tracking-wide text-ink/40">
                        Catalog half-life
                      </div>
                      {h.halfLife && <div className="mt-1 font-display text-xl font-semibold text-ink">{h.halfLife}</div>}
                      {pkUpdated && <p className="mt-2 text-sm text-secondary">PK record updated · <time>{pkUpdated}</time></p>}
                      {h.pkNote && <p className="mt-2 text-sm leading-6 text-ink/75">{h.pkNote}</p>}
                      {h.pkSources?.map(({ label, url }) => (
                        <a key={url} className="mt-2 block text-sm text-accent underline underline-offset-4" href={url}>{label}</a>
                      ))}
                      {claimByField["half_life"] && (
                        <div className="mt-2.5">
                          <TierBadge
                            tier={claimByField["half_life"].tier}
                            scopeNote={claimByField["half_life"].scopeNote}
                          />
                        </div>
                      )}
                      <Link href={`/tools/half-life?picks=${h.slug}#pk`} className="mt-2 block text-sm text-accent underline underline-offset-4">
                        Compare half-life evidence
                      </Link>
                      <Link href={`/embed/half-life?a=${h.slug}`} className="mt-2 block text-sm text-accent underline underline-offset-4">
                        Open the half-life comparison
                      </Link>
                      {h.halfLifeMin != null &&
                        (() => {
                          const { value, unit } = halfLifeForLink(h.halfLifeMin);
                          return (
                            <Link
                              href={`/tools?molecule=${h.slug}&t12=${value}&unit=${unit}#half-life`}
                              className="tap mt-3 inline-flex items-center gap-1 text-sm text-accent transition-transform hover:translate-x-0.5"
                            >
                              Model this half-life <span aria-hidden>→</span>
                            </Link>
                          );
                        })()}
                    </div>
                  )}
                </div>
                {h.halfLifeMin ? (
                  <HalfLifeOverlay hormones={[h]} n={nextFigure()} />
                ) : h.slug === "bpc-157" ? null : (
                  <p data-profile-washout-empty className="figure-note mt-3">
                    {claimByField.experimental_model && !h.halfLife
                      ? `${claimByField.experimental_model.scopeNote} Without a reliable human half-life, an elimination curve would give a false impression of precision.`
                      : h.slug === "cjc-1295"
                        ? "The study gives a range for the DAC form. A single curve would hide that spread."
                        : h.slug === "tesamorelin"
                          ? "A single curve would combine two formulations with different elimination times."
                          : "No single half-life was selected for an elimination curve."}
                  </p>
                )}
                <p className="mt-3 text-xs leading-5 text-ink/40">
                  Each figure carries
                  its own provenance tier, and the floor is the weakest of them, as the{" "}
                  <Link
                    href="/methodology"
                    className="text-ink/60 underline decoration-ink/20 underline-offset-2 hover:text-accent"
                  >
                    Methodology
                  </Link>{" "}
                  explains.
                </p>
                {(() => {
                  const facts = shareCardFactsFor(h);
                  return (
                    <ShareCardCopy
                      name={h.name}
                      xCard={shareCard(facts, "x").card}
                      linkedinCard={shareCard(facts, "linkedin").card}
                      altText={shareCard(facts, "x").alt_text}
                    />
                  );
                })()}
              </section>
            )}

            {h.slug === "thymosin-alpha-1" && (
              <>
                <ThymosinClinicalEvidence n={nextFigure()} />
                <ThymosinPharmacistQuestions />
              </>
            )}

            <RelatedMolecules items={neighbors} reasons={neighborReasons[h.slug]} />

            {h.slug === "bpc-157" && <BpcHumanEvidence n={nextFigure()} pair={inkPairForFamily(h.family)} />}
            {h.slug !== "bpc-157" && hasEvidenceTimeline(h.slug) && <div className="mt-12"><EvidenceTimeline slug={h.slug} n={nextFigure()} pair={inkPairForFamily(h.family)} /></div>}

            {(Boolean(h.narrative?.length) || (note && h.slug !== "bpc-157")) && (
              <section className="profile-section">
                {(h.narrative?.length ?? 0) + Number(Boolean(bridge)) >= 2 && (
                  <h2 className="font-display text-2xl font-semibold">In depth</h2>
                )}
                <div className="article-prose mt-5 space-y-5">
                  {h.narrative?.map((para, i) => (
                    <p key={i} className="text-base leading-8 text-secondary">
                      {para}
                    </p>
                  ))}
                  {bridge}
                </div>
              </section>
            )}


            {h.slug === "thymosin-alpha-1" && <ThymosinExplorer n={nextFigure()} />}

            <section className="profile-section">
              <h2 id="evidence" className="scroll-mt-24 font-display text-2xl font-semibold">Evidence and reference notes</h2>
              <p className="mt-3 text-sm text-secondary">Evidence varies by claim and indication. <Link href="/methodology" className="text-accent underline underline-offset-4">How we grade evidence</Link></p>
              <ul className={styles.claims}>
                {h.facts.map((f, i) => (
                  <li key={i} className="flex gap-3">
                    <span>
                      <ClaimHeading slug={h.slug} sources={h.factSources[i]} />
                      {f}
                      {h.factSources[i].map(({ label, url }) => (
                        <a key={url} className="ml-2 text-sm text-accent underline underline-offset-4" href={url}>{label}</a>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <ResearchOutlook slug={h.slug} />

            {regulatory && regMeta && (
              <section id="regulatory" className="profile-section scroll-mt-24">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <h2 className="font-display text-2xl font-semibold">Regulatory status</h2>
                  <span className="text-xs text-ink/40">
                    United States · verified {formatAsOf(regulatory.verified)}
                  </span>
                </div>
                <div className="mt-5 rounded-2xl border border-ink/10 bg-panel/30 p-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-sm border px-3 py-1 text-xs font-medium ${regulatoryClasses(regMeta.hue)}`}
                    >
                      US status · {statusLabel}
                    </span>
                    <span className="text-sm leading-6 text-ink/70">
                      {h.slug === "crh"
                        ? "The FDA approved ovine corticorelin (Acthrel) as a diagnostic. The manufacturer discontinued it."
                        : <>{productNames.get(h.slug) ?? h.abbr ?? h.name} is {regMeta.clause}.</>}
                    </span>
                  </div>
                  <dl className="mt-4 border-t border-ink/[0.06] pt-4">
                    <dt className="text-xs font-medium uppercase tracking-wide text-ink/40">Basis</dt>
                    <dd className="mt-1 text-[15px] leading-7 text-ink/70">{regulatory.basis}
                      {h.slug === "bpc-157" && <> On July 23, 2026, the Pharmacy Compounding Advisory Committee voted 8–6, with one abstention, to recommend adding BPC-157 to the 503A list. The committee advises FDA. Its vote left the list unchanged. <a className="underline" href="https://youtube.com/live/DhDC0DAYdBI">July 23 meeting recording</a></>}
                    </dd>
                    {regulatory.source && (
                      <>
                        <dt className="mt-4 text-xs font-medium uppercase tracking-wide text-ink/40">Source record</dt>
                        <dd className="mt-1 text-[15px] leading-7">
                          <a
                            href={regulatory.source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                          >
                            {regulatory.source.label}
                          </a>
                        </dd>
                      </>
                    )}
                    {regulatoryRecords && (
                      <>
                        <dt className="mt-4 text-xs font-medium uppercase tracking-wide text-ink/40">{regulatory.advisory ? "Compounding advisory records" : "FDA approval history"}</dt>
                        <dd className="mt-1">
                          {regulatory.advisory && <p className="mb-2 text-sm leading-6">{regulatory.advisory.decision}</p>}
                          <ul className="tap-list space-y-1 text-sm">
                            {regulatoryRecords.map(record => (
                              <li key={record.url}>
                                <a href={record.url} className="text-accent underline underline-offset-2">{record.label}</a>
                              </li>
                            ))}
                          </ul>
                        </dd>
                      </>
                    )}
                  </dl>
                </div>
                <p className="mt-3 text-xs leading-5 text-ink/40">
                  The date above marks our last check of the US record. FDA approval
                  applies to a specific product and indication. Trial registration and
                  bulk substance nominations follow separate processes.
                </p>
              </section>
            )}

            {faqs.length > 0 && (
              <section className="profile-section">
                <h2 className="font-display text-2xl font-semibold">Common questions</h2>
                <dl className="mt-5 space-y-3">
                  {faqs.map((f) => (
                    <div key={f.q} className="rounded-2xl border border-ink/10 bg-panel/30 p-5">
                      <dt className="font-display text-base font-semibold text-ink">{f.q}</dt>
                      <dd className="mt-2 text-[15px] leading-7 text-ink/70">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {h.slug === "eloralintide" && (
              <section className="rounded-lg border border-ink/10 bg-panel/40 p-5" aria-labelledby="eloralintide-evidence-watch">
                <h2 id="eloralintide-evidence-watch" tabIndex={-1} className="scroll-mt-24 font-display text-xl font-semibold">Eloralintide phase 2 evidence</h2>
                <p className="mt-2 text-sm text-secondary">
                  Evidence update · <time dateTime="2026-12-01">December 1, 2026</time>
                </p>
                <p className="mt-4 text-sm leading-6 text-secondary">
                  <strong className="text-ink">What we know.</strong> In a 48-week randomized phase 2 trial
                  with 263 adults with obesity or overweight without type 2 diabetes, eloralintide
                  reduced body weight more than placebo. The study also reported gastrointestinal
                  adverse events. <a href="https://pubmed.ncbi.nlm.nih.gov/41207310/" className="text-accent underline">Read the peer-reviewed trial</a>.
                </p>
                <p className="mt-3 text-sm leading-6 text-secondary">
                  <strong className="text-ink">What to watch.</strong> Can a larger, longer trial confirm
                  the effect and show how many participants stay on treatment? Look for discontinuation
                  rates and how the analysis handles outcomes after people stop treatment.
                </p>
                <Link href="/insights/the-note-without-the-incretin" className="mt-3 inline-block text-sm text-accent underline">
                  Read the eloralintide evidence story
                </Link>
              </section>
            )}
            <AskResearch source="profile" topic={h.name} question={`Which effects of ${h.name} have been shown in humans, and which come only from receptor or animal studies? Cite the primary studies.`} />
            <LiveEvidenceBlock slug={h.slug} label={h.abbr ?? h.name} />
            <QuarterlyTrial slug={h.slug} />

            {references.length > 0 && (
              <section className="profile-section">
                <h2 id="literature" className="font-display text-2xl font-semibold">Selected literature</h2>
                <p className="mt-3 text-sm leading-6 text-ink/55">
                  {readingNotes[h.slug] ?? "Selected publications indexed in PubMed. Open a record to check the source and its citations."}
                </p>
                <ol className="mt-5 space-y-3">
                  {references.map((r, i) => (
                    <li key={r.pmid} className="flex gap-3 text-[15px] leading-7 text-ink/75">
                      <span className="mt-0.5 shrink-0 font-mono text-xs text-ink/35">{i + 1}.</span>
                      <span>
                        <a
                          href={`https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink underline underline-offset-2 transition-colors hover:text-accent"
                        >
                          {r.title}
                        </a>
                        <span className="text-ink/45">
                          {" "}· <span className="italic">{r.source}</span>
                          {r.year ? `, ${r.year}` : ""} · PMID{" "}
                          <span className="font-mono text-xs">{r.pmid}</span>
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {extRefs.length > 0 && (
              <details className="profile-section">
                <summary className="cursor-pointer font-display text-2xl font-semibold">External references</summary>
                <p className="mt-3 text-sm leading-6 text-ink/55">
                  {h.abbr ?? h.name} in the public knowledge graph — the same entity
                  resolved across the authoritative chemistry and protein databases.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {extRefs.map((r) => (
                    <li key={r.key}>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-panel/40 px-3 py-1.5 text-sm text-ink/70 transition-colors hover:border-accent/40 hover:text-accent"
                      >
                        <span className="font-medium">{r.label}</span>
                        <span className="font-mono text-xs text-ink/40">{r.value}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            )}

          </div>

          {/* ── Sidebar ── */}
          <aside className="min-w-0 space-y-8">
            <section className="reference-card p-5">
              <h2 className="font-display text-lg font-semibold">Related comparisons for {h.abbr ?? h.name}</h2>
              <ul className="mt-2 divide-y divide-ink/10 text-sm">
                {comparisons.map(([a, b]) => {
                  const other = getHormone(a === h.slug ? b : a);
                  return (
                    <li key={comparePairPath(a, b)}>
                      <Link href={compareHref(a, b)} className="block py-2 text-accent hover:underline">
                        {h.abbr ?? h.name} vs {other?.abbr ?? other?.name}
                      </Link>
                    </li>
                  );
                })}
                {h.halfLifeMin == null && <li><Link href={`/tools?molecule=${h.slug}#half-life`} className="block py-2 text-accent">Half-life calculator</Link></li>}
                <li><Link href={`/tools/compare?ids=${h.slug}`} className="block py-2 text-accent hover:underline">Choose a comparison molecule</Link></li>
              </ul>
            </section>


            {deepDives.length > 0 ? (
              <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
                <span className={`font-mono text-[11px] uppercase tracking-wide ${accent}`}>
                  {deepDives.length > 1 ? "Deep-dives" : "Deep-dive"}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold">
                  Essays citing {h.abbr ?? h.name}
                </h3>
                <ul className="mt-4 space-y-4">
                  {deepDives.map((ins) => (
                    <li key={ins.slug}>
                      <Link href={`/insights/${ins.slug}`} className="group block">
                        <span className="font-display text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                          {essayLinkLabels[ins.slug] ?? ins.title}
                        </span>
                        <span className="mt-1 flex items-center gap-1.5 text-[13px] leading-5 text-ink/45">
                          {ins.readingMinutes} min read
                          <span className="text-accent opacity-0 transition-opacity group-hover:opacity-100" aria-hidden>
                            →
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <section className="reference-card p-5">
                <h3 className="font-semibold">Essays citing {h.abbr ?? h.name}</h3>
                <p className="mt-2 text-sm">No dedicated essay yet. <Link href="/insights" className="underline">Explore all Insights</Link></p>
              </section>
            )}


            {related.length > 0 && family && (
              <div className="rounded-2xl border border-ink/10 p-6">
                <h3 className="font-display text-base font-semibold">
                  More in <span className={accent}>{family.name}</span>
                </h3>
                <ul className="tap-list mt-4 space-y-2.5 text-sm">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/hormones/${r.slug}`} className="text-ink/75 transition-colors hover:text-ink">
                        {r.name}
                        {r.abbr && <span className="text-ink/40"> · {r.abbr}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {note ? <div className="source-utility"><SupplierBlock note={note} endogenous={h.type === "endogenous"} /></div>
              : <ResearchSources name={h.abbr ?? h.name} />}
            <EvidenceUpdates />
          </aside>
        </Container>

      </main>

      <SiteFooter agent={false} />
    </>
  );
}
