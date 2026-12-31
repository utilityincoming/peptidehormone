import { referenceDates } from "@/lib/reference-dates";
import { CitePage } from "@/components/CitePage";
import { SITE_URL } from "@/lib/jsonld";
import { ATLAS, atlasPath, ligandRowId } from "@/lib/atlas";
import { atlasEvidence } from "@/lib/atlas-evidence";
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
  const targets = ATLAS.filter(({ id }) => atlasEvidence(h, id));
  const seq = sequenceFor(h.slug);
  const record = regulatoryFor(h.slug);
  const status = record && regulatoryMeta(record.status);
  const count = seq?.residues?.length ?? seq?.chains?.reduce((sum, chain) => sum + chain.residues.length, 0);
  return (
    <div className={styles.quick} data-quick-reference>
    <div className={styles.quickHeading}>
      <strong>{h.name}</strong>
      {h.evidence && <span className={`${styles.grade} ${compoundTierClasses(h.evidence)}`}>Compound evidence · {h.evidence}</span>}
      {status && <span>US record · {record.status === "approved" ? "Approved product" : status.label}</span>}
      <Link href="/methodology" className={styles.explain}>How we grade evidence</Link>
    </div>
    <dl className={styles.facts} aria-label="Molecular properties">
      <div>
        <dt>{h.slug === "pthrp" ? "Fragment sequence" : "Sequence"}</dt>
        <dd title={h.slug === "oxytocin" ? HEMOPRESSIN_NOTE : undefined}>
          {count ? `${count} residues` : "Unknown"}
          {h.slug === "oxytocin" && seq?.residues && <a href="#mechanism">{seq.residues}</a>}
          {h.slug !== "oxytocin" && !!count && <a href="#mechanism">View sequence</a>}
        </dd>
      </div>
      <div><dt>{h.slug === "pthrp" ? "Full protein mass" : "Molecular mass"}</dt><dd>{h.mw ? `${h.mwApprox ? "≈ " : ""}${h.mw.toLocaleString("en-US")} Da` : "Unknown"}</dd></div>
      <div><dt>Half-life</dt><dd>{h.halfLife ?? "Unavailable"}</dd></div>
      <div><dt>Receptor or target</dt><dd><a className={styles.target} href="#receptor-actions">{h.receptor || "Unknown"}</a></dd></div>
    </dl>
    <div className={styles.research}>
      {h.slug !== "eloralintide" && <Link className="profile-compare" href={`/tools/compare?ids=${h.slug}`}>
        Compare {h.abbr ?? h.name} <span aria-hidden="true">→</span>
      </Link>}
      {targets.map(({ id, symbol }) => <a key={id} className="py-2 text-accent underline underline-offset-4"
        href={`${atlasPath(id)}#${ligandRowId(h.slug)}`}>{symbol} in the atlas</a>)}
      <CitePage {...referenceDates("/hormones/" + h.slug)} title={h.name} url={SITE_URL + "/hormones/" + h.slug} canonical={SITE_URL + "/hormones/" + h.slug} />
    </div>
    </div>
  );
}

/** The catalog grade describes a compound. Keep it separate from individual
 * outcomes, and scope the regulatory link to the actual product record. */
export function EvidenceSummary({ hormone: h }: { hormone: Hormone }) {
  const regulatory = regulatoryFor(h.slug);
  const meta = regulatory && regulatoryMeta(regulatory.status);
  const indication = regulatory?.status === "approved" && ["ss-31", "tesamorelin", "leuprolide", "goserelin", "cetrorelix", "pt-141", "lanreotide", "pasireotide", "fsh", "hcg", "pth", "calcitonin", "cck", "secretin", "growth-hormone", "igf-1", "acth", "crh", "leptin", "vasopressin", "octreotide", "pramlintide", "insulin", "exenatide", "liraglutide", "oxytocin", "glucagon", "semaglutide", "tirzepatide"].includes(h.slug);
  return (
    <div className={styles.summary}>
      {meta && (
        <p>
          <a href="#regulatory" className={`${styles.status} ${regulatoryClasses(meta.hue)}`}>
            {indication ? "FDA-approved uses" : `US status · ${h.slug === "bpc-157" ? "Not compounding-eligible" : meta.label}`}
          </a>
          {indication && h.slug === "ss-31" && <> {h.lead}</>}
          {indication && h.slug === "tesamorelin" && <> Egrifta reduces excess abdominal fat in adults with HIV-associated lipodystrophy. Its label excludes weight management.</>}
          {indication && h.slug === "leuprolide" && <> Some leuprolide products treat advanced prostate cancer. Indications vary by formulation.</>}
          {indication && h.slug === "goserelin" && <> Zoladex has indications including prostate cancer, advanced breast cancer and endometriosis.</>}
          {indication && h.slug === "cetrorelix" && <> Cetrotide prevents a premature LH surge during controlled ovarian stimulation.</>}
          {h.slug === "sermorelin" && <> The FDA withdrew both Geref approvals in 2009. In 2013 the agency ruled out safety or effectiveness concerns as the reason for discontinuation.</>}
          {indication && h.slug === "pt-141" && <> Vyleesi treats acquired, generalized hypoactive sexual desire disorder in premenopausal women.</>}
          {indication && h.slug === "lanreotide" && <> Somatuline Depot treats acromegaly, certain advanced neuroendocrine tumors and carcinoid syndrome.</>}
          {indication && h.slug === "pasireotide" && <> Signifor treats Cushing disease. The long-acting formulation also treats acromegaly.</>}
          {indication && h.slug === "fsh" && <> Follitropin alfa and beta stimulate follicle development in fertility treatment.</>}
          {indication && h.slug === "hcg" && <> Choriogonadotropin alfa (Ovidrel) triggers final follicle maturation in fertility treatment.</>}
          {h.slug === "trh" && <> The diagnostic product protirelin (Thyrel TRH) was discontinued in the US.</>}
          {h.slug === "gnrh" && <> Factrel, a human diagnostic product containing gonadorelin, is no longer marketed for people in the US.</>}
          {h.slug === "lh" && <> The FDA withdrew approval of Luveris (lutropin alfa) at the sponsor’s request in 2016.</>}
          {h.slug === "bnp" && <> Nesiritide (Natrecor) was discontinued in the US. Clinicians still use BNP blood tests.</>}
          {h.slug === "kisspeptin" && <> Researchers are studying kisspeptin in fertility treatment.</>}
          {indication && h.slug === "pth" && <> Teriparatide treats osteoporosis in people at high risk of fracture. Palopegteriparatide treats hypoparathyroidism in adults.</>}
          {indication && h.slug === "calcitonin" && <> Injectable salmon calcitonin has uses including symptomatic Paget disease of bone. The figure shows human calcitonin.</>}
          {indication && h.slug === "cck" && <> Sincalide (Kinevac) stimulates gallbladder contraction or pancreatic secretion during diagnostic tests.</>}
          {indication && h.slug === "secretin" && <> Synthetic human secretin (ChiRhoStim) helps clinicians assess pancreatic function and test for gastrinoma.</>}
          {indication && h.slug === "growth-hormone" && <> Somatropin treats growth hormone deficiency in children and adults. Other indications vary by product.</>}
          {indication && h.slug === "igf-1" && <> Mecasermin (Increlex) treats growth failure in children aged two years and older with severe primary IGF-1 deficiency.</>}
          {indication && h.slug === "acth" && <> Cosyntropin tests adrenal function. Repository corticotropin has therapeutic uses including infantile spasms.</>}
          {indication && h.slug === "crh" && <> The FDA approved ovine corticorelin (Acthrel) for diagnostic testing in Cushing’s syndrome. The product was discontinued.</>}
          {indication && h.slug === "leptin" && <> Metreleptin (Myalept) supplements diet to treat complications of leptin deficiency
            in congenital or acquired generalized lipodystrophy.</>}
          {indication && h.slug === "vasopressin" && <> Vasostrict raises blood pressure in adults with vasodilatory shock
            who remain hypotensive despite fluids and catecholamines.</>}
          {indication && h.slug === "octreotide" && <> Sandostatin Injection treats acromegaly in selected patients
            and controls specific symptoms of metastatic carcinoid tumors and VIPomas.</>}
          {h.slug === "gip" && <> {h.lead}</>}
          {indication && h.slug === "glucagon" && <> Glucagon products such as Baqsimi and Gvoke treat severe hypoglycemia.</>}
          {h.slug === "glp-1" && <> FDA approvals apply to medicines such as semaglutide that activate the GLP-1 receptor.</>}
          {indication && h.slug === "oxytocin" && <> {h.availability}</>}
          {indication && h.slug === "semaglutide" && (
            <> Ozempic and Rybelsus treat type 2 diabetes. Wegovy is approved for chronic weight management in eligible patients.</>
          )}
          {indication && h.slug === "tirzepatide" && (
            <> Mounjaro treats type 2 diabetes. Zepbound is approved for chronic weight management in eligible patients
              and for moderate to severe obstructive sleep apnea in adults with obesity.</>
          )}
          {indication && h.slug === "insulin" && <> Recombinant human insulin treats diabetes.</>}
          {indication && h.slug === "exenatide" && <> The FDA approved Byetta and Bydureon for type 2 diabetes. The manufacturer discontinued Byetta in the US.</>}
          {indication && h.slug === "liraglutide" && <> Victoza treats type 2 diabetes. Saxenda is approved for chronic weight management in eligible patients.</>}
          {indication && h.slug === "pramlintide" && <> Symlin supplements mealtime insulin in type 1 or type 2 diabetes
            when optimal insulin therapy alone falls short of glucose goals.</>}
          {h.slug === "amylin" && <> {h.lead}</>}
          {["maridebart-cafraglutide", "ara-290", "eloralintide", "retatrutide", "cagrilintide", "amycretin", "survodutide", "brenipatide"].includes(h.slug)
            && regulatory?.status === "investigational" && <> No FDA-approved indication.</>}
        </p>
      )}
      {h.slug === "maridebart-cafraglutide" && <p><a href="#evidence" className={styles.investigation}>Phase 2 trial</a>{" "}
        In the obesity cohort, mean weight loss at 52 weeks ranged from 12.3% to 16.2% across active groups, compared with 2.5% on placebo.</p>}
      {h.slug === "adiponectin" && <p><a href="#axis-pathway" className={styles.investigation}>Muscle cells</a>{" "}
        In laboratory experiments, adiponectin stimulated glucose uptake and fatty acid oxidation.</p>}
      {h.slug === "mots-c" && <p><a href="#evidence" className={styles.investigation}>Exercise studies</a>{" "}{h.lead}</p>}
      {h.slug === "humanin" && <p><a href="#evidence" className={styles.investigation}>Metabolic studies</a>{" "}{h.lead}</p>}
      {h.slug === "ss-31" && <p><a href="#ss-31-timeline" className={styles.investigation}>Clinical evidence</a>{" "}
        The FDA used knee extensor strength as an intermediate endpoint. Continued approval may depend on confirmation of clinical benefit.</p>}
      {h.slug === "ghk-cu" && <p><a href="#ghk-cu-timeline" className={styles.investigation}>Cell study</a>{" "}{h.lead}</p>}
      {h.slug === "glutathione" && <p><a href="#glutathione-diagram" className={styles.investigation}>Redox cycle</a>{" "}
        Glutathione reductase splits a disulfide bond and restores two molecules of reduced glutathione.</p>}
      {h.slug === "epitalon" && <p><a href="#epitalon-timeline" className={styles.investigation}>Cell culture</a>{" "}{h.lead}</p>}
      {h.slug === "thymosin-alpha-1" && <p><a href="#thymosin-trials" className={styles.investigation}>Phase 3 trial</a>{" "}{h.lead}</p>}
      {h.slug === "kpv" && <p><a href="#evidence" className={styles.investigation}>Preclinical evidence</a>{" "}{h.lead}</p>}
      {h.slug === "mgf" && <p><a href="#axis-pathway" className={styles.investigation}>Receptor assay</a>{" "}{h.lead}</p>}
      {h.slug === "ara-290" && <p><a href="#ara-290-timeline" className={styles.investigation}>Phase 2b trial</a>{" "}{h.lead}</p>}
      {h.slug === "semax" && <p><a href="#evidence" className={styles.investigation}>Animal study</a>{" "}{h.lead}</p>}
      {h.slug === "selank" && <p><a href="#evidence" className={styles.investigation}>Animal study</a>{" "}{h.lead}</p>}
      {h.slug === "dsip" && <p><a href="#dsip-timeline" className={styles.investigation}>Human studies</a>{" "}{h.lead}</p>}
      {h.slug === "tesamorelin" && <p><a href="#evidence" className={styles.investigation}>Randomized trial</a>{" "}{h.lead}</p>}
      {h.slug === "sermorelin" && <p><a href="#evidence" className={styles.investigation}>Diagnostic testing</a>{" "}{h.lead}</p>}
      {h.slug === "cjc-1295" && <p><a href="#evidence" className={styles.investigation}>Healthy volunteers</a>{" "}{h.lead}</p>}
      {h.slug === "ipamorelin" && <p><a href="#evidence" className={styles.investigation}>Human studies</a>{" "}{h.lead}</p>}
      {h.slug === "igf-1-lr3" && <p><a href="#evidence" className={styles.investigation}>Cell study</a>{" "}{h.lead}</p>}
      {h.slug === "aod-9604" && <p><a href="#aod-9604-timeline" className={styles.investigation}>Study timeline</a>{" "}{h.lead}</p>}
      {h.slug === "leuprolide" && <p><a href="#axis-pathway" className={styles.investigation}>Depot release</a>{" "}{h.lead}</p>}
      {h.slug === "goserelin" && <p><a href="#evidence" className={styles.investigation}>Implant duration</a>{" "}
        The 3.6 mg implant releases drug over 28 days. The elimination half-life measured with a solution describes a separate process.</p>}
      {h.slug === "cetrorelix" && <p><a href="#axis-pathway" className={styles.investigation}>Receptor blockade</a>{" "}
        Compare cetrorelix with two agonists that act on the same receptor, leuprolide and goserelin.</p>}
      {h.slug === "thymosin-beta-4" && <p><a href="#evidence" className={styles.investigation}>Actin binding</a>{" "}
        In laboratory experiments, one thymosin β4 molecule bound one actin molecule. The wound repair study used mice.</p>}
      {h.slug === "tb-500" && <p><a href="#axis-pathway" className={styles.investigation}>Cell migration</a>{" "}
        In a fibroblast study, only the shorter breakdown product Ac-LKKTE significantly increased cell migration.</p>}
      {h.slug === "bpc-157" && <p><a href="#human-evidence" className={styles.investigation}>Human evidence</a>{" "}{h.lead}</p>}
      {h.slug === "growth-hormone" && <p><a href="#evidence" className={styles.investigation}>Human study</a>{" "}
        Nine adults received the same daily amount of GH continuously or in pulses. The two patterns had different effects on IGF-1 and fat breakdown.</p>}
      {h.slug === "pt-141" && <p><a href="#evidence" className={styles.investigation}>Mechanism</a>{" "}
        The prescribing information describes receptor activation. How this leads to clinical benefit remains unknown.</p>}
      {h.slug === "lanreotide" && <p><a href="#evidence" className={styles.investigation}>Drug release</a>{" "}{h.lead}</p>}
      {h.slug === "pasireotide" && <p><a href="#evidence" className={styles.investigation}>Clinical evidence</a>{" "}{h.lead}</p>}
      {h.slug === "trh" && <p><a href="#axis-pathway" className={styles.investigation}>Thyroid axis</a>{" "}
        TSH stimulates the thyroid gland to release hormones that feed back to the brain and pituitary.</p>}
      {h.slug === "kisspeptin" && <p><a href="#evidence" className={styles.investigation}>Human genetics</a>{" "}
        Families with inherited changes in KISS1R helped reveal how kisspeptin signaling contributes to puberty.</p>}
      {h.slug === "gnrh" && <p><a href="#axis-pathway" className={styles.investigation}>Pulses</a>{" "}{h.lead}</p>}
      {h.slug === "fsh" && <p><a href="#axis-pathway" className={styles.investigation}>Target cells</a>{" "}{h.lead}</p>}
      {h.slug === "lh" && <p><a href="#axis-pathway" className={styles.investigation}>Shared receptor</a>{" "}
        LH and hCG both activate LHCGR. The structure shows the bovine beta subunit. The sequence shows both human chains.</p>}
      {h.slug === "hcg" && <p><a href="#axis-pathway" className={styles.investigation}>Pregnancy</a>{" "}{h.lead}</p>}
      {h.slug === "anp" && <p><a href="#axis-pathway" className={styles.investigation}>Release</a>{" "}{h.lead}</p>}
      {h.slug === "bnp" && <p><a href="#evidence" className={styles.investigation}>Blood tests</a>{" "}{h.lead}</p>}
      {h.slug === "cnp" && <p><a href="#evidence" className={styles.investigation}>Animal studies</a>{" "}{h.lead}</p>}
      {h.slug === "pth" && <p><a href="#evidence" className={styles.investigation}>Calcium response</a>{" "}{h.lead}</p>}
      {h.slug === "pthrp" && <p><a href="#axis-pathway" className={styles.investigation}>Blood calcium</a>{" "}
        Some tumors release enough PTHrP to raise blood calcium. Abaloparatide is a drug modeled on the amino end of PTHrP.</p>}
      {h.slug === "calcitonin" && <p><a href="#evidence" className={styles.investigation}>Cell studies</a>{" "}
        Researchers studied how calcitonin changes the activity of osteoclasts isolated from rats.</p>}
      {h.slug === "cck" && <p><a href="#axis-pathway" className={styles.investigation}>Meal response</a>{" "}{h.lead}</p>}
      {h.slug === "secretin" && <p><a href="#evidence" className={styles.investigation}>Discovery</a>{" "}{h.lead} Their experiments used dogs.</p>}
      {h.slug === "motilin" && <p><a href="#axis-pathway" className={styles.investigation}>Fasting</a>{" "}{h.lead}</p>}
      {h.slug === "apelin" && <p><a href="#evidence" className={styles.investigation}>Human studies</a>{" "}{h.lead} These brief infusions cannot establish long-term benefit.</p>}
      {h.slug === "elabela" && <p><a href="#evidence" className={styles.investigation}>Discovery</a>{" "}{h.lead} Two teams identified a peptide made from it.</p>}
      {h.slug === "igf-1" && <p><a href="#axis-pathway" className={styles.investigation}>GH response</a>{" "}{h.lead}</p>}
      {h.slug === "igf-2" && <>
        <p><a href="#mechanism" className={styles.investigation}>Receptor roles</a>{" "}
          IGF-1R transmits growth signals. IGF-2R helps remove IGF-2 from circulation.</p>
        <p><a href="#evidence" className={styles.investigation}>Gene expression</a>{" "}{h.lead}</p>
      </>}
      {h.slug === "ghrh" && <p><a href="#axis-pathway" className={styles.investigation}>Pituitary control</a>{" "}{h.lead}</p>}
      {h.slug === "myostatin" && <>
        <p><a href="#evidence" className={styles.investigation}>Mouse study</a>{" "}{h.lead}</p>
        <p><a href="#axis-pathway" className={styles.investigation}>Follistatin</a>{" "}
          This binding protein can keep myostatin from reaching its receptors.</p>
      </>}
      {h.slug === "follistatin" && <p><a href="#axis-pathway" className={styles.investigation}>Isoforms</a>{" "}
        The sequence shows follistatin-315. The myostatin complex contains the shorter follistatin-288.</p>}
      {h.slug === "activin-a" && <p><a href="#axis-pathway" className={styles.investigation}>Shared receptors</a>{" "}{h.lead}</p>}
      {h.slug === "crh" && <p><a href="#axis-pathway" className={styles.investigation}>Cortisol feedback</a>{" "}
        Rising cortisol slows the release of both CRH and ACTH.</p>}
      {h.slug === "acth" && <p><a href="#axis-pathway" className={styles.investigation}>Shared precursor</a>{" "}
        Cells can process the protein POMC into ACTH or, with further processing, α-MSH.</p>}
      {h.slug === "alpha-msh" && <p><a href="#evidence" className={styles.investigation}>Cell studies</a>{" "}{h.lead}</p>}
      {h.slug === "ghrelin" && <>
        <p><a href="#evidence" className={styles.investigation}>Human study</a>{" "}{h.lead}</p>
        <p><a href="#mechanism" className={styles.investigation}>Active form</a>{" "}
          A fatty acid attached to the third residue enables ghrelin to activate GHS-R1a.</p>
      </>}
      {h.slug === "pyy" && <>
        <p><a href="#evidence" className={styles.investigation}>After meals</a>{" "}{h.lead}</p>
        <p><a href="#mechanism" className={styles.investigation}>PYY(3–36)</a>{" "}
          The enzyme DPP-4 removes the first two residues of PYY(1–36). The remaining 34-residue peptide activates Y2 receptors.</p>
      </>}
      {h.slug === "leptin" && <p><a href="#evidence" className={styles.investigation}>Fasting in mice</a>{" "}
        Researchers studied how falling leptin levels contribute to hormonal changes during fasting.</p>}
      {h.slug === "somatostatin" && <>
        <p><a href="#evidence" className={styles.investigation}>Human study</a>{" "}
          In eight postmenopausal volunteers, growth hormone release rebounded after a somatostatin infusion ended.</p>
        <p><Link href="/hormones/octreotide" className={styles.investigation}>Octreotide</Link>{" "}
          This longer-acting analog retains a smaller disulfide ring.</p>
      </>}
      {h.slug === "octreotide" && <p><a href="#pharmacokinetics" className={styles.investigation}>Half-life</a>{" "}
        The immediate-release injection has a half-life of 1.7–1.9 hours. Four weeks is the dosing interval for the long-acting depot.</p>}
      {h.slug === "vasopressin" && <p><a href="#evidence" className={styles.investigation}>Receptor roles</a>{" "}
        V2 receptors promote water retention in the kidneys. V1a receptors mediate contraction of vascular smooth muscle.</p>}
      {h.slug === "cagrilintide" && <>
        <p><a href="#evidence" className={styles.investigation}>Cagrilintide alone</a>{" "}
          At 26 weeks in phase 2, mean weight loss ranged from 6.0% to 10.8% across doses, versus 3.0% with placebo.</p>
        <p><a href="#evidence" className={styles.investigation}>CagriSema</a>{" "}
          In REDEFINE 1, mean weight loss at 68 weeks was 20.4% with cagrilintide plus semaglutide and 3.0% with placebo.</p>
      </>}
      {h.slug === "amylin" && <>
        <p><a href="#mechanism" className={styles.investigation}>After meals</a>{" "}
          Amylin helps limit glucagon release as food moves from the stomach into the intestine.</p>
        <p><Link href="/hormones/pramlintide" className={styles.investigation}>Pramlintide</Link>{" "}
          The approved analog differs from human amylin at three positions.</p>
      </>}
      {h.slug === "pramlintide" && <>
        <p><a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4aea30ff-eb0d-45c1-b114-3127966328ff#section-1"
          className={styles.investigation}>Boxed warning</a>{" "}
          Using Symlin with insulin increases the risk of severe hypoglycemia, particularly in type 1 diabetes.</p>
        <p><a href="#pharmacokinetics" className={styles.investigation}>Half-life</a>{" "}
          The Symlin label reports about 48 minutes in healthy participants.</p>
      </>}
      {h.slug === "amycretin" && <>
        <p><a href="#mechanism" className={styles.investigation}>Zenagamtide</a>{" "}
          This is another name for amycretin. Four glycine residues connect its two active regions.</p>
        <p><a href="#evidence" className={styles.investigation}>Clinical studies</a>{" "}
          Early trials studied oral and injected forms separately. The phase 3 AMAZE records describe the study designs.</p>
      </>}
      {h.slug === "survodutide" && <>
        <p><a href="#evidence" className={styles.investigation}>Obesity</a>{" "}
          At 46 weeks, mean weight loss was 14.9% in the planned 4.8 mg group and 2.8% with placebo.</p>
        <p><a href="#evidence" className={styles.investigation}>Liver disease</a>{" "}
          A separate phase 2 trial found improvement in MASH without worsening fibrosis in 62% of the 4.8 mg group
          and 14% of the placebo group at 48 weeks.</p>
      </>}
      {h.slug === "brenipatide" && <>
        <p><a href="#evidence" className={styles.investigation}>Phase 3 trials</a>{" "}{h.lead}</p>
        <p><a href="#pharmacokinetics" className={styles.investigation}>Phase 1 findings</a>{" "}
          The sponsor reported drug concentrations and weight change. Psychiatric outcomes remain open questions.</p>
      </>}
      {h.slug === "eloralintide" && <>
        <p><a href="#evidence" className={styles.investigation}>Eloralintide alone</a>{" "}
          In a 48-week phase 2 trial of 263 adults without type 2 diabetes, the efficacy analysis estimated
          mean weight loss of about 20% with 9 mg and 0.4% with placebo.</p>
        <p><a href="#evidence" className={styles.investigation}>With tirzepatide</a>{" "}
          Lilly reported results from a separate trial in adults with obesity and type 2 diabetes.</p>
      </>}
      {h.slug === "liraglutide" && <p><a href="#evidence" className={styles.investigation}>Cardiovascular outcomes</a>{" "}{h.lead}</p>}
      {h.slug === "insulin" && <>
        <p><a href="#mechanism" className={styles.investigation}>Insulin secretion</a>{" "}{h.lead}</p>
        <p><a href="#pharmacokinetics" className={styles.investigation}>Half-life</a>{" "}
          Circulating insulin has a half-life of about 4–6 minutes. Injected preparations can act for hours.</p>
      </>}
      {h.slug === "exenatide" && <>
        <p><a href="#mechanism" className={styles.investigation}>DPP-4 resistance</a>{" "}
          Glycine at position 2 helps exenatide resist the enzyme that cleaves human GLP-1.</p>
        <p><a href="#pharmacokinetics" className={styles.investigation}>Half-life</a>{" "}
          The 2.4-hour estimate applies to immediate-release exenatide.</p>
      </>}
      {h.slug === "gip" && <>
        <p><a href="#evidence" className={styles.investigation}>Incretin effect</a>{" "}
          In six volunteers, oral glucose triggered more insulin release than an infusion at matched blood glucose levels. The study could not isolate GIP’s contribution.</p>
        <p><a href="#pharmacokinetics" className={styles.investigation}>Half-life</a>{" "}
          Native GIP circulates with a half-life of about 5–7 minutes.</p>
      </>}
      {h.slug === "glucagon" && <>
        <p><a href="#evidence" className={styles.investigation}>Liver response</a>{" "}{h.lead}</p>
        <p><a href="#pharmacokinetics" className={styles.investigation}>Half-life</a>{" "}
          The circulating hormone has a half-life of about 3–6 minutes.</p>
      </>}
      {h.slug === "glp-1" && <>
        <p><a href="#evidence" className={styles.investigation}>Insulin secretion</a>{" "}{h.lead}</p>
        <p><a href="#pharmacokinetics" className={styles.investigation}>Half-life</a>{" "}
          Intact GLP-1 has a circulating half-life of about 1–2 minutes. DPP-4 cleaves the peptide after Ala8.</p>
      </>}
      {h.slug === "semaglutide" && <>
        <p><a href="#pharmacokinetics" className={styles.investigation}>Half-life</a>{" "}{h.lead}</p>
        <p><a href="#evidence" className={styles.investigation}>Clinical evidence</a>{" "}
          STEP 1 measured weight change. SELECT tracked cardiovascular events.</p>
      </>}
      {(h.slug === "retatrutide" || h.slug === "tirzepatide") && <p><a href="#evidence" className={styles.investigation}>Clinical evidence</a>{" "}{h.lead}</p>}
      {indication && h.slug === "oxytocin" && <p><a href="#evidence" className={styles.investigation}>Investigational use</a>{" "}{h.lead}</p>}
    </div>
  );
}

// Identify studies by their source records so headings follow the relevant claim
// if editors change the order of facts.
const claimHeadings = new Map([
  ["maridebart-cafraglutide", new Map([["38316982", "Intact conjugate"], ["40549887", "Weight change · phase 2 trial"], ["NCT06858839", "Phase 3 registration"]])],
  ["adiponectin", new Map([["22925674", "Circulating levels · observational study"]])],
  ["mots-c", new Map([["Mouse performance experiments, Fig. 2", "Running performance in mice"], ["33473109", "Cycling study in humans"], ["25738459", "Insulin sensitivity in mice"], ["NCT07505745", "Prediabetes trial registration"]])],
  ["humanin", new Map([["Original cell screen", "Cell survival screen"], ["19386761", "Proposed receptor complex"], ["Rat interventions and human measurements, Figs. 7–8", "Rat studies and human blood samples"]])],
  ["ss-31", new Map([["FDA approval letter", "Accelerated approval"], ["39940712", "Membrane interaction"], ["Forzinity §§1 and 14", "Clinical endpoint · prescribing information"]])],
  ["ghk-cu", new Map([["11045606", "Copper controls in cell culture"], ["39963574", "Skin penetration · review"], ["29986520", "Gene expression · review"]])],
  ["glutathione", new Map([["22995213", "Glutathione synthesis"], ["18796312", "Redox chemistry"]])],
  ["epitalon", new Map([["12937682", "Telomerase in cultured cells"], ["40141333", "Peptide identity · review"]])],
  ["thymosin-alpha-1", new Map([["39814420", "Sepsis mortality · TESTS trial"]])],
  ["kpv", new Map([["18061177", "Intestinal inflammation · preclinical study"]])],
  ["mgf", new Map([["26991004", "Receptor activation in vitro"]])],
  ["ara-290", new Map([["32345869", "Transplant study in mice"], ["28475703", "Sarcoidosis trial"]])],
  ["semax", new Map([["16635254", "BDNF in rat brain tissue"]])],
  ["selank", new Map([["26924987", "Gene expression in rats"]])],
  ["dsip", new Map([["16539679", "Sleep physiology · review"], ["6895671", "Antibody assay in human plasma"]])],
  ["tesamorelin", new Map([["18057338", "Visceral fat · randomized trial"], ["Egrifta WR §§1–2, 11", "Limits of use · prescribing information"]])],
  ["sermorelin", new Map([["18031173", "Pituitary response · review"], ["Diagnostic Geref", "Geref approvals"], ["Federal Register determination", "Discontinuation · FDA determination"]])],
  ["cjc-1295", new Map([["15817669", "Albumin binding in rats"], ["16352683", "Hormone concentrations · human study"], ["17018654", "GH pulses · human study"]])],
  ["ipamorelin", new Map([["9849822", "Hormone selectivity in animals"], ["25331030", "Bowel recovery · phase 2 trial"], ["10496658", "GH response in healthy men"]])],
  ["igf-1-lr3", new Map([["19633297", "Receptor activation in cultured cells"]])],
  ["aod-9604", new Map([["11673763", "Fat oxidation in mice"], ["Secondary account", "Enrollment · review"], ["FDA review of the filing, pp. 21–22", "Weight loss · randomized trial"]])],
  ["leuprolide", new Map([["1794035", "Initial hormone response in men"]])],
  ["goserelin", new Map([["Zoladex §§2 and 12", "Release from the implant"], ["Solution pharmacokinetics", "Elimination after injection of a solution"]])],
  ["thymosin-beta-4", new Map([["1627561", "Actin binding in vitro"], ["12581423", "Skin repair in mice"]])],
  ["tb-500", new Map([["22962027", "Sample identification"], ["12581423", "Unacetylated fragment in mice"], ["38382158", "Breakdown products · cell study"]])],
  ["bpc-157", new Map([["42794771", "Rodent studies · review"], ["34324435", "Knee pain · case series"], ["39325560", "Two small pilot studies"], ["NCT07437547", "Hamstring injury · trial registration"]])],
  ["pt-141", new Map([["Vyleesi §12.1", "Receptor activity · prescribing information"]])],
  ["lanreotide", new Map([["Somatuline Depot §12.3", "Release from the depot"], ["Somatuline Depot §12.1", "Binding affinity"]])],
  ["pasireotide", new Map([["Signifor §12.1", "Receptor binding"], ["Signifor §14", "Cushing disease · clinical study"]])],
  ["trh", new Map([["16472189", "Structure of TRH"], ["8796337", "Pituitary responses · human study"]])],
  ["kisspeptin", new Map([["14573733", "KISS1R and puberty · human genetics"]])],
  ["gnrh", new Map([["17940457", "Pituitary signaling · review"]])],
  ["fsh", new Map([["34884539", "Sertoli cells and Leydig cells"]])],
  ["lh", new Map([["28424471", "LH and hCG · cell studies"]])],
  ["hcg", new Map([["15713727", "Testosterone production · human study"]])],
  ["anp", new Map([["33530911", "ANP signaling · review"]])],
  ["bnp", new Map([["15948107", "BNP and NT-proBNP assays"]])],
  ["cnp", new Map([["11259675", "Growth plate cartilage in mice"]])],
  ["pth", new Map([["8954021", "Calcium control · seven volunteers"], ["11346808", "PTH(1–34) and fractures · clinical trial"]])],
  ["pthrp", new Map([["35953108", "High blood calcium in cancer · review"]])],
  ["calcitonin", new Map([["12632184", "Rat osteoclasts in culture"], ["10519914", "Calcium regulation · review"]])],
  ["cck", new Map([["17940422", "Digestive responses · review"]])],
  ["secretin", new Map([["16992627", "Pancreatic secretion in dogs"], ["38221598", "Bicarbonate secretion · review"]])],
  ["motilin", new Map([["34153172", "Gut contractions during fasting · review"]])],
  ["apelin", new Map([["9792798", "Isolation of apelin"], ["20385929", "Cardiovascular effects · human infusions"], ["43035494", "Water balance · human study"]])],
  ["elabela", new Map([["24316148", "Heart development in zebrafish"], ["24407481", "Early development in zebrafish"]])],
  ["growth-hormone", new Map([["19470622", "Continuous and pulsatile GH · human study"]])],
  ["igf-1", new Map([["39930003", "Insulin and IGF receptors · review"]])],
  ["igf-2", new Map([["IGF2 regulation review", "Gene expression in fetal liver · review"]])],
  ["ghrh", new Map([["2874984", "Pituitary GH release · review"]])],
  ["myostatin", new Map([["9139826", "Muscle growth in mice"]])],
  ["follistatin", new Map([["9785474", "Activin binding · review"]])],
  ["activin-a", new Map([["34520530", "Shared receptors · review"]])],
  ["crh", new Map([["29719288", "Cortisol feedback · review"]])],
  ["acth", new Map([["27547198", "Adrenal MC2R · review"]])],
  ["alpha-msh", new Map([["15498881", "Hair follicle melanocytes"], ["9523335", "Skin melanocytes in culture"]])],
  ["ghrelin", new Map([["10604470", "Discovery in rat stomach"], ["11739476", "Food intake · human crossover study"]])],
  ["pyy", new Map([["12167864", "Meal response and human infusion study"]])],
  ["leptin", new Map([["8717038", "Fasting response in mice"]])],
  ["somatostatin", new Map([["14715838", "Growth hormone rebound · human study"], ["39116368", "Receptor subtypes · review"]])],
  ["octreotide", new Map([["35210615", "SSTR2 structure"], ["38885377", "SSTR5 structure and activation"]])],
  ["vasopressin", new Map([["11091117", "Renal and vascular receptors · review"]])],
  ["oxytocin", new Map([
    ["38462255", "Obstetric use"],
    ["34644471", "Intranasal oxytocin · investigational"],
  ])],
  ["amylin", new Map([["10.1073/pnas.84.23.8628", "Isolation from human islets"], ["26071095", "Physiology review"]])],
  ["pramlintide", new Map([["Symlin §11", "Molecular structure"], ["Symlin §1", "US indication"]])],
  ["cagrilintide", new Map([
    ["40204768", "Receptor structures"],
    ["34798060", "Cagrilintide alone · phase 2"],
    ["40544433", "REDEFINE 1 · with semaglutide"],
  ])],
  ["amycretin", new Map([["40550229", "Early human studies"], ["NCT07668414", "AMAZE · phase 3 protocols"]])],
  ["survodutide", new Map([
    ["36356832", "Receptor activity · preclinical studies"],
    ["38330987", "Obesity · phase 2"],
    ["38847460", "MASH · phase 2 biopsy endpoint"],
  ])],
  ["brenipatide", new Map([
    ["Goldsmith et al., poster P-175", "Phase 1 · sponsor poster"],
    ["NCT07219966", "RENEW · alcohol use disorder"],
    ["NCT07412756", "RENEW · major depressive disorder"],
    ["NCT07219173", "Asthma · phase 2 protocol"],
  ])],
  ["eloralintide", new Map([
    ["41109426", "Receptor selectivity · cell assays"],
    ["41207310", "Eloralintide alone · phase 2"],
    ["NCT06603571", "With tirzepatide · phase 2b sponsor report"],
  ])],
  ["insulin", new Map([["33261522", "Discovery of insulin · historical review"]])],
  ["exenatide", new Map([["1313797", "Isolation of exendin-4"], ["12832104", "DPP-4 cleavage"]])],
  ["liraglutide", new Map([["27295427", "LEADER · cardiovascular outcomes"], ["NCT04775082", "SCALE Kids · registry results"]])],
  ["gip", new Map([["3522621", "Human study · oral and intravenous glucose"]])],
  ["glucagon", new Map([["12626323", "Hepatic glucose production · review"]])],
  ["glp-1", new Map([["17928588", "DPP-4 cleavage · physiology review"]])],
  ["semaglutide", new Map([
    ["33567185", "STEP 1 · weight change"],
    ["37952131", "SELECT · cardiovascular events"],
  ])],
  ["tirzepatide", new Map([
    ["30473097", "Drug development"],
    ["37277609", "Laboratory evidence · human pancreatic islets"],
    ["35658024", "SURMOUNT-1 · placebo comparison"],
    ["10.1056/NEJMoa2416394", "SURMOUNT-5 · semaglutide comparison"],
  ])],
  ["retatrutide", new Map([
    ["35985340", "Preclinical studies"],
    ["37366315", "Obesity · phase 2"],
    ["42814954", "Obesity · TRIUMPH-1"],
    ["38858523", "Liver fat · phase 2 substudy"],
    ["42810372", "Type 2 diabetes and knee pain · separate trials"],
    ["NCT06260722", "TRANSCEND-T2D-2 · sponsor report"],
    ["NCT06662383", "TRIUMPH-5 · sponsor report"],
  ])],
]);

export function ClaimHeading({ slug, sources }: { slug: string; sources: Hormone["factSources"][number] }) {
  const headings = claimHeadings.get(slug);
  if (!headings) return null;
  for (const { url, label } of sources) {
    const id = url.startsWith("https://doi.org/")
      ? url.slice("https://doi.org/".length)
      : url.match(/^https:\/\/(?:pubmed\.ncbi\.nlm\.nih\.gov\/|clinicaltrials\.gov\/study\/)(\w+)/)?.[1];
    const heading = headings.get(id ?? label);
    if (heading) return <strong>{heading}</strong>;
  }
  return null;
}
